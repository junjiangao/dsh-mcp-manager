/**
 * The official custom-server rows and external-tool import contract, as
 * `插件 → 连接器` (`@deepseek-ai/dsh-client-ui-connectors`) keeps them.
 *
 * The official Connectors tab lists the profile-patch rows whose plugin is
 * `@deepseek-ai/dsh-mcp-manager/server` and changes them through the
 * `connectors` Remote. This module reads that same stream, speaks that same
 * draft (including Bearer token, OAuth, and secret credential references), and
 * invokes the same `scanImports` / `importServers` Remote methods.
 */

/** Whether a row runs: on, off, or on but not started. */
export type ConnectorState = 'on' | 'off' | 'failed'

/** How a remote server authenticates, aligned with official connectors. */
export type AuthKind = 'none' | 'token' | 'oauth'

/** One row of the official `connectors.watchServers` stream. */
export interface ConnectorView {
  readonly id: string
  readonly name: string
  readonly state: ConnectorState
  readonly error?: string | undefined
  /** The row config; absent when the official form cannot edit it. */
  readonly raw?: Readonly<Record<string, unknown>> | undefined
  /** Whether a bundle, rather than the profile patch, adds the row. */
  readonly inherited: boolean
}

/** The stream's payload; a profile without the Connectors tab reports `available: false`. */
export interface ConnectorList {
  readonly available: boolean
  readonly revision?: string | undefined
  readonly servers?: readonly ConnectorView[] | undefined
}

/** The empty list a page renders until the stream delivers one. */
export const NO_CONNECTORS: ConnectorList = { available: false }

/** One header or environment row of the official form. */
export interface ConnectorRow {
  readonly key: string
  readonly value: string
  /** The row stores its value under a credential reference. */
  readonly secret: boolean
  /** The reference a secret row keeps, when it has one. */
  readonly ref?: string | undefined
}

/** The official form's draft for one server row, as `connectors.saveServer` takes it. */
export interface ConnectorDraft {
  readonly name: string
  readonly transport: 'stdio' | 'streamable-http'
  readonly url: string
  readonly headers: readonly ConnectorRow[]
  readonly command: string
  readonly args: readonly string[]
  readonly env: readonly ConnectorRow[]
  readonly cwd: string
  readonly auth: AuthKind
  readonly token: string
  readonly tokenRef?: string | undefined
  readonly clientId: string
  readonly scope: string
}

/** The values of a row config the panel renders and edits. */
export interface ConnectorFields {
  readonly transport: 'stdio' | 'streamable-http'
  readonly command: string
  readonly args: readonly string[]
  readonly cwd: string
  readonly url: string
  readonly env: readonly ConnectorRow[]
  readonly headers: readonly ConnectorRow[]
  readonly auth: AuthKind
  readonly tokenRef?: string | undefined
  readonly clientId: string
  readonly scope: string
  readonly credentialKey?: string | undefined
  readonly toolCallTimeoutMs?: number
  readonly startupTimeoutMs?: number
  readonly closeTimeoutMs?: number
  readonly reconnect?: {
    readonly enabled?: boolean
    readonly initialDelayMs?: number
    readonly maxDelayMs?: number
    readonly maxAttempts?: number
  }
  readonly toolLoading?: 'eager' | 'on-demand'
  /** Whether the row carries an OAuth policy. */
  readonly oauth: boolean
  /** Whether the row carries a Bearer credential header. */
  readonly bearer: boolean
}

/** A tool whose MCP server configuration the official import reads. */
export type ImportSourceKind = 'codex' | 'claude-code' | 'kimi-code' | 'zcode'

/** Validation problem codes aligned with official connectors. */
export type ConnectorDraftProblem =
  | 'name-invalid'
  | 'name-taken'
  | 'url-invalid'
  | 'command-missing'
  | 'token-missing'
  | 'row-key-missing'
  | 'row-key-duplicate'
  | 'row-key-reserved'
  | 'row-secret-missing'
  | 'authorization-header'
  | 'name-oauth'

/** Why a found server cannot be imported. */
export type ImportBlock =
  | { readonly kind: 'app-entry' | 'template' | 'directory' }
  | { readonly kind: 'transport' | 'environment' | 'entry' | 'name-taken'; readonly detail: string }
  | { readonly kind: 'draft'; readonly problems: readonly ConnectorDraftProblem[] }

/** One server a source file holds, as the preview lists it; its URL stays on the Host. */
export interface ImportItem {
  readonly id: string
  readonly digest: string
  readonly name: string
  readonly project?: string | undefined
  readonly command?: string | undefined
  readonly disabled: boolean
  readonly blocked?: ImportBlock | undefined
}

/** One scanned source file. */
export type ImportSource = { readonly kind: ImportSourceKind; readonly path: string } & (
  | { readonly state: 'missing' }
  | { readonly state: 'unreadable'; readonly reason: 'access' | 'syntax' }
  | { readonly state: 'read'; readonly servers: readonly ImportItem[]; readonly held: number }
)

/** One previewed item to import, with the digest its preview gave it. */
export interface ImportPick {
  readonly id: string
  readonly digest: string
}

/** What became of one picked item. */
export type ImportOutcome =
  | { readonly status: 'imported' | 'skipped' }
  | { readonly status: 'failed'; readonly message: string }

export type ImportResult = ImportOutcome & { readonly id: string }

/** A stored credential reference, alone in the field's value. */
const CREDENTIAL_VALUE = /^\$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u
/** The `Authorization: Bearer ${credential:REF}` header the official form calls a token. */
const BEARER_VALUE = /^Bearer \$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u

