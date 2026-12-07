/**
 * Proxy HTTP authentifié et durci contre le SSRF, transférant `/api/mazz-control/*`
 * vers la passerelle MAZZ Control locale (`http://127.0.0.1:7070/*`).
 *
 * Invariantes de sécurité :
 * - La cible amont est strictement restreinte à loopback (`127.0.0.1` / `localhost` / `::1`)
 *   et `redirect: 'manual'` empêche le SSRF par redirection.
 * - Seuls les préfixes d'API explicitement autorisés sont transférés.
 * - `control.key` est résolu côté serveur et injecté dans les en-têtes amont `X-Mazz-Key`
 *   et `Authorization: Bearer` ; il n'est jamais exposé au navigateur.
 * - Quand MAZZ Control est hors ligne ou sans réponse (> 1,8 s), renvoie du JSON HTTP 503
 *   sans faire planter le serveur web de l'Host.
 *
 * @module @deepseek-ai/dsh-web-app/mazz-control-proxy
 */

import { readFile } from 'node:fs/promises'
import type { IncomingMessage, OutgoingHttpHeaders, ServerResponse } from 'node:http'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Context } from '@deepseek-ai/cordis'
import type { PeerScope } from '@deepseek-ai/dsh-client-connection'
import type { WebServer } from '@deepseek-ai/dsh-host-webserver'

/** Route prefix registered on the Host WebServer. */
export const MAZZ_CONTROL_PROXY_PREFIX = '/api/mazz-control'

/** Default loopback origin of the local MAZZ Control gateway. */
export const DEFAULT_MAZZ_CONTROL_URL = 'http://127.0.0.1:7070'

/** Fast probe timeout so unresponsive loopback sockets never stall interactive controls. */
export const MAZZ_CONTROL_TIMEOUT_MS = 1800
const MAZZ_CONTROL_STANDARD_TIMEOUT_MS = 4000
const MAZZ_CONTROL_TELEMETRY_TIMEOUT_MS = 22_000

const MAX_PROXY_BODY_BYTES = 10 * 1024 * 1024
const OFFLINE_ERROR_MESSAGE = 'Passerelle MAZZ Control hors ligne (port 7070)'

// MAZZ-TODO[P2.7] : Brancher ce proxy sur les nouvelles routes du registre Control Plane (voir 08 Phase 2.7).
// MAZZ-TODO[P2.8] : Sécuriser le token du Control Plane (control.key résolu côté serveur, voir 08 Phase 2.8).

const ALLOWED_METHODS: ReadonlySet<string> = new Set([
  'GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE',
])

const ALLOWED_EXACT_PATHS: ReadonlySet<string> = new Set([
  '/health',
  '/api/status',
  '/api/session/status',
  '/api/library',
  '/api/hardware',
  '/api/quota',
  '/api/quotas',
  '/api/registry',
])

const ALLOWED_PREFIX_PATHS = [
  '/api/registry',
  '/api/models',
  '/api/backends',
  '/api/integrations',
  '/api/compute',
  '/compute',
] as const

function upstreamTimeoutForPath(pathname: string): number {
  if (
    pathname === '/api/quotas'
    || pathname === '/api/backends'
    || pathname.startsWith('/api/models/public')
    || pathname.startsWith('/api/models/download')
    || pathname.startsWith('/compute')
  ) {
    return MAZZ_CONTROL_TELEMETRY_TIMEOUT_MS
  }
  return MAZZ_CONTROL_STANDARD_TIMEOUT_MS
}

const ALLOWED_LOOPBACK_HOSTS: ReadonlySet<string> = new Set([
  '127.0.0.1',
  'localhost',
  '::1',
  '[::1]',
])

const ENCODED_TRAVERSAL_PATTERN = /%(?:2e|2f|5c|00)/iu

const STRIPPED_RESPONSE_HEADERS: ReadonlySet<string> = new Set([
  'authorization',
  'connection',
  'content-encoding',
  'content-length',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'set-cookie',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'x-mazz-key',
])

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..')

