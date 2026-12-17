/** The editor's form model: strings in, a validated connector draft, patch, or entry out. */

import {
  CREDENTIAL_KEY_PATTERN, DEFAULT_CLOSE_TIMEOUT_MS, DEFAULT_OAUTH_AUTHORIZATION_TIMEOUT_MS, DEFAULT_OAUTH_REQUEST_TIMEOUT_MS,
  DEFAULT_RECONNECT, DEFAULT_STARTUP_TIMEOUT_MS, DEFAULT_TOOL_CALL_TIMEOUT_MS, MAX_TIMER_DELAY_MS, isCredentialTemplate,
} from '../server-config.ts'
import type { McpScope, OAuthPolicy, ReconnectPolicy, SecretInput, ServerPatch, ServerTransport, ToolLoading } from '../types.ts'
import { credentialRef, type AuthKind, type ConnectorDraft, type ConnectorRow } from './connector.ts'
import type { EntryServer, MapRow, ServerSummary } from './summary.ts'

export type DraftTarget = 'connector' | 'entry' | McpScope

export interface DraftRow {
  key: string
  value: string
  /** Store the value as sensitive (file and connector targets). */
  secret: boolean
  /** A value exists on disk or in credentials and the browser only sees its masked projection. */
  configured: boolean
  /** The credential reference an official connector row keeps for this value. */
  ref?: string
}

export interface ServerDraft {
  target: DraftTarget
  name: string
  enabled: boolean
  transport: ServerTransport
  command: string
  args: string[]
  cwd: string
  url: string
  env: DraftRow[]
  headers: DraftRow[]
  /** Remote authentication mode, aligned with official connectors (`none` / `token` / `oauth`). */
  auth: AuthKind
  /** Newly entered Bearer token value (blank keeps stored `tokenRef`). */
  token: string
  /** Existing Bearer credential reference on a connector row. */
  tokenRef?: string
  toolCallTimeoutMs: string
  startupTimeoutMs: string
  closeTimeoutMs: string
  reconnectEnabled: boolean
  reconnectInitial: string
  reconnectMax: string
  reconnectAttempts: string
  toolLoading: ToolLoading
  /** Legacy alias kept in sync with `auth === 'oauth'`. */
  oauthEnabled: boolean
  oauthCredentialKey: string
  oauthClientId: string
  oauthScope: string
  oauthRequestTimeout: string
  oauthAuthorizationTimeout: string
}

export type DraftIssue =
  | 'name'
  | 'nameTaken'
  | 'nameOAuth'
  | 'command'
  | 'url'
  | 'token'
  | 'timeout'
  | 'envKey'
  | 'rowDuplicate'
  | 'rowReserved'
  | 'authorizationHeader'
  | 'credential'
  | 'oauthKey'
  | 'reconnect'

const SERVER_ID_RE = /^[-A-Za-z0-9_]{1,32}$/u
const OAUTH_NAME_RE = /^[a-z][a-z0-9-]*$/u
const EXPRESSION_KEY = '__jsExpr'

/**
 * Build an editing draft.
 * @param row - the server to edit, or `undefined` for a new one.
 * @param defaultTarget - where a new server is written when the official form is unavailable.
 * @returns the draft.
 */
