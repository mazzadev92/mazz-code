/**
 * Engine & GPU settings section: live surface over the authenticated Host proxy
 * (`/api/mazz-control/*`) to the local MAZZ Control gateway (`127.0.0.1:7070`).
 * Renders only real telemetry returned by the gateway, or an in-place offline
 * notice with launch instructions when the gateway is stopped.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { InjectFace, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { en } from './locales.ts'
import styles from './MazzEngineSection.module.css'

/** Injected dependencies of {@link MazzEngineSection} (slot `inject`). */
export interface MazzEngineSectionInjected {
  /** Localized copy resolver from `settings.models`. */
  t: (key: keyof typeof en) => string
}

/** Props delivered to {@link MazzEngineSection} by the settings slot outlet. */
export type MazzEngineSectionProps = Partial<InjectFace<MazzEngineSectionInjected>>

const API_BASE = '/api/mazz-control'
const DEFAULT_PUBLIC_REPO = 'mazz92/mazz-models'
const ACTIVE_REFRESH_MS = 10_000
const QUOTA_ORDER = ['local', 'kaggle', 'colab', 'modal', 'groq'] as const

interface DiskEntry {
  readonly label: string
  readonly freeBytes?: number
  readonly totalBytes?: number
  readonly freeGb?: number
  readonly totalGb?: number
}

interface GatewayStatus {
  readonly activeModel?: string
  readonly gpu?: string
  readonly vramUsedBytes?: number
  readonly vramTotalBytes?: number
  readonly vramUsedMb?: number
  readonly vramTotalMb?: number
  readonly ramAvailableBytes?: number
  readonly ramTotalBytes?: number
  readonly ramUsedBytes?: number
  readonly disks: readonly DiskEntry[]
}

interface QuotaRow {
  readonly id: string
  readonly label: string
  readonly status: 'ok' | 'error'
  readonly valueText: string
  readonly detailText: string
}

interface PublicModelEntry {
  readonly filename: string
  readonly variantId?: string
  readonly name: string
  readonly params?: string
  readonly quant?: string
  readonly sizeBytes?: number
  readonly diskGb?: number
  readonly downloaded: boolean
  readonly fitsLocal?: boolean
  readonly hardwareBadge?: string
}

interface RegistryModelEntry {
  readonly repo_id?: string
  readonly file_name?: string
  readonly name?: string
  readonly modality?: string
  readonly kind?: string
  readonly metadata?: JsonRecord
  readonly variants?: readonly {
    readonly source?: string
    readonly id?: string
    readonly quant?: string
    readonly size_bytes?: number
    readonly metadata?: JsonRecord
  }[]
}

interface DownloadProgress {
  readonly id: string
  readonly filename: string
  readonly status: string
  readonly progress: number
  readonly error?: string
}

interface ComputeJobEntry {
  readonly id: string
  readonly title: string
  readonly status: string
  readonly progress?: number
  readonly message?: string
  readonly target?: string
  readonly deploymentId?: string
}

interface FetchJsonResult {
  readonly ok: boolean
  readonly status: number
  readonly offline: boolean
  readonly data: unknown
  readonly error?: string
}

type JsonRecord = Record<string, unknown>

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readString(record: JsonRecord, ...keys: readonly string[]): string | undefined {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'string' && value.trim().length > 0) return value.trim()
  }
  return undefined
}

function readNumber(record: JsonRecord, ...keys: readonly string[]): number | undefined {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'number' && Number.isFinite(value)) return value
  }
  return undefined
}

function readBoolean(record: JsonRecord, ...keys: readonly string[]): boolean | undefined {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'boolean') return value
  }
  return undefined
}

function basenameOf(filePath: string): string {
  const parts = filePath.split(/[/\\]/u)
  const tail = parts[parts.length - 1]
  return tail !== undefined && tail.length > 0 ? tail : filePath
}

function formatGigabytes(bytes: number): string {
  const gb = bytes / (1024 ** 3)
  if (gb >= 100) return `${gb.toFixed(0)} GB`
  if (gb >= 10) return `${gb.toFixed(1)} GB`
  if (gb >= 1) return `${gb.toFixed(2)} GB`
  return `${Math.round(bytes / (1024 ** 2))} MB`
}

function formatMbPair(usedMb: number | undefined, totalMb: number | undefined): string | undefined {
  if (totalMb === undefined && usedMb === undefined) return undefined
  if (usedMb !== undefined && totalMb !== undefined) {
    return `${(usedMb / 1024).toFixed(1)} / ${(totalMb / 1024).toFixed(1)} GB`
  }
  if (totalMb !== undefined) return `${(totalMb / 1024).toFixed(1)} GB`
  return `${((usedMb ?? 0) / 1024).toFixed(1)} GB`
}

function formatBytesPair(
  primary: number | undefined,
  total: number | undefined,
): string | undefined {
  if (primary === undefined && total === undefined) return undefined
  if (primary !== undefined && total !== undefined) {
    return `${formatGigabytes(primary)} / ${formatGigabytes(total)}`
  }
  return formatGigabytes(total ?? primary ?? 0)
}

