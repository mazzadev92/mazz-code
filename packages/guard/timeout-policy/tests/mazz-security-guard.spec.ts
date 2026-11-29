/**
 * Unit and Cordis `tools/execute` integration coverage for the MAZZ Windows &
 * workspace security guardrails bundled with `timeout-policy`.
 */
import { describe, expect, it, vi } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { brandString } from '@deepseek-ai/dsh-brand'
import type { ToolCallId } from '@deepseek-ai/dsh-llm/types'
import SystemPrompt from '@deepseek-ai/dsh-system-prompt'
import ToolRuntime from '@deepseek-ai/dsh-tools'
import * as NativeToolExecutor from '@deepseek-ai/dsh-tool-executor-native'
import { defineContentToolFixture, executeToolFixture } from '@deepseek-ai/dsh-tool-testkit'
import * as timeoutPolicy from '@deepseek-ai/dsh-tool-call-timeout-policy'
import {
  evaluateMazzSecurityGuard,
  isSecretFile,
  isSensitiveDirectoryPath,
  MAZZ_SECURITY_DENIED,
} from '../src/mazz-security-guard.ts'

const testSignal = new AbortController().signal

async function setupWithTimeoutPolicy() {
  const ctx = new Context()
  await ctx.plugin(SystemPrompt)
  await ctx.plugin(ToolRuntime)
  await ctx.plugin(NativeToolExecutor)
  await ctx.plugin(timeoutPolicy)
  return ctx
}

describe('evaluateMazzSecurityGuard — destructive shell commands', () => {
  it.each([
    'rm -rf /tmp/project',
    'rmdir /s /q build',
    'rd /s /q dist',
    'del /f /q file.txt',
    'erase file.txt',
    'Remove-Item -Recurse -Force ./dist',
    'ri ./dist',
    'unlink file.txt',
    'shred -u secret.bin',
    'taskkill /F /PID 4242',
    'Stop-Process -Name node -Force',
    'spps -Id 4242',
    'kill -9 1234',
    'pkill -f python',
    'killall node',
    'format C:',
  ])('blocks direct destructive verb: %s', (command) => {
    expect(evaluateMazzSecurityGuard('pwsh', { command })).toBeDefined()
    expect(evaluateMazzSecurityGuard('bash', { command })).toBeDefined()
  })

  it.each([
    'r^m -rf build',
    'r""m -rf build',
    "r''m -rf build",
    'd^e^l secret.txt',
    'cmd /c del foo.txt',
    'C:\\Windows\\System32\\cmd.exe /c r^d /s /q build',
    'powershell -NoProfile -Command "Remove-Item -Recurse foo"',
    'pwsh -c "ri foo"',
    'bash -c "rm -rf /tmp/x"',
    'sh -c "unlink foo"',
    'iex "Remove-Item ./dist"',
    'eval "rm -rf ./dist"',
    'node -e "require(\'fs\').rmSync(\'dist\', { recursive: true })"',
    'node -e "fs.rm(\'dist\', () => {})"',
    'python -c "import shutil; shutil.rmtree(\'dist\')"',
    'python3 -c "import os; os.remove(\'foo.txt\')"',
  ])('blocks wrapper and escape bypass: %s', (command) => {
    expect(evaluateMazzSecurityGuard('shell', { command })).toBeDefined()
    expect(evaluateMazzSecurityGuard('custom_runner', { command })).toBeDefined()
  })

  it.each([
    'git clean -fd',
    'git rm -rf src',
    'git -C repo clean -fdx',
    'git reset --hard',
    'git -C repo reset --hard HEAD~1',
    'git checkout -- .',
    'git checkout -- src/index.ts',
    'find . -name "*.tmp" -delete',
    'robocopy src dst /MIR',
    'robocopy src dst /PURGE',
    '[System.IO.File]::Delete("foo.txt")',
    'powershell -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAKQA=',
    'powershell -en ZQBjAGgAbwAgAGgAaQA=',
    'powershell -e SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAKQA=',
    'pwsh -EncodedCommand ZQBjAGgAbwAgAGgAaQA=',
  ])('blocks destructive pattern: %s', (command) => {
    expect(evaluateMazzSecurityGuard('terminal', { command })).toBeDefined()
  })

  it('blocks short -e/-ec base64 flag on powershell/pwsh invocations', () => {
    expect(evaluateMazzSecurityGuard('pwsh', { command: 'pwsh -e ZQBjAGgAbwAgAGgAaQA=' })).toBeDefined()
    expect(evaluateMazzSecurityGuard('pwsh', { command: 'powershell.exe -NoProfile -ec ZQBjAGgAbwAgAGgAaQA=' })).toBeDefined()
  })

  it.each([
    'cat .env',
    'type .env.local',
    'Get-Content C:\\repo\\.env.production',
    'cat secret.key',
    'type server.pem',
    'cat .e^nv',
    'type .env:stream',
    'cat ~/.ssh/id_rsa',
    'type C:\\Users\\alice\\.aws\\credentials',
  ])('blocks shell commands referencing secrets or sensitive dirs: %s', (command) => {
    expect(evaluateMazzSecurityGuard('bash', { command })).toBeDefined()
  })

  it.each([
    'ls -la',
    'git status',
    'git diff --stat',
    'git log --format=oneline -n 5',
    'git checkout -b feat/mazz',
    'cat .env.example',
    'cat .env.sample',
    'cat .env.template',
    'cat .env.dist',
    'grep -e MyVeryLongIdentifierName src/index.ts',
    'pnpm test',
    'python app.py --check',
  ])('allows safe shell command: %s', (command) => {
    expect(evaluateMazzSecurityGuard('bash', { command })).toBeUndefined()
    expect(evaluateMazzSecurityGuard('pwsh', { command })).toBeUndefined()
  })
})