export function createDraft(row: ServerSummary | undefined, defaultTarget: DraftTarget = 'connector'): ServerDraft {
  if (row === undefined) {
    return {
      target: defaultTarget,
      name: '',
      enabled: true,
      transport: 'stdio',
      command: '',
      args: [],
      cwd: '',
      url: '',
      env: [],
      headers: [],
      auth: 'none',
      token: '',
      toolCallTimeoutMs: String(DEFAULT_TOOL_CALL_TIMEOUT_MS),
      startupTimeoutMs: String(DEFAULT_STARTUP_TIMEOUT_MS),
      closeTimeoutMs: String(DEFAULT_CLOSE_TIMEOUT_MS),
      reconnectEnabled: DEFAULT_RECONNECT.enabled,
      reconnectInitial: String(DEFAULT_RECONNECT.initialDelayMs),
      reconnectMax: String(DEFAULT_RECONNECT.maxDelayMs),
      reconnectAttempts: String(DEFAULT_RECONNECT.maxAttempts),
      toolLoading: 'eager',
      oauthEnabled: false,
      oauthCredentialKey: '',
      oauthClientId: '',
      oauthScope: '',
      oauthRequestTimeout: String(DEFAULT_OAUTH_REQUEST_TIMEOUT_MS),
      oauthAuthorizationTimeout: String(DEFAULT_OAUTH_AUTHORIZATION_TIMEOUT_MS),
    }
  }
  const auth: AuthKind = row.auth ?? (row.oauth !== undefined ? 'oauth' : 'none')
  return {
    target: row.kind === 'connector' ? 'connector' : row.kind === 'entry' ? 'entry' : row.scope ?? 'profile',
    name: row.name,
    enabled: row.enabled,
    transport: row.transport,
    command: row.command,
    args: [...row.args],
    cwd: row.cwd,
    url: row.url,
    env: draftRows(row.env),
    headers: draftRows(row.headers),
    auth,
    token: '',
    ...row.tokenRef === undefined ? {} : { tokenRef: row.tokenRef },
    toolCallTimeoutMs: String(row.toolCallTimeoutMs),
    startupTimeoutMs: String(row.startupTimeoutMs),
    closeTimeoutMs: String(row.closeTimeoutMs),
    reconnectEnabled: row.reconnect.enabled,
    reconnectInitial: String(row.reconnect.initialDelayMs),
    reconnectMax: String(row.reconnect.maxDelayMs),
    reconnectAttempts: String(row.reconnect.maxAttempts),
    toolLoading: row.toolLoading,
    oauthEnabled: auth === 'oauth',
    oauthCredentialKey: row.oauth?.credentialKey ?? '',
    oauthClientId: row.oauth?.clientId ?? '',
    oauthScope: row.oauth?.scope ?? '',
    oauthRequestTimeout: String(row.oauth?.requestTimeoutMs ?? DEFAULT_OAUTH_REQUEST_TIMEOUT_MS),
    oauthAuthorizationTimeout: String(row.oauth?.authorizationTimeoutMs ?? DEFAULT_OAUTH_AUTHORIZATION_TIMEOUT_MS),
  }
}

function draftRows(rows: readonly MapRow[]): DraftRow[] {
  return rows.map(row => ({
    key: row.key,
    value: row.state === undefined ? row.value ?? '' : '',
    secret: row.state?.sensitive ?? false,
    configured: row.state?.set ?? false,
    ...row.ref === undefined ? {} : { ref: row.ref },
  }))
}

/** Resolve effective auth mode (honoring legacy `oauthEnabled` mutations in tests). */
export function effectiveAuth(draft: ServerDraft): AuthKind {
  if (draft.auth === 'token') return 'token'
  if (draft.auth === 'oauth' || draft.oauthEnabled) return 'oauth'
  return 'none'
}

/** Field-level issues in display order; empty means the draft is writable. */
export function validateDraft(draft: ServerDraft, taken: readonly string[] = []): DraftIssue[] {
  const issues: DraftIssue[] = []
  const auth = effectiveAuth(draft)

  if (!SERVER_ID_RE.test(draft.name)) issues.push('name')
  else if (draft.target === 'connector' && taken.some(other => credentialRef(other, '') === credentialRef(draft.name, ''))) {
    issues.push('nameTaken')
  }
  if (draft.transport === 'stdio' && draft.command.trim() === '') issues.push('command')
  if (draft.transport === 'streamable-http' && !/^https?:\/\/[^\s]+$/u.test(draft.url.trim())) issues.push('url')
  if (draft.transport === 'streamable-http' && auth === 'token' && draft.token === '' && draft.tokenRef === undefined) {
    issues.push('token')
  }
  if (draft.transport === 'streamable-http' && auth !== 'none'
    && draft.headers.some(row => row.key.trim().toLowerCase() === 'authorization')) {
    issues.push('authorizationHeader')
  }

  for (const value of [draft.toolCallTimeoutMs, draft.startupTimeoutMs, draft.closeTimeoutMs]) {
    if (!validTimeout(value)) issues.push('timeout')
  }
  if (draft.reconnectEnabled) {
    for (const value of [draft.reconnectInitial, draft.reconnectMax, draft.reconnectAttempts]) {
      if (!validTimeout(value)) issues.push('timeout')
    }
    const initial = Number(draft.reconnectInitial)
    const max = Number(draft.reconnectMax)
    if (Number.isFinite(initial) && Number.isFinite(max) && initial > max) issues.push('reconnect')
  }

  const keyed = draft.transport === 'stdio' ? draft.env : draft.headers
  for (const row of [...draft.env, ...draft.headers]) {
    if (row.key.trim() === '') issues.push('envKey')
    if (draft.target === 'connector' && row.key.trim() === EXPRESSION_KEY) issues.push('rowReserved')
    if (row.value !== '' && row.value.trim() !== row.value && isCredentialTemplate(row.value)) issues.push('credential')
    if (draft.target === 'connector' && row.secret && row.value === '' && row.ref === undefined) issues.push('credential')
  }
  if (draft.target === 'connector') {
    const prefix = draft.transport === 'stdio' ? 'ENV' : 'HEADER'
    const refs = keyed.filter(row => row.secret).map(row => row.ref ?? credentialRef(draft.name, `${prefix}_${row.key.trim()}`))
    if (draft.transport !== 'stdio' && auth === 'token') refs.push(draft.tokenRef ?? credentialRef(draft.name, 'TOKEN'))
    if (new Set(keyed.map(row => credentialRef('', row.key.trim()))).size !== keyed.length || new Set(refs).size !== refs.length) {
      issues.push('rowDuplicate')
    }
  }

  if (auth === 'oauth' && draft.transport === 'streamable-http') {
    if (draft.target === 'connector') {
      if (draft.oauthCredentialKey.trim() === '' && SERVER_ID_RE.test(draft.name) && !OAUTH_NAME_RE.test(draft.name)) {
        issues.push('nameOAuth')
      }
    } else {
      if (!CREDENTIAL_KEY_PATTERN.test(draft.oauthCredentialKey)) issues.push('oauthKey')
      if (!validTimeout(draft.oauthRequestTimeout) || !validTimeout(draft.oauthAuthorizationTimeout)) issues.push('timeout')
    }
  }
  return [...new Set(issues)]
}

