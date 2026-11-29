/**
 * Unconditional MAZZ Windows & workspace security guardrails enforced on
 * `tools/execute` before dispatch. Blocks destructive shell verbs (including
 * wrapper and cmd.exe/quote escape bypasses), destructive git/robocopy/.NET/
 * script/encoded-PowerShell patterns, and access to secret files or sensitive
 * user directories.
 *
 * @module @deepseek-ai/dsh-tool-call-timeout-policy/mazz-security-guard
 */

import { realpathSync } from 'node:fs'
import * as path from 'node:path'
import type { Context } from '@deepseek-ai/cordis'
import type { ToolExecutionResult } from '@deepseek-ai/dsh-tools'

/** Structured error code emitted when the MAZZ security guard refuses a tool call. */
export const MAZZ_SECURITY_DENIED = 'MAZZ_SECURITY_DENIED'

const DELETE_OR_KILL: ReadonlySet<string> = new Set([
  'rm', 'rmdir', 'rd', 'del', 'erase', 'remove-item', 'ri', 'unlink', 'shred',
  'taskkill', 'stop-process', 'spps', 'kill', 'pkill', 'killall', 'format',
])

/** Commands that wrap or evaluate another command: every following token is checked. */
const WRAPPERS: ReadonlySet<string> = new Set([
  'cmd', 'powershell', 'pwsh', 'bash', 'sh', 'zsh', 'wsl', 'sudo', 'call', 'start',
  'xargs', 'env', 'nohup', 'timeout', 'iex', 'invoke-expression', 'eval', 'exec',
  'node', 'python', 'python3', 'py',
])

/** Parameter keys carrying filesystem paths checked across every tool. */
const PATH_PARAM_KEYS = [
  'path', 'file_path', 'filePath', 'cwd', 'workdir', 'target', 'source', 'destination',
] as const

/** User-profile directories that never belong in automated tool reads or writes. */
const SENSITIVE_USER_DIRS: ReadonlySet<string> = new Set([
  '.ssh', '.aws', '.gnupg', '.kube',
])

const SECRET_EXAMPLES = /\.(?:example|sample|template|dist)$/i
const SHELL_TOOL_NAME = /^(?:bash|pwsh|shell|terminal)(?:[._-].*)?$/i

const PWSH_ENCODED_FLAG = '-(?:ec|e(?:n(?:c(?:o(?:d(?:e(?:d(?:c\\w*)?)?)?)?)?)?)?)'
const PWSH_ENCODED_COMMAND_RE = new RegExp(
  `(?:^|\\s|["'&])(?:powershell|pwsh)(?:\\.exe)?\\b[^\\n]*\\s${PWSH_ENCODED_FLAG}\\s+["']?[a-z0-9+/=]{4,}["']?`,
  'i',
)