/**
 * Resolve and validate the upstream MAZZ Control base URL. Strictly enforces
 * loopback hosts (`127.0.0.1`, `localhost`, `::1`) to prevent SSRF.
 * @param rawUrl - explicit override; falls back to `process.env.MAZZ_CONTROL_URL`, then `http://127.0.0.1:7070`.
 * @returns validated loopback base URL, or `undefined` if rejected.
 */
export function resolveMazzControlBaseUrl(rawUrl?: string): URL | undefined {
  const configured = (rawUrl ?? process.env['MAZZ_CONTROL_URL'] ?? '').trim()
  const candidate = configured.length > 0 ? configured : DEFAULT_MAZZ_CONTROL_URL
  const parsed = URL.parse(candidate)
  if (parsed === null) return undefined
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined
  if (parsed.username !== '' || parsed.password !== '') return undefined
  if (parsed.search !== '' || parsed.hash !== '') return undefined
  if (!ALLOWED_LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())) return undefined
  parsed.pathname = parsed.pathname.replace(/\/+$/u, '')
  return parsed
}

/**
 * Check whether an upstream pathname matches the strict MAZZ Control allowlist.
 * @param pathname - decoded upstream pathname starting with `/`.
 * @returns true when the path is permitted through the proxy.
 */
export function isAllowedControlPath(pathname: string): boolean {
  if (!pathname.startsWith('/') || pathname.includes('\\') || pathname.includes('\0') || pathname.includes('//')) {
    return false
  }
  const segments = pathname.split('/')
  if (segments.some(segment => segment === '.' || segment === '..')) return false
  if (ALLOWED_EXACT_PATHS.has(pathname)) return true
  return ALLOWED_PREFIX_PATHS.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

/** Validated upstream path and query extracted from a proxy request URL. */
export type ControlTargetResolution =
  | { readonly ok: true; readonly pathname: string; readonly search: string }
  | { readonly ok: false; readonly status: 400 | 403; readonly error: string }

/**
 * Strip the `/api/mazz-control` mount prefix and verify the upstream subpath
 * against traversal hazards and the strict route allowlist.
 * @param requestUrl - raw `req.url` received by the Host WebServer.
 * @returns validated upstream pathname/search or an HTTP rejection descriptor.
 */
export function extractControlTarget(requestUrl: string | undefined): ControlTargetResolution {
  const parsed = URL.parse(requestUrl ?? '/', 'http://localhost')
  if (parsed === null) {
    return { ok: false, status: 400, error: 'URL de requête invalide' }
  }
  if (parsed.pathname !== MAZZ_CONTROL_PROXY_PREFIX && !parsed.pathname.startsWith(`${MAZZ_CONTROL_PROXY_PREFIX}/`)) {
    return { ok: false, status: 403, error: 'Route non autorisée par le proxy MAZZ Control' }
  }
  const rawSubpath = parsed.pathname.slice(MAZZ_CONTROL_PROXY_PREFIX.length) || '/'
  if (ENCODED_TRAVERSAL_PATTERN.test(rawSubpath)) {
    return { ok: false, status: 403, error: 'Chemin de requête refusé par le proxy MAZZ Control' }
  }
  let decodedPathname: string
  try {
    decodedPathname = decodeURIComponent(rawSubpath)
  } catch {
    return { ok: false, status: 400, error: 'Encodage URL invalide' }
  }
  if (!isAllowedControlPath(decodedPathname)) {
    return { ok: false, status: 403, error: 'Route non autorisée par le proxy MAZZ Control' }
  }
  return { ok: true, pathname: decodedPathname, search: parsed.search }
}

/**
 * Resolve the MAZZ Control API key strictly server-side in priority order:
 * 1. `process.env.MAZZ_CONTROL_KEY`
 * 2. `<repo>/services/mazz_control/control.key`
 * 3. `%USERPROFILE%\.mazz\control.key` (or `~/.mazz/control.key`)
 *
 * @param env - process environment map (defaults to `process.env`).
 * @param candidateFiles - optional override list for deterministic testing.
 * @returns the trimmed control key, or `undefined` when none is configured.
 */
export async function resolveMazzControlKey(
  env: NodeJS.ProcessEnv = process.env,
  candidateFiles?: readonly string[],
): Promise<string | undefined> {
  const envKey = env['MAZZ_CONTROL_KEY']?.trim()
  if (envKey !== undefined && envKey.length > 0) return envKey

  const files = candidateFiles ?? defaultKeyFileCandidates(env)
  for (const filePath of files) {
    try {
      const content = (await readFile(filePath, 'utf8')).trim()
      if (content.length > 0) return content
    } catch {
      // Missing or unreadable key file falls through to the next candidate.
    }
  }
  return undefined
}

function defaultKeyFileCandidates(env: NodeJS.ProcessEnv): readonly string[] {
  const repoKey = join(REPO_ROOT, 'services', 'mazz_control', 'control.key')
  const cwdKey = resolve(process.cwd(), 'services', 'mazz_control', 'control.key')
  const userProfile = env['USERPROFILE']?.trim()
  const homeDir = userProfile !== undefined && userProfile.length > 0 ? userProfile : homedir()
  const userKey = join(homeDir, '.mazz', 'control.key')
  return cwdKey === repoKey ? [repoKey, userKey] : [repoKey, cwdKey, userKey]
}

function sendJson(
  res: ServerResponse,
  status: number,
  payload: Readonly<Record<string, unknown>>,
  extraHeaders?: OutgoingHttpHeaders,
): void {
  if (res.writableEnded || res.destroyed) return
  if (res.headersSent) {
    res.destroy()
    return
  }
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    ...extraHeaders,
  })
  res.end(body)
}