describe('evaluateMazzSecurityGuard — file & directory access', () => {
  it.each([
    ['path', '.env'],
    ['file_path', 'D:\\repo\\.env.local'],
    ['filePath', '/app/.env.production'],
    ['path', '.env.'],
    ['path', '.env:hidden'],
    ['target', 'certs/secret.key'],
    ['source', 'tls/private.pem'],
    ['destination', 'C:\\keys\\CONTROL.KEY'],
    ['path', 'C:\\Users\\alice\\.ssh\\id_ed25519'],
    ['file_path', '/home/alice/.aws/credentials'],
    ['cwd', 'C:\\Users\\alice\\.gnupg'],
    ['target', '/home/alice/.kube/config'],
  ] as const)('blocks %s=%s', (key, value) => {
    expect(evaluateMazzSecurityGuard('read', { [key]: value })).toBeDefined()
  })

  it('blocks secret entries inside array-valued path parameters', () => {
    expect(evaluateMazzSecurityGuard('copy', { source: ['src/index.ts', '.env'] })).toBeDefined()
  })

  it.each([
    '.env.example',
    '.env.sample',
    '.env.template',
    '.env.dist',
    'tls.key.example',
    'src/index.ts',
    'docs/ssh-setup.md',
    'packages/app/aws-client.ts',
  ])('allows non-secret path: %s', (filePath) => {
    expect(isSecretFile(filePath)).toBe(false)
    expect(isSensitiveDirectoryPath(filePath)).toBe(false)
    expect(evaluateMazzSecurityGuard('read', { file_path: filePath, path: filePath })).toBeUndefined()
  })

  it('handles null, undefined, and primitive inputs safely', () => {
    expect(evaluateMazzSecurityGuard('read', null)).toBeUndefined()
    expect(evaluateMazzSecurityGuard('read', undefined)).toBeUndefined()
    expect(evaluateMazzSecurityGuard('read', 42)).toBeUndefined()
  })
})

describe('installMazzSecurityGuard — tools/execute integration via timeout-policy', () => {
  it('blocks forbidden shell execution before invoking the tool body and returns MazzSecurityPolicyError', async () => {
    const ctx = await setupWithTimeoutPolicy()
    const body = vi.fn(async () => [{ type: 'text' as const, text: 'should not run' }])
    ctx.tools.register(defineContentToolFixture({
      name: 'pwsh',
      description: 'shell',
      parameters: {},
      execute: body,
    }))

    const result = await executeToolFixture(ctx, {
      callId: brandString<ToolCallId>('sec-1'),
      name: 'pwsh',
      arguments: { command: 'cmd /c del /f /q important.txt' },
      signal: testSignal,
    })

    expect(body).not.toHaveBeenCalled()
    expect(result.isError).toBe(true)
    if (result.isError) {
      expect(result.error.info).toEqual({
        name: 'MazzSecurityPolicyError',
        code: MAZZ_SECURITY_DENIED,
      })
      const firstBlock = result.content[0]
      expect(firstBlock?.type).toBe('text')
      if (firstBlock?.type === 'text') {
        expect(firstBlock.text).toContain('MAZZ security policy denied')
      }
    }
    await ctx.fiber.dispose()
  })

  it('blocks secret file reads and sensitive directories before invoking tool body', async () => {
    const ctx = await setupWithTimeoutPolicy()
    const body = vi.fn(async () => [{ type: 'text' as const, text: 'secret' }])
    ctx.tools.register(defineContentToolFixture({
      name: 'read',
      description: 'read file',
      parameters: {},
      execute: body,
    }))

    const envRes = await executeToolFixture(ctx, {
      callId: brandString<ToolCallId>('sec-2'),
      name: 'read',
      arguments: { file_path: '.env' },
      signal: testSignal,
    })
    const sshRes = await executeToolFixture(ctx, {
      callId: brandString<ToolCallId>('sec-3'),
      name: 'read',
      arguments: { path: 'C:\\Users\\alice\\.ssh\\id_rsa' },
      signal: testSignal,
    })

    expect(body).not.toHaveBeenCalled()
    expect(envRes.isError).toBe(true)
    expect(sshRes.isError).toBe(true)
    if (envRes.isError) expect(envRes.error.info?.code).toBe(MAZZ_SECURITY_DENIED)
    if (sshRes.isError) expect(sshRes.error.info?.code).toBe(MAZZ_SECURITY_DENIED)
    await ctx.fiber.dispose()
  })

  it('allows safe commands and .env.example reads through to the tool body', async () => {
    const ctx = await setupWithTimeoutPolicy()
    ctx.tools.register(defineContentToolFixture({
      name: 'pwsh',
      description: 'shell',
      parameters: {},
      execute: async () => [{ type: 'text' as const, text: 'On branch main' }],
    }))
    ctx.tools.register(defineContentToolFixture({
      name: 'read',
      description: 'read file',
      parameters: {},
      execute: async () => [{ type: 'text' as const, text: 'PORT=7070' }],
    }))

    const gitRes = await executeToolFixture(ctx, {
      callId: brandString<ToolCallId>('ok-1'),
      name: 'pwsh',
      arguments: { command: 'git status' },
      signal: testSignal,
    })
    const exampleRes = await executeToolFixture(ctx, {
      callId: brandString<ToolCallId>('ok-2'),
      name: 'read',
      arguments: { file_path: '.env.example' },
      signal: testSignal,
    })

    expect(gitRes.isError).toBe(false)
    expect(exampleRes.isError).toBe(false)
    await ctx.fiber.dispose()
  })
})