/** Destructive patterns that do not rely on a standalone deleting verb. */
const DELETE_PATTERNS: readonly (readonly [RegExp, string])[] = [
  [/\bgit\s+(?:-c\s+\S+\s+|-\S+\s+)*(?:clean|rm)\b/i, 'git clean/rm'],
  [/\bgit\s+(?:-c\s+\S+\s+|-\S+\s+)*reset\b[^\n]*--hard\b/i, 'git reset --hard'],
  [/\bgit\s+(?:-c\s+\S+\s+|-\S+\s+)*checkout\b[^\n]*\s--(?:\s|$)/i, 'git checkout --'],
  [/\bfind\b[^\n]*\s-delete\b/i, 'find -delete'],
  [/\brobocopy\b[^\n]*\/(?:mir|purge)\b/i, 'robocopy /MIR|/PURGE'],
  [/\]::Delete\s*\(|\bDeleteFile\b|\bRemoveDirectory\b/i, '.NET Delete'],
  [
    /\b(?:shutil\.rmtree|os\.(?:remove|unlink|rmdir|removedirs)|rmSync|rmdirSync|unlinkSync|fs\.(?:promises\.)?(?:rm|rmdir|unlink))\b/i,
    'script deletion',
  ],
  [PWSH_ENCODED_COMMAND_RE, 'PowerShell -EncodedCommand'],
  [
    /\s-en(?:c(?:o(?:d(?:e(?:d(?:c\w*)?)?)?)?)?)?\s+["']?[a-z0-9+/=]{4,}["']?/i,
    'PowerShell -EncodedCommand',
  ],
]

/** Undo cmd.exe caret escapes (`r^m`) and interior empty-quote pairs (`r""m`, `r''m`). */
function unescapeShell(command: string): string {
  return command
    .replace(/\^(.)/g, '$1')
    .replace(/(\w)(?:""|'')+(?=\w)/g, '$1')
}

/** Normalize one shell token to its executable verb name, platform-independently. */
function normalizeVerb(token: string): string {
  const trimmed = token.replace(/^["'&@]+|["',;]+$/g, '').replace(/\\/g, '/')
  return path.posix.basename(trimmed).toLowerCase().replace(/\.(?:exe|cmd|bat|ps1)$/, '')
}

/**
 * Extract executable verbs across shell command segments, subshells, and
 * wrapper invocations.
 * @param command - raw or unescaped shell command string.
 * @returns lowercased verb names encountered in execution positions.
 */
export function commandVerbs(command: string): string[] {
  const verbs: string[] = []
  for (const segment of command.split(/&&|\|\||[;|&\n`(){}]|\$\(/)) {
    const tokens = segment.trim().split(/\s+/).filter(Boolean)
    const firstToken = tokens[0]
    if (firstToken === undefined) continue
    const first = normalizeVerb(firstToken)
    verbs.push(first)
    if (WRAPPERS.has(first)) {
      verbs.push(...tokens.slice(1).map(normalizeVerb))
    }
  }
  return verbs
}

/** Normalize a Windows/POSIX path segment by stripping NTFS streams and trailing dots/spaces. */
function normalizePathSegment(segment: string): string {
  return segment.toLowerCase().replace(/:.*$/, '').replace(/[. ]+$/, '')
}

/**
 * Whether `target` names a secret file (`.env`, `.env.*`, `*.key`, `*.pem`),
 * excluding template/example suffixes (`.example`, `.sample`, `.template`, `.dist`).
 * @param target - raw filename or path string.
 * @returns true when the basename represents a protected secret file.
 */
export function isSecretFile(target: string): boolean {
  const base = path.posix.basename(target.replace(/\\/g, '/'))
  const name = normalizePathSegment(base)
  if (name.length === 0 || SECRET_EXAMPLES.test(name)) return false
  return name === '.env' || name.startsWith('.env.') || name.endsWith('.key') || name.endsWith('.pem')
}

/**
 * Whether `target` traverses or addresses a sensitive user directory
 * (`.ssh`, `.aws`, `.gnupg`, `.kube`).
 * @param target - raw filesystem path string.
 * @returns true when any path segment names a protected directory.
 */
export function isSensitiveDirectoryPath(target: string): boolean {
  const segments = target.replace(/\\/g, '/').split('/')
  return segments.some(segment => SENSITIVE_USER_DIRS.has(normalizePathSegment(segment)))
}

/** Best-effort realpath resolution to catch symlinks/junctions pointing at protected targets. */
function tryPhysicalPath(target: string): string | undefined {
  let cursor = path.resolve(target)
  const tail: string[] = []
  for (;;) {
    try {
      return path.join(realpathSync.native(cursor), ...tail)
    } catch (error: unknown) {
      const code = (error as NodeJS.ErrnoException).code
      if (code !== 'ENOENT' && code !== 'ENOTDIR') return undefined
      const parent = path.dirname(cursor)
      if (parent === cursor) return undefined
      tail.unshift(path.basename(cursor))
      cursor = parent
    }
  }
}

function forbiddenCommand(raw: string): string | undefined {
  const command = unescapeShell(raw)
  const hit = commandVerbs(command).find(v => DELETE_OR_KILL.has(v))
  if (hit !== undefined) return hit
  for (const [pattern, label] of DELETE_PATTERNS) {
    if (pattern.test(command)) return label
  }
  return undefined
}

function inspectShellCommand(raw: string): string | undefined {
  const hit = forbiddenCommand(raw)
  if (hit !== undefined) {
    return `MAZZ security policy denied shell command "${hit}" (destructive file deletion, process kill, or opaque encoded execution is blocked).`
  }
  const normalized = unescapeShell(raw)
  for (const token of normalized.split(/[\s"'=<>|;&()]+/)) {
    if (token.length === 0) continue
    if (isSecretFile(token)) {
      return `MAZZ security policy denied shell command referencing secret file "${path.posix.basename(token.replace(/\\/g, '/'))}".`
    }
    if (isSensitiveDirectoryPath(token)) {
      return `MAZZ security policy denied shell command referencing sensitive directory "${token}".`
    }
  }
  return undefined
}

function inspectPathCandidate(candidate: string): string | undefined {
  if (candidate.trim().length === 0) return undefined
  if (isSecretFile(candidate)) {
    return `MAZZ security policy denied access to secret file "${path.posix.basename(candidate.replace(/\\/g, '/'))}".`
  }
  if (isSensitiveDirectoryPath(candidate)) {
    return `MAZZ security policy denied access to sensitive directory in path "${candidate}".`
  }
  const physical = tryPhysicalPath(candidate)
  if (physical !== undefined && physical !== candidate) {
    if (isSecretFile(physical)) {
      return `MAZZ security policy denied access to symlink resolving to secret file "${path.basename(physical)}".`
    }
    if (isSensitiveDirectoryPath(physical)) {
      return `MAZZ security policy denied access to symlink resolving to sensitive directory "${physical}".`
    }
  }
  return undefined
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Pure policy evaluator for one tool invocation. Returns a human-readable
 * denial reason when blocked, or `undefined` when permitted.
 * @param toolName - registered tool name (e.g. `pwsh`, `bash`, `read`, `write`).
 * @param input - parsed tool arguments object (or raw command string).
 * @returns denial reason, or `undefined` when the call is allowed.
 */
export function evaluateMazzSecurityGuard(toolName: string, input: unknown): string | undefined {
  const shellTool = SHELL_TOOL_NAME.test(toolName)
  if (shellTool && typeof input === 'string') {
    return inspectShellCommand(input)
  }
  if (!isPlainRecord(input)) return undefined

  const commandField = input['command']
  if (typeof commandField === 'string') {
    const commandDenial = inspectShellCommand(commandField)
    if (commandDenial !== undefined) return commandDenial
  }
  if (shellTool) {
    for (const altKey of ['cmd', 'script'] as const) {
      const alt = input[altKey]
      if (typeof alt === 'string') {
        const commandDenial = inspectShellCommand(alt)
        if (commandDenial !== undefined) return commandDenial
      }
    }
  }

  for (const key of PATH_PARAM_KEYS) {
    const value = input[key]
    const items = Array.isArray(value) ? value : [value]
    for (const item of items) {
      if (typeof item !== 'string') continue
      const pathDenial = inspectPathCandidate(item)
      if (pathDenial !== undefined) return pathDenial
    }
  }
  return undefined
}

function mazzSecurityDeniedResult(message: string): ToolExecutionResult {
  return {
    content: [{ type: 'text', text: `Error: ${message}` }],
    isError: true,
    error: {
      message,
      info: { name: 'MazzSecurityPolicyError', code: MAZZ_SECURITY_DENIED },
    },
  }
}

/**
 * Register the MAZZ unconditional security guard on `tools/execute` before
 * `next()`. Refused calls short-circuit with a structured `isError`
 * {@link ToolExecutionResult} carrying `MazzSecurityPolicyError` /
 * `MAZZ_SECURITY_DENIED`.
 * @param ctx - plugin context carrying the `tools` service.
 */
export function installMazzSecurityGuard(ctx: Context): void {
  ctx.on('tools/execute', (exec, next): Promise<ToolExecutionResult> => {
    const reason = evaluateMazzSecurityGuard(exec.name, exec.arguments)
    if (reason !== undefined) {
      return Promise.resolve(mazzSecurityDeniedResult(reason))
    }
    return next()
  })
}