function validTimeout(value: string): boolean {
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) && parsed >= 1 && parsed <= MAX_TIMER_DELAY_MS
}

/** Whether the target writes an official connector row through the `connectors` Remote. */
export function isConnectorTarget(target: DraftTarget): target is 'connector' {
  return target === 'connector'
}

/** Whether the target writes to the official manager's entry form. */
export function isEntryTarget(target: DraftTarget): target is 'entry' {
  return target === 'entry'
}

/** The scope a file target writes to; the official targets both name the profile. */
export function scopeOf(target: DraftTarget): McpScope {
  return target === 'connector' || target === 'entry' ? 'profile' : target
}

/**
 * Build the official form's draft for a connector target, including Bearer
 * token, OAuth, and secret credential references.
 */
export function connectorFromDraft(draft: ServerDraft): ConnectorDraft {
  const auth = draft.transport === 'stdio' ? 'none' : effectiveAuth(draft)
  const rows = (list: readonly DraftRow[]): ConnectorRow[] => list
    .filter(row => row.key.trim() !== '')
    .map((row) => {
      const key = row.key.trim()
      if (!row.secret) return { key, value: row.value, secret: false }
      return row.ref === undefined
        ? { key, value: row.value, secret: true }
        : { key, value: row.value, secret: true, ref: row.ref }
    })
  return {
    name: draft.name.trim(),
    transport: draft.transport,
    url: draft.transport === 'stdio' ? '' : draft.url.trim(),
    headers: draft.transport === 'stdio' ? [] : rows(draft.headers),
    command: draft.transport === 'stdio' ? draft.command.trim() : '',
    args: draft.transport === 'stdio' ? draft.args.map(arg => arg.trim()).filter(arg => arg !== '') : [],
    env: draft.transport === 'stdio' ? rows(draft.env) : [],
    cwd: draft.transport === 'stdio' ? draft.cwd.trim() : '',
    auth,
    token: auth === 'token' ? draft.token : '',
    ...auth === 'token' && draft.tokenRef !== undefined ? { tokenRef: draft.tokenRef } : {},
    clientId: auth === 'oauth' ? draft.oauthClientId.trim() : '',
    scope: auth === 'oauth' ? draft.oauthScope.trim() : '',
  }
}

/**
 * Build the RPC patch for a file target.
 * @param draft - a draft that passed {@link validateDraft}.
 * @returns the patch, with masked secrets marked keep and untouched rows omitted.
 */
export function patchFromDraft(draft: ServerDraft): ServerPatch {
  const auth = effectiveAuth(draft)
  const patch: { -readonly [K in keyof ServerPatch]: ServerPatch[K] } = {
    id: draft.name,
    transport: draft.transport,
    enabled: draft.enabled,
    args: [...draft.args],
    toolCallTimeoutMs: Number(draft.toolCallTimeoutMs),
    startupTimeoutMs: Number(draft.startupTimeoutMs),
    closeTimeoutMs: Number(draft.closeTimeoutMs),
    reconnect: reconnectOf(draft),
    toolLoading: draft.toolLoading,
  }
  if (draft.transport === 'stdio') {
    patch.command = draft.command
    patch.cwd = draft.cwd
    patch.env = secretMap(draft.env)
    patch.envSensitive = draft.env.filter(row => row.secret && row.key.trim() !== '').map(row => row.key)
  } else {
    patch.url = draft.url
    const headers = secretMap(draft.headers)
    const sensitive = draft.headers.filter(row => row.secret && row.key.trim() !== '').map(row => row.key)
    if (auth === 'token' && draft.token.trim() !== '') {
      headers.Authorization = `Bearer ${draft.token.trim()}`
      if (!sensitive.includes('Authorization')) sensitive.push('Authorization')
    }
    patch.headers = headers
    patch.headerSensitive = sensitive
    patch.oauth = oauthOf(draft)
  }
  return patch
}