function readRequestBody(req: IncomingMessage, maxBytes: number): Promise<Uint8Array<ArrayBuffer> | 'too-large'> {
  return new Promise((resolveBody, rejectBody) => {
    const chunks: Buffer[] = []
    let total = 0
    let settled = false
    const finish = (result: Uint8Array<ArrayBuffer> | 'too-large'): void => {
      if (settled) return
      settled = true
      cleanup()
      resolveBody(result)
    }
    const fail = (error: unknown): void => {
      if (settled) return
      settled = true
      cleanup()
      rejectBody(error instanceof Error ? error : new Error(String(error)))
    }
    const onData = (chunk: Buffer | string): void => {
      const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk
      total += buf.length
      if (total > maxBytes) {
        req.pause()
        finish('too-large')
        return
      }
      chunks.push(buf)
    }
    const onEnd = (): void => {
      const combined = Buffer.concat(chunks, total)
      const copy = new Uint8Array(new ArrayBuffer(combined.byteLength))
      copy.set(combined)
      finish(copy)
    }
    const onError = (error: Error): void => { fail(error) }
    const onAborted = (): void => { fail(new Error('client request aborted')) }
    const cleanup = (): void => {
      req.off('data', onData)
      req.off('end', onEnd)
      req.off('error', onError)
      req.off('aborted', onAborted)
    }
    req.on('data', onData)
    req.once('end', onEnd)
    req.once('error', onError)
    req.once('aborted', onAborted)
  })
}

function filterUpstreamResponseHeaders(headers: Headers): OutgoingHttpHeaders {
  const out: OutgoingHttpHeaders = {}
  headers.forEach((value, name) => {
    const lower = name.toLowerCase()
    if (STRIPPED_RESPONSE_HEADERS.has(lower)) return
    if (lower === 'location' && !value.startsWith('/')) return
    out[lower] = value
  })
  if (out['cache-control'] === undefined) {
    out['cache-control'] = 'no-store'
  }
  return out
}

/**
 * Handle one HTTP exchange under `/api/mazz-control/*` and relay it to the
 * local MAZZ Control service with server-injected credentials.
 * @param req - incoming HTTP request admitted by the Host WebServer.
 * @param res - outgoing HTTP response owned by this handler.
 * @param peer - admitted Peer from WebServer authentication, when present.
 */
