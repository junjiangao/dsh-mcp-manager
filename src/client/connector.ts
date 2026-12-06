/**
 * The official custom-server rows, as `插件 → 连接器` keeps them.
 *
 * The official Connectors tab lists the profile-patch rows whose plugin is
 * `@deepseek-ai/dsh-mcp-manager/server` and changes them through the
 * `connectors` Remote. This module reads that same stream and speaks that same
 * draft, so the panel and the official page show one set of servers instead of
 * two: a server added here appears there, and a server added there appears
 * here.
 */

/** Whether a row runs: on, off, or on but not started. */
export type ConnectorState = 'on' | 'off' | 'failed'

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

/** The official form's draft for one server row, as `saveServer` takes it. */
export interface ConnectorDraft {
  readonly name: string
  readonly transport: 'stdio' | 'streamable-http'
  readonly url: string
  readonly headers: readonly ConnectorRow[]
  readonly command: string
  readonly args: readonly string[]
  readonly env: readonly ConnectorRow[]
  readonly cwd: string
  /**
   * The panel never writes authorization: a token or an OAuth grant belongs to
   * the official page, which stores the secret and the grant it names.
   */
  readonly auth: 'none'
  readonly token: ''
  readonly clientId: ''
  readonly scope: ''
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
  /** The row carries an OAuth policy the panel cannot rewrite without losing it. */
  readonly oauth: boolean
  /** A header holds a bearer credential the panel cannot rewrite without losing it. */
  readonly bearer: boolean
}

/** A stored credential reference, alone in the field's value. */
const CREDENTIAL_VALUE = /^\$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u
/** The `Authorization: Bearer ${credential:REF}` header the official form calls a token. */
const BEARER_VALUE = /^Bearer \$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u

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
 * Read the fields of a row config.
 * @param raw - the config, or `undefined` when the official form cannot edit the row.
 * @returns the fields the panel renders; an unreadable config reads as an empty stdio server.
 */
export function connectorFields(raw: Readonly<Record<string, unknown>> | undefined): ConnectorFields {
  const config = raw ?? {}
  const headers = record(config.headers)
  const authorization = Object.keys(headers).find(key => key.toLowerCase() === 'authorization')
  const bearer = authorization !== undefined && BEARER_VALUE.exec(text(headers[authorization])) !== null
  const reconnect = record(config.reconnect)
  const toolCallTimeoutMs = integer(config.toolCallTimeoutMs)
  const startupTimeoutMs = integer(config.startupTimeoutMs)
  const closeTimeoutMs = integer(config.closeTimeoutMs)
  return {
    transport: config.transport === 'stdio' ? 'stdio' : 'streamable-http',
    command: text(config.command),
    args: Array.isArray(config.args) ? config.args.map(text) : [],
    cwd: text(config.cwd),
    url: text(config.url),
    env: rowList(record(config.env)),
    headers: rowList(headers),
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
    oauth: config.oauth !== undefined,
    bearer,
  }
}

/**
 * Tell whether the panel may rewrite a row.
 *
 * The official `saveServer` rebuilds the fields its form edits and keeps the
 * rest, so a row holding an OAuth policy or a bearer credential would lose it
 * when the panel saves a draft that names neither. Such a row stays visible and
 * switchable here, and its edit action points at the official page instead.
 * @param view - the row.
 * @returns whether the panel can edit and recreate the row.
 */
export function connectorEditable(view: ConnectorView): boolean {
  if (view.raw === undefined) return false
  const fields = connectorFields(view.raw)
  return !fields.oauth && !fields.bearer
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
 * Build the draft that creates or rewrites one row.
 * @param name - the server name.
 * @param fields - the transport, command or URL, and the rows to write.
 * @returns the draft `saveServer` takes; authorization is always `none`.
 */
export function connectorDraft(name: string, fields: {
  readonly transport: 'stdio' | 'streamable-http'
  readonly command: string
  readonly args: readonly string[]
  readonly cwd: string
  readonly url: string
  readonly env: readonly ConnectorRow[]
  readonly headers: readonly ConnectorRow[]
}): ConnectorDraft {
  return {
    name,
    transport: fields.transport,
    url: fields.transport === 'stdio' ? '' : fields.url.trim(),
    headers: fields.transport === 'stdio' ? [] : [...fields.headers],
    command: fields.transport === 'stdio' ? fields.command.trim() : '',
    args: fields.transport === 'stdio' ? fields.args.map(arg => arg.trim()).filter(arg => arg !== '') : [],
    env: fields.transport === 'stdio' ? [...fields.env] : [],
    cwd: fields.transport === 'stdio' ? fields.cwd.trim() : '',
    auth: 'none',
    token: '',
    clientId: '',
    scope: '',
  }
}