/**
 * Build a complete official manager entry for an entry target.
 * @param draft - a draft that passed {@link validateDraft}.
 * @returns the entry; transport-specific fields of the other transport are absent.
 */
export function entryFromDraft(draft: ServerDraft): EntryServer {
  const auth = effectiveAuth(draft)
  const entry: EntryServer = {
    transport: draft.transport,
    enabled: draft.enabled,
    toolCallTimeoutMs: Number(draft.toolCallTimeoutMs),
    startupTimeoutMs: Number(draft.startupTimeoutMs),
    closeTimeoutMs: Number(draft.closeTimeoutMs),
    reconnect: reconnectOf(draft),
    toolLoading: draft.toolLoading,
  }
  if (draft.transport === 'stdio') {
    entry.command = draft.command
    entry.args = [...draft.args]
    if (draft.cwd.trim() !== '') entry.cwd = draft.cwd
    const env = plainMap(draft.env)
    if (Object.keys(env).length > 0) entry.env = env
  } else {
    entry.url = draft.url
    const headers = plainMap(draft.headers)
    if (auth === 'token' && draft.token.trim() !== '') {
      headers.Authorization = `Bearer ${draft.token.trim()}`
    }
    if (Object.keys(headers).length > 0) entry.headers = headers
    const oauth = oauthOf(draft)
    if (oauth !== null && oauth !== undefined) entry.oauth = oauth
  }
  return entry
}

function reconnectOf(draft: ServerDraft): ReconnectPolicy {
  return {
    enabled: draft.reconnectEnabled,
    initialDelayMs: Number(draft.reconnectInitial),
    maxDelayMs: Number(draft.reconnectMax),
    maxAttempts: Number(draft.reconnectAttempts),
  }
}

function oauthOf(draft: ServerDraft): OAuthPolicy | null {
  if (effectiveAuth(draft) !== 'oauth' || draft.transport !== 'streamable-http') return null
  const policy: OAuthPolicy = {
    credentialKey: draft.oauthCredentialKey,
    requestTimeoutMs: Number(draft.oauthRequestTimeout),
    authorizationTimeoutMs: Number(draft.oauthAuthorizationTimeout),
  }
  if (draft.oauthClientId.trim() !== '') policy.clientId = draft.oauthClientId
  if (draft.oauthScope.trim() !== '') policy.scope = draft.oauthScope
  return policy
}

function secretMap(rows: readonly DraftRow[]): Record<string, SecretInput> {
  const map: Record<string, SecretInput> = {}
  for (const row of rows) {
    const key = row.key.trim()
    if (key === '') continue
    if (row.configured && row.value === '') {
      map[key] = {}
      continue
    }
    map[key] = row.value
  }
  return map
}

function plainMap(rows: readonly DraftRow[]): Record<string, string> {
  const map: Record<string, string> = {}
  for (const row of rows) {
    const key = row.key.trim()
    if (key !== '') map[key] = row.value
  }
  return map
}

/** Seed a row from an existing map row, keeping its stored markers. */
export function rowFromMap(row: MapRow): DraftRow {
  return {
    key: row.key,
    value: row.state === undefined ? row.value ?? '' : '',
    secret: row.state?.sensitive ?? false,
    configured: row.state?.set ?? false,
    ...row.ref === undefined ? {} : { ref: row.ref },
  }
}

/** The locale key explaining one issue. */
export function issueKey(issue: DraftIssue): string {
  switch (issue) {
    case 'name': return 'editor.invalid.name'
    case 'nameTaken': return 'editor.invalid.nameTaken'
    case 'nameOAuth': return 'editor.invalid.nameOAuth'
    case 'command': return 'editor.invalid.command'
    case 'url': return 'editor.invalid.url'
    case 'token': return 'editor.invalid.token'
    case 'timeout': return 'editor.invalid.timeout'
    case 'envKey': return 'editor.invalid.envKey'
    case 'rowDuplicate': return 'editor.invalid.rowDuplicate'
    case 'rowReserved': return 'editor.invalid.rowReserved'
    case 'authorizationHeader': return 'editor.invalid.authorizationHeader'
    case 'credential': return 'editor.invalid.credential'
    case 'oauthKey': return 'editor.invalid.credential'
    case 'reconnect': return 'editor.invalid.timeout'
  }
}