export async function handleMazzControlProxyRequest(
  req: IncomingMessage,
  res: ServerResponse,
  peer?: PeerScope,
): Promise<void> {
  try {
    const principalKind: string | undefined = peer?.principal.kind
    if (principalKind !== undefined && principalKind !== 'owner') {
      sendJson(res, 403, { ok: false, error: 'Accès propriétaire requis' })
      return
    }
    const method = (req.method ?? 'GET').toUpperCase()
    if (!ALLOWED_METHODS.has(method)) {
      sendJson(res, 405, { ok: false, error: `Méthode HTTP non autorisée : ${method}` }, {
        allow: [...ALLOWED_METHODS].join(', '),
      })
      return
    }
    const target = extractControlTarget(req.url)
    if (!target.ok) {
      sendJson(res, target.status, { ok: false, error: target.error })
      return
    }
    const baseUrl = resolveMazzControlBaseUrl()
    if (baseUrl === undefined) {
      sendJson(res, 403, { ok: false, error: 'MAZZ_CONTROL_URL doit cibler strictement 127.0.0.1 ou localhost' })
      return
    }

    let body: Uint8Array<ArrayBuffer> | undefined
    if (method !== 'GET' && method !== 'HEAD') {
      const read = await readRequestBody(req, MAX_PROXY_BODY_BYTES)
      if (read === 'too-large') {
        sendJson(res, 413, { ok: false, error: 'Charge utile trop volumineuse pour le proxy MAZZ Control' })
        return
      }
      if (read.byteLength > 0) body = read
    }

    const headers = new Headers()
    const contentType = req.headers['content-type']
    if (typeof contentType === 'string' && contentType.trim().length > 0) {
      headers.set('content-type', contentType)
    }
    const accept = req.headers['accept']
    if (typeof accept === 'string' && accept.trim().length > 0) {
      headers.set('accept', accept)
    }
    const controlKey = await resolveMazzControlKey()
    if (controlKey !== undefined) {
      headers.set('X-Mazz-Key', controlKey)
      headers.set('Authorization', `Bearer ${controlKey}`)
    }

    const basePath = baseUrl.pathname.replace(/\/+$/u, '')
    const upstreamUrl = new URL(`${basePath}${target.pathname}${target.search}`, baseUrl.origin)
    const controller = new AbortController()
    const timer = setTimeout(() => {
      controller.abort()
    }, upstreamTimeoutForPath(target.pathname))
    const onClientClose = (): void => {
      if (!res.writableEnded) controller.abort()
    }
    res.once('close', onClientClose)

    try {
      const upstream = await fetch(upstreamUrl, {
        method,
        headers,
        ...body === undefined ? {} : { body },
        redirect: 'manual',
        signal: controller.signal,
      })
      const responseBytes = method === 'HEAD' ? undefined : Buffer.from(await upstream.arrayBuffer())
      if (res.writableEnded || res.destroyed) return
      res.writeHead(upstream.status, filterUpstreamResponseHeaders(upstream.headers))
      res.end(responseBytes)
    } catch {
      if (res.destroyed || res.writableEnded) return
      sendJson(res, 503, { ok: false, offline: true, error: OFFLINE_ERROR_MESSAGE })
    } finally {
      clearTimeout(timer)
      res.off('close', onClientClose)
    }
  } catch {
    sendJson(res, 503, { ok: false, offline: true, error: OFFLINE_ERROR_MESSAGE })
  }
}

/**
 * Mount the `/api/mazz-control/*` authenticated proxy on `ctx.webServer`.
 * Safely skips registration when run against minimal test doubles that omit `register`.
 * @param ctx - plugin context carrying the `webServer` service.
 */
export function registerMazzControlProxy(ctx: Context): void {
  const server: Partial<Pick<WebServer, 'register'>> = ctx.webServer
  if (server.register === undefined) return
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: MAZZ_CONTROL_PROXY_PREFIX,
    auth: 'required',
    handler: (req, res, peer) => handleMazzControlProxyRequest(req, res, peer),
  }), 'web-app: mazz-control proxy')
}