function formatCompactCount(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`
  return String(Math.round(value))
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError'
}

async function fetchJson(
  path: string,
  init: RequestInit,
): Promise<FetchJsonResult> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        accept: 'application/json',
        ...init.headers,
      },
    })
    const text = await response.text()
    let data: unknown = null
    if (text.length > 0) {
      try {
        data = JSON.parse(text) as unknown
      } catch {
        data = null
      }
    }
    const record = isRecord(data) ? data : undefined
    const flaggedOffline = record?.['offline'] === true
    const errorMessage = extractErrorMessage(record)
    if (response.status === 503 || response.status === 502 || flaggedOffline) {
      return {
        ok: false,
        status: response.status,
        offline: true,
        data,
        ...(errorMessage === undefined ? {} : { error: errorMessage }),
      }
    }
    return {
      ok: response.ok,
      status: response.status,
      offline: false,
      data,
      ...(errorMessage === undefined ? {} : { error: errorMessage }),
    }
  } catch (error: unknown) {
    if (isAbortError(error)) throw error
    return {
      ok: false,
      status: 0,
      offline: true,
      data: null,
      ...(error instanceof Error && error.message.length > 0 ? { error: error.message } : {}),
    }
  }
}

function extractErrorMessage(record: JsonRecord | undefined): string | undefined {
  if (record === undefined) return undefined
  const direct = readString(record, 'error', 'message', 'detail')
  if (direct !== undefined) return direct
  const nested = record['error']
  if (isRecord(nested)) return readString(nested, 'message', 'detail', 'error')
  return undefined
}

function parseDisks(source: unknown): DiskEntry[] {
  if (!Array.isArray(source)) return []
  const out: DiskEntry[] = []
  for (const item of source) {
    if (!isRecord(item)) continue
    const label = readString(item, 'mount', 'path', 'drive', 'name', 'device')
    if (label === undefined) continue
    const freeBytes = readNumber(item, 'free_bytes', 'freeBytes', 'available_bytes', 'availableBytes')
    const totalBytes = readNumber(item, 'total_bytes', 'totalBytes', 'size_bytes', 'sizeBytes')
    const freeGb = readNumber(item, 'free_gb', 'freeGb', 'available_gb')
    const totalGb = readNumber(item, 'total_gb', 'totalGb')
    out.push({
      label,
      ...(freeBytes === undefined ? {} : { freeBytes }),
      ...(totalBytes === undefined ? {} : { totalBytes }),
      ...(freeGb === undefined ? {} : { freeGb }),
      ...(totalGb === undefined ? {} : { totalGb }),
    })
  }
  return out
}

function parseGatewayStatus(statusData: unknown, hardwareData: unknown): GatewayStatus {
  const statusRec = isRecord(statusData) ? statusData : {}
  const hwRec = isRecord(hardwareData)
    ? hardwareData
    : isRecord(statusRec['hardware'])
      ? statusRec['hardware']
      : isRecord(statusRec['machine'])
        ? statusRec['machine']
        : statusRec
  const localRec = isRecord(statusRec['local']) ? statusRec['local'] : undefined
  const runtimeRec = localRec !== undefined && isRecord(localRec['runtime'])
    ? localRec['runtime']
    : isRecord(statusRec['runtime'])
      ? statusRec['runtime']
      : undefined
  const localModels = localRec !== undefined && Array.isArray(localRec['models'])
    ? localRec['models'].filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : []

  const rawModel = readString(statusRec, 'active_model', 'activeModel', 'loaded_model', 'model')
    ?? (localRec === undefined ? undefined : readString(localRec, 'active_model', 'activeModel', 'model'))
    ?? (runtimeRec === undefined ? undefined : readString(runtimeRec, 'model_path', 'modelPath', 'model'))
    ?? localModels[0]
  const activeModel = rawModel === undefined ? undefined : basenameOf(rawModel)

  const gpuField = hwRec['gpu'] ?? statusRec['gpu']
  const gpusField = hwRec['gpus'] ?? statusRec['gpus']
  const firstGpu = Array.isArray(gpusField) && gpusField.length > 0 && isRecord(gpusField[0])
    ? gpusField[0]
    : isRecord(gpuField)
      ? gpuField
      : undefined
  const gpuName = typeof gpuField === 'string' && gpuField.trim().length > 0
    ? gpuField.trim()
    : firstGpu === undefined
      ? readString(hwRec, 'gpu_name', 'gpuName', 'adapter')
      : readString(firstGpu, 'name', 'model', 'label', 'adapter')

  const vramRec = isRecord(hwRec['vram']) ? hwRec['vram'] : firstGpu
  const vramUsedBytes = (
    vramRec === undefined ? undefined : readNumber(vramRec, 'used_bytes', 'usedBytes', 'vram_used_bytes')
  ) ?? readNumber(hwRec, 'vram_used_bytes', 'vramUsedBytes')
  const vramTotalBytes = (
    vramRec === undefined
      ? undefined
      : readNumber(vramRec, 'total_bytes', 'totalBytes', 'vram_total_bytes', 'vram_bytes')
  ) ?? readNumber(hwRec, 'vram_total_bytes', 'vramTotalBytes', 'vram_bytes')
  const vramUsedMb = (
    vramRec === undefined ? undefined : readNumber(vramRec, 'used_mb', 'usedMb', 'vram_used_mb')
  ) ?? readNumber(hwRec, 'vram_used_mb', 'vramUsedMb')
  const vramTotalMb = (
    vramRec === undefined
      ? undefined
      : readNumber(vramRec, 'total_mb', 'totalMb', 'vram_total_mb', 'vram_mb', 'memory_mb')
  ) ?? readNumber(hwRec, 'vram_total_mb', 'vramTotalMb', 'vram_mb')

  const ramRec = isRecord(hwRec['ram']) ? hwRec['ram'] : isRecord(hwRec['memory']) ? hwRec['memory'] : hwRec
  const ramTotalBytes = readNumber(ramRec, 'ram_total_bytes', 'ramTotalBytes', 'total_bytes', 'totalBytes')
  const ramAvailableBytes = readNumber(
    ramRec,
    'ram_available_bytes',
    'ramAvailableBytes',
    'available_bytes',
    'availableBytes',
    'free_bytes',
  )
  const ramUsedBytes = readNumber(ramRec, 'ram_used_bytes', 'ramUsedBytes', 'used_bytes', 'usedBytes')
    ?? (ramTotalBytes !== undefined && ramAvailableBytes !== undefined ? Math.max(0, ramTotalBytes - ramAvailableBytes) : undefined)

  const disks = parseDisks(hwRec['disks'] ?? statusRec['disks'] ?? hwRec['storage'])
  if (disks.length === 0) {
    const freeBytes = readNumber(hwRec, 'disk_free_bytes', 'diskFreeBytes')
    const totalBytes = readNumber(hwRec, 'disk_total_bytes', 'diskTotalBytes')
    const freeGb = readNumber(hwRec, 'disk_free_gb', 'diskFreeGb')
    const totalGb = readNumber(hwRec, 'disk_total_gb', 'diskTotalGb')
    if (freeBytes !== undefined || totalBytes !== undefined || freeGb !== undefined || totalGb !== undefined) {
      disks.push({
        label: readString(hwRec, 'disk_path', 'disk_mount', 'models_dir') ?? 'Local',
        ...(freeBytes === undefined ? {} : { freeBytes }),
        ...(totalBytes === undefined ? {} : { totalBytes }),
        ...(freeGb === undefined ? {} : { freeGb }),
        ...(totalGb === undefined ? {} : { totalGb }),
      })
    }
  }

  return {
    ...(activeModel === undefined ? {} : { activeModel }),
    ...(gpuName === undefined ? {} : { gpu: gpuName }),
    ...(vramUsedBytes === undefined ? {} : { vramUsedBytes }),
    ...(vramTotalBytes === undefined ? {} : { vramTotalBytes }),
    ...(vramUsedMb === undefined ? {} : { vramUsedMb }),
    ...(vramTotalMb === undefined ? {} : { vramTotalMb }),
    ...(ramAvailableBytes === undefined ? {} : { ramAvailableBytes }),
    ...(ramTotalBytes === undefined ? {} : { ramTotalBytes }),
    ...(ramUsedBytes === undefined ? {} : { ramUsedBytes }),
    disks,
  }
}

function formatQuotaEntry(id: string, record: JsonRecord): QuotaRow {
  const label = readString(record, 'label', 'name') ?? id
  const statusRaw = readString(record, 'status')
  const errorText = readString(record, 'error', 'reason')
  const status: 'ok' | 'error' = statusRaw === 'error' || errorText !== undefined ? 'error' : 'ok'
  if (status === 'error') {
    return {
      id,
      label,
      status: 'error',
      valueText: '—',
      detailText: errorText ?? readString(record, 'source') ?? '',
    }
  }

  const unit = readString(record, 'unit')
  const remaining = readNumber(record, 'remaining', 'remaining_hours')
  const limit = readNumber(record, 'limit', 'max_hours')
  const used = readNumber(record, 'used', 'used_hours')
  const percent = readNumber(record, 'percent', 'percentage')
  const reset = readString(record, 'reset', 'reset_requests')

  let valueText = '—'
  const detailParts: string[] = []

  if (id === 'local') {
    const genRate = readNumber(record, 'gen_tok_per_s')
    const tokensGen = readNumber(record, 'tokens_generated')
    const parts: string[] = []
    if (genRate !== undefined) parts.push(`${genRate.toFixed(1)} tok/s`)
    if (tokensGen !== undefined) parts.push(`${formatCompactCount(tokensGen)} tok`)
    if (parts.length > 0) valueText = parts.join(' · ')
    const cost = readString(record, 'cost')
    if (cost !== undefined) detailParts.push(cost)
  } else if (id === 'groq') {
    const reqRem = readNumber(record, 'requests_remaining')
    const reqLim = readNumber(record, 'requests_limit')
    const tokRem = readNumber(record, 'tokens_remaining')
    const tokLim = readNumber(record, 'tokens_limit')
    if (reqRem !== undefined && reqLim !== undefined) {
      valueText = `${formatCompactCount(reqRem)} / ${formatCompactCount(reqLim)} req`
    } else if (reqRem !== undefined) {
      valueText = `${formatCompactCount(reqRem)} req`
    }
    if (tokRem !== undefined && tokLim !== undefined) {
      detailParts.push(`${formatCompactCount(tokRem)} / ${formatCompactCount(tokLim)} tok/min`)
    }
  } else if (id === 'modal' || unit === 'USD') {
    if (remaining !== undefined && limit !== undefined) {
      valueText = `$${remaining.toFixed(2)} / $${limit.toFixed(2)}`
    } else if (remaining !== undefined) {
      valueText = `$${remaining.toFixed(2)}`
    }
    if (used !== undefined) detailParts.push(`$${used.toFixed(2)} used`)
  } else if (id === 'colab') {
    if (remaining !== undefined) valueText = `${remaining.toFixed(1)} CU`
    const burn = readNumber(record, 'burn_per_hour')
    if (burn !== undefined) detailParts.push(`${burn.toFixed(2)} CU/h`)
    const activeSessions = readNumber(record, 'active_sessions')
    if (activeSessions !== undefined && activeSessions > 0) detailParts.push(`${String(activeSessions)} active`)
  } else if (remaining !== undefined && limit !== undefined) {
    const suffix = unit === 'heures/semaine' ? 'h' : unit !== undefined ? ` ${unit}` : ''
    valueText = `${remaining.toFixed(1)} / ${limit.toFixed(1)}${suffix}`
    if (percent !== undefined) detailParts.push(`${percent.toFixed(0)}%`)
  } else if (remaining !== undefined) {
    valueText = unit === undefined ? String(remaining) : `${String(remaining)} ${unit}`
  } else if (used !== undefined && limit !== undefined) {
    valueText = `${String(used)} / ${String(limit)}`
  }

  if (reset !== undefined) detailParts.push(reset)
  const source = readString(record, 'source')
  if (detailParts.length === 0 && source !== undefined) detailParts.push(source)

  return {
    id,
    label,
    status: 'ok',
    valueText,
    detailText: detailParts.join(' · '),
  }
}

function parseQuotas(data: unknown): QuotaRow[] {
  const rows: QuotaRow[] = []
  if (isRecord(data) && Array.isArray(data['sources'])) {
    for (const item of data['sources']) {
      if (!isRecord(item)) continue
      const id = readString(item, 'id', 'source_id', 'name')
      if (id === undefined) continue
      rows.push(formatQuotaEntry(id.toLowerCase(), item))
    }
  } else if (isRecord(data)) {
    const container = isRecord(data['quotas']) ? data['quotas'] : data
    for (const [key, value] of Object.entries(container)) {
      if (!isRecord(value)) continue
      rows.push(formatQuotaEntry(key.toLowerCase(), value))
    }
  }
  const rank = (id: string): number => {
    const index = QUOTA_ORDER.indexOf(id as (typeof QUOTA_ORDER)[number])
    return index === -1 ? QUOTA_ORDER.length : index
  }
  return rows.sort((a, b) => rank(a.id) - rank(b.id))
}

function parsePublicCatalog(data: unknown): {
  readonly repo: string
  readonly license?: string
  readonly models: readonly PublicModelEntry[]
  readonly error?: string
} {
  if (!isRecord(data)) return { repo: DEFAULT_PUBLIC_REPO, models: [] }
  const repo = readString(data, 'repo') ?? DEFAULT_PUBLIC_REPO
  const license = readString(data, 'license')
  const error = readString(data, 'error')
  const rawModels = Array.isArray(data['models']) ? data['models'] : []
  const models: PublicModelEntry[] = []
  if (rawModels.some(item => isRecord(item) && Array.isArray(item['variants']))) {
    for (const raw of rawModels as RegistryModelEntry[]) {
      const filename = raw.file_name
      if (filename === undefined) continue
      const publicVariant = raw.variants?.find(variant => variant.source === 'public' || variant.source === 'local+public')
      if (publicVariant === undefined && raw.repo_id !== repo) continue
      const metadata = { ...(raw.metadata ?? {}), ...(publicVariant?.metadata ?? {}) }
      const downloaded = raw.variants?.some(variant => variant.source === 'local' || variant.source === 'local+public') ?? false
      const params = readString(metadata, 'params')
      const quant = publicVariant?.quant
      const sizeBytes = publicVariant?.size_bytes
      const diskGb = readNumber(metadata, 'disk_gb', 'diskGb')
      const fitsLocal = readBoolean(metadata, 'fits_local', 'fitsLocal')
      const hardwareBadge = readString(metadata, 'hardware_badge', 'hardwareBadge')
      models.push({
        filename,
        ...(publicVariant?.id === undefined ? {} : { variantId: publicVariant.id }),
        name: raw.name ?? filename,
        downloaded,
        ...(params === undefined ? {} : { params }),
        ...(quant === undefined ? {} : { quant }),
        ...(sizeBytes === undefined ? {} : { sizeBytes }),
        ...(diskGb === undefined ? {} : { diskGb }),
        ...(fitsLocal === undefined ? {} : { fitsLocal }),
        ...(hardwareBadge === undefined ? {} : { hardwareBadge }),
      })
    }
    return { repo, models, ...(error === undefined ? {} : { error }) }
  }
  for (const item of rawModels) {
    if (!isRecord(item)) continue
    const filename = readString(item, 'filename', 'file', 'id')
    if (filename === undefined) continue
    const name = readString(item, 'name') ?? filename
    const params = readString(item, 'params')
    const quant = readString(item, 'quant')
    const sizeBytes = readNumber(item, 'size_bytes', 'sizeBytes')
    const diskGb = readNumber(item, 'disk_gb', 'diskGb')
    const downloaded = readBoolean(item, 'downloaded') ?? false
    const fitsLocal = readBoolean(item, 'fits_local', 'fitsLocal')
    const hardwareBadge = readString(item, 'hardware_badge', 'hardwareBadge')
    models.push({
      filename,
      name,
      downloaded,
      ...(params === undefined ? {} : { params }),
      ...(quant === undefined ? {} : { quant }),
      ...(sizeBytes === undefined ? {} : { sizeBytes }),
      ...(diskGb === undefined ? {} : { diskGb }),
      ...(fitsLocal === undefined ? {} : { fitsLocal }),
      ...(hardwareBadge === undefined ? {} : { hardwareBadge }),
    })
  }
  return {
    repo,
    models,
    ...(license === undefined ? {} : { license }),
    ...(error === undefined ? {} : { error }),
  }
}

function parseDownloads(data: unknown): readonly DownloadProgress[] {
  const raw = isRecord(data) && Array.isArray(data['downloads']) ? data['downloads'] : Array.isArray(data) ? data : []
  const out: DownloadProgress[] = []
  for (const item of raw) {
    if (!isRecord(item)) continue
    const id = readString(item, 'id')
    const filename = readString(item, 'filename')
    const status = readString(item, 'status')
    if (id === undefined || filename === undefined || status === undefined) continue
    const progress = readNumber(item, 'progress') ?? 0
    const error = readString(item, 'error')
    out.push({
      id,
      filename,
      status,
      progress,
      ...(error === undefined ? {} : { error }),
    })
  }
  return out
}

function parseJobs(data: unknown): readonly ComputeJobEntry[] {
  const raw = isRecord(data) && Array.isArray(data['jobs']) ? data['jobs'] : Array.isArray(data) ? data : []
  const out: ComputeJobEntry[] = []
  for (const item of raw) {
    if (!isRecord(item)) continue
    const id = readString(item, 'id', 'job_id')
    if (id === undefined) continue
    const title = readString(item, 'title', 'name', 'model') ?? id
    const status = (readString(item, 'status') ?? 'unknown').toLowerCase()
    const progress = readNumber(item, 'progress')
    const message = readString(item, 'message', 'detail')
    const target = readString(item, 'target', 'provider')
    const deploymentId = readString(item, 'deployment_id', 'deploymentId')
    out.push({
      id,
      title,
      status,
      ...(progress === undefined ? {} : { progress }),
      ...(message === undefined ? {} : { message }),
      ...(target === undefined ? {} : { target }),
      ...(deploymentId === undefined ? {} : { deploymentId }),
    })
  }
  return out
}

function isJobActive(status: string): boolean {
  return status === 'running' || status === 'queued' || status === 'starting' || status === 'active'
}

function isDownloadActive(status: string): boolean {
  return status === 'queued' || status === 'downloading'
}

/**
 * Navigation icon for the Engine & GPU settings section (`settings.section.icon`).
 * @param props - icon dimensions supplied by the settings shell.
 * @returns crisp inline hexagonal chip mark inheriting `currentColor`.
 */
export function MazzEngineSectionIcon({ size }: PropsRuntime<'settings.section.icon'>): ReactNode {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1.75 13.4 4.87v6.26L8 14.25 2.6 11.13V4.87L8 1.75Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

/**
 * Render the unified Engine & GPU settings section (`id: 'mazz-engine'`).
 * @param props - slot-delivered localized copy function.
 * @returns the section element tree, or null while the slot has not injected yet.
 */
export function MazzEngineSection(props: MazzEngineSectionProps): ReactNode {
  const { t } = props
  if (t === undefined) return null
  return <LoadedMazzEngineSection t={t} />
}

function LoadedMazzEngineSection({ t }: MazzEngineSectionInjected): ReactNode {
  const [loading, setLoading] = useState(true)
  const [offline, setOffline] = useState(false)
  const [offlineDetail, setOfflineDetail] = useState<string | undefined>(undefined)
  const [status, setStatus] = useState<GatewayStatus>({ disks: [] })
  const [quotas, setQuotas] = useState<readonly QuotaRow[]>([])
  const [catalogRepo, setCatalogRepo] = useState(DEFAULT_PUBLIC_REPO)
  const [catalogLicense, setCatalogLicense] = useState<string | undefined>(undefined)
  const [catalogError, setCatalogError] = useState<string | undefined>(undefined)
  const [models, setModels] = useState<readonly PublicModelEntry[]>([])
  const [downloads, setDownloads] = useState<readonly DownloadProgress[]>([])
  const [jobs, setJobs] = useState<readonly ComputeJobEntry[]>([])
  const [downloadingFiles, setDownloadingFiles] = useState<ReadonlySet<string>>(() => new Set())
  const [downloadError, setDownloadError] = useState<string | undefined>(undefined)
  const [stoppingJobs, setStoppingJobs] = useState<ReadonlySet<string>>(() => new Set())
  const [jobError, setJobError] = useState<string | undefined>(undefined)

  const abortRef = useRef<AbortController | null>(null)
  const mountedRef = useRef(true)

  const refresh = useCallback(async () => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setLoading(true)

    try {
      const fastPhase = Promise.all([
        fetchJson('/api/session/status', { method: 'GET', signal: controller.signal }),
        fetchJson('/api/registry/models', { method: 'GET', signal: controller.signal }),
        fetchJson('/api/registry/downloads', { method: 'GET', signal: controller.signal }),
        fetchJson('/api/registry/jobs', { method: 'GET', signal: controller.signal }),
      ]).then(([statusRes, libraryRes, downloadsRes, jobsRes]) => {
        if (!mountedRef.current || controller.signal.aborted) return false
        const coreOffline = statusRes.offline && libraryRes.offline
        if (coreOffline) {
          setOffline(true)
          setOfflineDetail(statusRes.error ?? libraryRes.error)
          return false
        }
        const hardwareData = statusRes.data
        setOffline(false)
        setOfflineDetail(undefined)
        setStatus(parseGatewayStatus(statusRes.data, hardwareData))
        if (downloadsRes.ok) setDownloads(parseDownloads(downloadsRes.data))
        if (jobsRes.ok) setJobs(parseJobs(jobsRes.data))
        return true
      })

      const catalogPhase = fetchJson('/api/registry/models', { method: 'GET', signal: controller.signal })
        .then((catalogRes) => {
          if (!mountedRef.current || controller.signal.aborted) return
          if (catalogRes.ok) {
            setOffline(false)
            setOfflineDetail(undefined)
            const parsedCatalog = parsePublicCatalog(catalogRes.data)
            setCatalogRepo(parsedCatalog.repo)
            setCatalogLicense(parsedCatalog.license)
            setCatalogError(parsedCatalog.error)
            setModels(parsedCatalog.models)
          }
        })

      const quotasPhase = fetchJson('/api/registry/quotas', { method: 'GET', signal: controller.signal })
        .then((quotasRes) => {
          if (!mountedRef.current || controller.signal.aborted) return
          if (quotasRes.ok) {
            setOffline(false)
            setOfflineDetail(undefined)
            setQuotas(parseQuotas(quotasRes.data))
          }
        })

      await Promise.allSettled([fastPhase, catalogPhase, quotasPhase])
      if (!mountedRef.current || controller.signal.aborted) return
      setLoading(false)
    } catch (error: unknown) {
      if (isAbortError(error)) return
      if (!mountedRef.current) return
      setOffline(true)
      setOfflineDetail(error instanceof Error ? error.message : undefined)
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    void refresh()
    return () => {
      mountedRef.current = false
      abortRef.current?.abort()
    }
  }, [refresh])

  const hasActiveWork = !offline
    && (jobs.some(job => isJobActive(job.status)) || downloads.some(item => isDownloadActive(item.status)))

  useEffect(() => {
    if (!hasActiveWork) return
    const interval = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      void refresh()
    }, ACTIVE_REFRESH_MS)
    return () => { window.clearInterval(interval) }
  }, [hasActiveWork, refresh])

  const startDownload = async (model: PublicModelEntry): Promise<void> => {
    setDownloadError(undefined)
    setDownloadingFiles(previous => new Set([...previous, model.filename]))
    try {
      const variantId = model.variantId ?? model.filename
      const result = await fetchJson(`/api/registry/variants/${encodeURIComponent(variantId)}/download`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          filename: model.filename,
          repo: catalogRepo,
          personal: false,
        }),
      })
      if (!mountedRef.current) return
      if (result.offline) {
        setOffline(true)
        setOfflineDetail(result.error)
        return
      }
      if (!result.ok) {
        setDownloadError(result.error ?? t('engineDownloadFailed'))
        return
      }
      if (isRecord(result.data) && isRecord(result.data['download'])) {
        const added = parseDownloads([result.data['download']])
        if (added.length > 0) {
          const item = added[0]
          if (item !== undefined) {
            setDownloads(previous => [item, ...previous.filter(existing => existing.filename !== item.filename)])
          }
        }
      }
      void refresh()
    } catch (error: unknown) {
      if (!mountedRef.current || isAbortError(error)) return
      setDownloadError(error instanceof Error ? error.message : t('engineDownloadFailed'))
    } finally {
      if (mountedRef.current) {
        setDownloadingFiles((previous) => {
          const next = new Set(previous)
          next.delete(model.filename)
          return next
        })
      }
    }
  }

  const stopJob = async (job: ComputeJobEntry): Promise<void> => {
    setJobError(undefined)
    setStoppingJobs(previous => new Set([...previous, job.id]))
    try {
      const stopPath = `/api/registry/deployments/${encodeURIComponent(job.deploymentId ?? job.id)}/stop`
      const result = await fetchJson(stopPath, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(
          job.deploymentId !== undefined ? { deployment_id: job.deploymentId } : { deployment_id: job.id },
        ),
      })
      if (!mountedRef.current) return
      if (result.offline) {
        setOffline(true)
        setOfflineDetail(result.error)
        return
      }
      if (!result.ok) {
        setJobError(result.error ?? t('engineJobStopFailed'))
        return
      }
      void refresh()
    } catch (error: unknown) {
      if (!mountedRef.current || isAbortError(error)) return
      setJobError(error instanceof Error ? error.message : t('engineJobStopFailed'))
    } finally {
      if (mountedRef.current) {
        setStoppingJobs((previous) => {
          const next = new Set(previous)
          next.delete(job.id)
          return next
        })
      }
    }
  }

  const vramDisplay = formatBytesPair(status.vramUsedBytes, status.vramTotalBytes)
    ?? formatMbPair(status.vramUsedMb, status.vramTotalMb)
  const ramDisplay = formatBytesPair(status.ramUsedBytes ?? status.ramAvailableBytes, status.ramTotalBytes)

  const downloadByFile = new Map<string, DownloadProgress>()
  for (const item of downloads) {
    if (!downloadByFile.has(item.filename)) downloadByFile.set(item.filename, item)
  }

  const jobStatusLabel = (state: string): string => {
    if (state === 'running' || state === 'starting' || state === 'active') return t('engineJobRunning')
    if (state === 'queued') return t('engineJobQueued')
    if (state === 'done' || state === 'completed') return t('engineJobDone')
    if (state === 'stopped' || state === 'cancelled') return t('engineJobStopped')
    if (state === 'failed' || state === 'error') return t('engineJobFailed')
    return state
  }

  const jobDotClass = (state: string): string => {
    if (state === 'running' || state === 'active' || state === 'done' || state === 'completed') {
      return `${styles['dot']} ${styles['dotOnline']}`
    }
    if (state === 'queued' || state === 'starting') return `${styles['dot']} ${styles['dotWarn']}`
    if (state === 'failed' || state === 'error') return `${styles['dot']} ${styles['dotError']}`
    return `${styles['dot']} ${styles['dotIdle']}`
  }

  return (
    <div className={styles['section']}>
      <div className={styles['header']}>
        <div className={styles['headerCopy']}>
          <h2 className={styles['title']}>{t('engineTitle')}</h2>
          <p className={styles['intro']}>{t('engineIntro')}</p>
        </div>
        <button
          type="button"
          className={styles['actionButton']}
          disabled={loading}
          onClick={() => { void refresh() }}
        >
          {loading ? t('engineRefreshing') : t('engineRefresh')}
        </button>
      </div>

      {offline
        ? (
          <section className={styles['offlineNotice']} role="status" aria-live="polite">
            <div className={styles['offlineHead']}>
              <span className={`${styles['dot']} ${styles['dotIdle']}`} aria-hidden="true" />
              <h3 className={styles['offlineTitle']}>{t('engineOfflineTitle')}</h3>
            </div>
            <p className={styles['offlineBody']}>{t('engineOfflineBody')}</p>
            {offlineDetail !== undefined && offlineDetail.length > 0
              ? <p className={styles['listRowSub']}>{offlineDetail}</p>
              : null}
            <div className={styles['offlineCommandRow']}>
              <span>{t('engineOfflineHint')}</span>
              <code className={styles['codeInline']}>LANCER_MAZZ_CODE.cmd</code>
            </div>
            <div className={styles['offlineActions']}>
              <button
                type="button"
                className={styles['actionButton']}
                disabled={loading}
                onClick={() => { void refresh() }}
              >
                {t('engineRetry')}
              </button>
            </div>
          </section>
        )
        : (
          <>
            <section className={styles['block']} aria-labelledby="mazz-engine-gateway-heading">
              <div className={styles['blockHead']}>
                <h3 id="mazz-engine-gateway-heading" className={styles['blockTitle']}>{t('engineBlockGateway')}</h3>
                <span className={`${styles['blockMeta']} ${styles['mono']}`}>127.0.0.1:7070</span>
              </div>
              <dl className={styles['kvList']}>
                <div className={styles['kvRow']}>
                  <dt className={styles['kvKey']}>{t('engineStatusLabel')}</dt>
                  <dd className={styles['kvValue']}>
                    <span className={styles['statusInline']}>
                      <span className={`${styles['dot']} ${styles['dotOnline']}`} aria-hidden="true" />
                      <span>{t('engineStatusOnline')}</span>
                    </span>
                  </dd>
                </div>
                <div className={styles['kvRow']}>
                  <dt className={styles['kvKey']}>{t('engineActiveModel')}</dt>
                  <dd className={`${styles['kvValue']} ${status.activeModel === undefined ? styles['muted'] : styles['mono']}`}>
                    {status.activeModel ?? t('engineNoActiveModel')}
                  </dd>
                </div>
                {status.gpu !== undefined
                  ? (
                    <div className={styles['kvRow']}>
                      <dt className={styles['kvKey']}>{t('engineGpu')}</dt>
                      <dd className={styles['kvValue']}>{status.gpu}</dd>
                    </div>
                  )
                  : null}
                {vramDisplay !== undefined
                  ? (
                    <div className={styles['kvRow']}>
                      <dt className={styles['kvKey']}>{t('engineVram')}</dt>
                      <dd className={`${styles['kvValue']} ${styles['mono']}`}>{vramDisplay}</dd>
                    </div>
                  )
                  : null}
                {ramDisplay !== undefined
                  ? (
                    <div className={styles['kvRow']}>
                      <dt className={styles['kvKey']}>{t('engineRam')}</dt>
                      <dd className={`${styles['kvValue']} ${styles['mono']}`}>{ramDisplay}</dd>
                    </div>
                  )
                  : null}
                {status.disks.length > 0
                  ? (
                    <div className={styles['kvRow']}>
                      <dt className={styles['kvKey']}>{t('engineDisks')}</dt>
                      <dd className={`${styles['kvValue']} ${styles['mono']}`}>
                        <div className={styles['diskList']}>
                          {status.disks.map((disk) => {
                            const sizeText = formatBytesPair(disk.freeBytes, disk.totalBytes)
                              ?? (disk.freeGb !== undefined && disk.totalGb !== undefined
                                ? `${disk.freeGb.toFixed(1)} / ${disk.totalGb.toFixed(1)} GB`
                                : disk.freeGb !== undefined
                                  ? `${disk.freeGb.toFixed(1)} GB`
                                  : '—')
                            return <span key={disk.label}>{`${disk.label}  ${sizeText}`}</span>
                          })}
                        </div>
                      </dd>
                    </div>
                  )
                  : null}
              </dl>
            </section>

            <section className={styles['block']} aria-labelledby="mazz-engine-quotas-heading">
              <div className={styles['blockHead']}>
                <h3 id="mazz-engine-quotas-heading" className={styles['blockTitle']}>{t('engineBlockQuotas')}</h3>
              </div>
              {quotas.length === 0
                ? <p className={styles['emptyRow']}>{t('engineQuotasEmpty')}</p>
                : (
                  <div className={styles['tableWrap']}>
                    <table className={styles['table']}>
                      <thead>
                        <tr>
                          <th scope="col">{t('engineColSource')}</th>
                          <th scope="col">{t('engineColStatus')}</th>
                          <th scope="col">{t('engineColValue')}</th>
                          <th scope="col">{t('engineColDetail')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {quotas.map(row => (
                          <tr key={row.id}>
                            <td className={styles['quotaSourceCell']}>{row.label}</td>
                            <td>
                              <span className={styles['statusInline']}>
                                <span
                                  className={`${styles['dot']} ${row.status === 'ok' ? styles['dotOnline'] : styles['dotIdle']}`}
                                  aria-hidden="true"
                                />
                                <span>{row.status === 'ok' ? t('engineQuotaOk') : t('engineQuotaError')}</span>
                              </span>
                            </td>
                            <td className={styles['quotaValueCell']}>{row.valueText}</td>
                            <td className={styles['quotaDetailCell']}>{row.detailText || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
            </section>

            <section className={styles['block']} aria-labelledby="mazz-engine-fleet-heading">
              <div className={styles['blockHead']}>
                <h3 id="mazz-engine-fleet-heading" className={styles['blockTitle']}>{t('engineBlockFleet')}</h3>
                <span className={`${styles['blockMeta']} ${styles['mono']}`}>
                  {catalogLicense === undefined
                    ? `${catalogRepo} · ${t('engineFleetMeta')}`
                    : `${catalogRepo} · ${catalogLicense}`}
                </span>
              </div>
              {catalogError !== undefined
                ? <p className={styles['inlineError']} role="status">{catalogError}</p>
                : null}
              {downloadError !== undefined
                ? <p className={styles['inlineError']} role="alert">{downloadError}</p>
                : null}
              {models.length === 0
                ? <p className={styles['emptyRow']}>{t('engineFleetEmpty')}</p>
                : (
                  <ul className={styles['list']}>
                    {models.map((model) => {
                      const activeDownload = downloadByFile.get(model.filename)
                      const isDone = model.downloaded || activeDownload?.status === 'done'
                      const isInFlight = downloadingFiles.has(model.filename)
                        || (activeDownload !== undefined && isDownloadActive(activeDownload.status))
                      const sizeText = model.sizeBytes !== undefined && model.sizeBytes > 0
                        ? formatGigabytes(model.sizeBytes)
                        : model.diskGb !== undefined
                          ? `${model.diskGb.toFixed(2)} GB`
                          : undefined
                      const metaParts = [model.params, model.quant, sizeText].filter(
                        (part): part is string => part !== undefined && part.length > 0,
                      )
                      return (
                        <li key={model.filename} className={styles['listRow']}>
                          <div className={styles['listRowMain']}>
                            <div className={styles['listRowHead']}>
                              <span className={styles['listRowName']}>{model.name}</span>
                              {metaParts.length > 0
                                ? <span className={styles['listRowMeta']}>{metaParts.join(' · ')}</span>
                                : null}
                            </div>
                            {model.hardwareBadge !== undefined
                              ? <p className={styles['listRowSub']}>{model.hardwareBadge}</p>
                              : model.fitsLocal === false
                                ? <p className={styles['listRowSub']}>{t('engineFitsRemoteOnly')}</p>
                                : null}
                          </div>
                          <div className={styles['listRowRight']}>
                            {isDone
                              ? <span className={styles['statusSuccess']}>{t('engineDownloaded')}</span>
                              : isInFlight
                                ? (
                                  <span className={`${styles['statusWarn']} ${styles['mono']}`}>
                                    {activeDownload?.status === 'queued'
                                      ? t('engineDownloadQueued')
                                      : activeDownload !== undefined && activeDownload.progress > 0
                                        ? `${Math.round(activeDownload.progress * 100)}%`
                                        : t('engineDownloading')}
                                  </span>
                                )
                                : (
                                  <button
                                    type="button"
                                    className={styles['actionButton']}
                                    onClick={() => { void startDownload(model) }}
                                  >
                                    {t('engineDownload')}
                                  </button>
                                )}
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                )}
            </section>

            <section className={styles['block']} aria-labelledby="mazz-engine-jobs-heading">
              <div className={styles['blockHead']}>
                <h3 id="mazz-engine-jobs-heading" className={styles['blockTitle']}>{t('engineBlockJobs')}</h3>
                {jobs.length > 0
                  ? <span className={`${styles['blockMeta']} ${styles['mono']}`}>{String(jobs.length)}</span>
                  : null}
              </div>
              {jobError !== undefined
                ? <p className={styles['inlineError']} role="alert">{jobError}</p>
                : null}
              {jobs.length === 0
                ? <p className={styles['emptyRow']}>{t('engineJobsEmpty')}</p>
                : (
                  <ul className={styles['list']}>
                    {jobs.map((job) => {
                      const active = isJobActive(job.status)
                      const stopping = stoppingJobs.has(job.id)
                      return (
                        <li key={job.id} className={styles['listRow']}>
                          <div className={styles['listRowMain']}>
                            <div className={styles['listRowHead']}>
                              <span className={styles['statusInline']}>
                                <span className={jobDotClass(job.status)} aria-hidden="true" />
                                <span className={styles['listRowName']}>{job.title}</span>
                              </span>
                              <span className={styles['listRowMeta']}>
                                {job.id}
                                {job.target === undefined ? '' : ` · ${job.target}`}
                                {job.progress !== undefined && active ? ` · ${Math.round(job.progress * 100)}%` : ''}
                              </span>
                            </div>
                            {job.message !== undefined
                              ? <p className={styles['listRowSub']}>{job.message}</p>
                              : null}
                          </div>
                          <div className={styles['listRowRight']}>
                            <span className={`${styles['blockMeta']} ${styles['mono']}`}>
                              {jobStatusLabel(job.status)}
                            </span>
                            {active
                              ? (
                                <button
                                  type="button"
                                  className={styles['dangerButton']}
                                  disabled={stopping}
                                  onClick={() => { void stopJob(job) }}
                                >
                                  {stopping ? t('engineJobStopping') : t('engineJobStop')}
                                </button>
                              )
                              : null}
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                )}
            </section>
          </>
        )}
    </div>
  )
}