/** Name the credential reference of one server field; matches official connectors. */
export function credentialRef(server: string, field: string): string {
  return `MCP_${server}_${field}`.toUpperCase().replace(/[^A-Z0-9_]/g, '_')
}

function text(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function record(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

function integer(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : undefined
}

function rowList(values: Readonly<Record<string, unknown>>): ConnectorRow[] {
  return Object.entries(values).map(([key, raw]) => {
    const value = text(raw)
    const secret = CREDENTIAL_VALUE.exec(value)
    return secret === null ? { key, value, secret: false } : { key, value: '', secret: true, ref: secret[1] }
  })
}

/**
 * Read the fields of a row config, aligned with official `draftFromEntry`.
 * An `Authorization: Bearer ${credential:REF}` header becomes `auth: 'token'`
 * with `tokenRef`, and is stripped from `headers`.
 */
export function connectorFields(raw: Readonly<Record<string, unknown>> | undefined): ConnectorFields {
  const config = raw ?? {}
  const headers = record(config.headers)
  const authorization = Object.keys(headers).find(key => key.toLowerCase() === 'authorization')
  const bearerMatch = authorization === undefined ? null : BEARER_VALUE.exec(text(headers[authorization]))
  const bearer = bearerMatch !== null
  const otherHeaders = bearer
    ? Object.fromEntries(Object.entries(headers).filter(([key]) => key !== authorization))
    : headers
  const oauthRecord = record(config.oauth)
  const hasOAuth = config.oauth !== undefined
  const auth: AuthKind = bearer ? 'token' : hasOAuth ? 'oauth' : 'none'
  const reconnect = record(config.reconnect)
  const toolCallTimeoutMs = integer(config.toolCallTimeoutMs)
  const startupTimeoutMs = integer(config.startupTimeoutMs)
  const closeTimeoutMs = integer(config.closeTimeoutMs)
  const credentialKey = typeof oauthRecord.credentialKey === 'string' ? oauthRecord.credentialKey : undefined
  return {
    transport: config.transport === 'stdio' ? 'stdio' : 'streamable-http',
    command: text(config.command),
    args: Array.isArray(config.args) ? config.args.map(text) : [],
    cwd: text(config.cwd),
    url: text(config.url),
    env: rowList(record(config.env)),
    headers: rowList(otherHeaders),
    auth,
    ...bearerMatch?.[1] === undefined ? {} : { tokenRef: bearerMatch[1] },
    clientId: text(oauthRecord.clientId),
    scope: text(oauthRecord.scope),
    ...credentialKey === undefined ? {} : { credentialKey },
    ...toolCallTimeoutMs === undefined ? {} : { toolCallTimeoutMs },
    ...startupTimeoutMs === undefined ? {} : { startupTimeoutMs },
    ...closeTimeoutMs === undefined ? {} : { closeTimeoutMs },
    reconnect: {
      enabled: reconnect.enabled === undefined ? undefined : reconnect.enabled === true,
      initialDelayMs: integer(reconnect.initialDelayMs),
      maxDelayMs: integer(reconnect.maxDelayMs),
      maxAttempts: integer(reconnect.maxAttempts),
    },
    ...config.toolLoading === 'on-demand' ? { toolLoading: 'on-demand' as const } : {},
    oauth: hasOAuth,
    bearer,
  }
}

/**
 * Tell whether the panel may rewrite a row.
 * Any row whose config is readable by the official form (including Bearer token
 * and OAuth rows) can now be edited directly through the panel.
 */
export function connectorEditable(view: ConnectorView): boolean {
  return view.raw !== undefined
}

/**
 * Tell whether the panel can remove a row.
 * @param view - the row.
 * @returns false for a row a bundle adds, which the official page also refuses.
 */
export function connectorRemovable(view: ConnectorView): boolean {
  return !view.inherited
}

/**
 * Build the draft that creates or rewrites one row through `connectors.saveServer`.
 */
export function connectorDraft(name: string, fields: {
  readonly transport: 'stdio' | 'streamable-http'
  readonly command: string
  readonly args: readonly string[]
  readonly cwd: string
  readonly url: string
  readonly env: readonly ConnectorRow[]
  readonly headers: readonly ConnectorRow[]
  readonly auth?: AuthKind
  readonly token?: string
  readonly tokenRef?: string
  readonly clientId?: string
  readonly scope?: string
}): ConnectorDraft {
  const auth: AuthKind = fields.transport === 'stdio' ? 'none' : (fields.auth ?? 'none')
  return {
    name,
    transport: fields.transport,
    url: fields.transport === 'stdio' ? '' : fields.url.trim(),
    headers: fields.transport === 'stdio' ? [] : [...fields.headers],
    command: fields.transport === 'stdio' ? fields.command.trim() : '',
    args: fields.transport === 'stdio' ? fields.args.map(arg => arg.trim()).filter(arg => arg !== '') : [],
    env: fields.transport === 'stdio' ? [...fields.env] : [],
    cwd: fields.transport === 'stdio' ? fields.cwd.trim() : '',
    auth,
    token: auth === 'token' ? (fields.token ?? '') : '',
    ...auth === 'token' && fields.tokenRef !== undefined ? { tokenRef: fields.tokenRef } : {},
    clientId: auth === 'oauth' ? (fields.clientId ?? '').trim() : '',
    scope: auth === 'oauth' ? (fields.scope ?? '').trim() : '',
  }
}
