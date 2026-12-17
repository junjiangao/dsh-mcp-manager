/** The official connector-row bridge: row fields in, the official form's draft out. */

import { describe, expect, it } from 'vitest'
import {
  NO_CONNECTORS, connectorDraft, connectorEditable, connectorFields, connectorRemovable, type ConnectorView,
} from '../src/client/connector.ts'
import { connectorFromDraft, createDraft, validateDraft } from '../src/client/draft.ts'
import type { ServerSummary } from '../src/client/summary.ts'
import { buildSummaries } from '../src/client/summary.ts'

function view(overrides: Partial<ConnectorView> = {}): ConnectorView {
  return {
    id: 'mcp-server-demo',
    name: 'demo',
    state: 'on',
    inherited: false,
    raw: { serverName: 'demo', transport: 'stdio', command: 'node', args: ['server.js'] },
    ...overrides,
  }
}

function connectorSummary(overrides: Partial<ConnectorView> = {}): ServerSummary {
  const rows = buildSummaries(undefined, [], {}, [view(overrides)], {}, true)
  return rows[0] as ServerSummary
}

describe('connector rows', () => {
  it('reads a stdio row into the fields the panel renders', () => {
    const fields = connectorFields({
      serverName: 'demo',
      transport: 'stdio',
      command: 'node',
      args: ['server.js', 7],
      cwd: '/w',
      env: { PLAIN: 'on', TOKEN: '${credential:MCP_DEMO_ENV_TOKEN}' },
      toolCallTimeoutMs: 60_000,
      toolLoading: 'on-demand',
    })
    expect(fields.transport).toBe('stdio')
    expect(fields.command).toBe('node')
    expect(fields.args).toEqual(['server.js', ''])
    expect(fields.cwd).toBe('/w')
    expect(fields.env).toEqual([
      { key: 'PLAIN', value: 'on', secret: false },
      { key: 'TOKEN', value: '', secret: true, ref: 'MCP_DEMO_ENV_TOKEN' },
    ])
    expect(fields.toolCallTimeoutMs).toBe(60_000)
    expect(fields.toolLoading).toBe('on-demand')
    expect(fields.oauth).toBe(false)
    expect(fields.bearer).toBe(false)
  })

  it('reads a remote row and notices the authorization it cannot rewrite', () => {
    const plain = connectorFields({ transport: 'streamable-http', url: 'https://x.test/mcp' })
    expect(plain.transport).toBe('streamable-http')
    expect(plain.url).toBe('https://x.test/mcp')

    const bearer = connectorFields({ headers: { Authorization: 'Bearer ${credential:MCP_DEMO_TOKEN}' } })
    expect(bearer.bearer).toBe(true)

    const oauth = connectorFields({ oauth: { credentialKey: 'mcp-client/demo' } })
    expect(oauth.oauth).toBe(true)
  })

  it('allows editing readable rows including OAuth/Bearer while keeping unreadable and bundle rows protected', () => {
    expect(connectorEditable(view())).toBe(true)
    expect(connectorEditable(view({ raw: undefined }))).toBe(false)
    expect(connectorEditable(view({ raw: { oauth: { credentialKey: 'mcp-client/demo' } } }))).toBe(true)
    expect(connectorEditable(view({ raw: { headers: { Authorization: 'Bearer ${credential:REF}' } } }))).toBe(true)
    expect(connectorRemovable(view())).toBe(true)
    expect(connectorRemovable(view({ inherited: true }))).toBe(false)
  })

  it('round-trips Bearer token and OAuth drafts through connectorFromDraft', () => {
    const bearerDraft = createDraft(connectorSummary({
      raw: {
        transport: 'streamable-http',
        url: 'https://api.test/mcp',
        headers: { Authorization: 'Bearer ${credential:MCP_DEMO_TOKEN}', 'X-Custom': '1' },
      },
    }))
    expect(bearerDraft.auth).toBe('token')
    expect(bearerDraft.tokenRef).toBe('MCP_DEMO_TOKEN')
    expect(bearerDraft.headers).toEqual([{ key: 'X-Custom', value: '1', secret: false, configured: false }])
    expect(connectorFromDraft(bearerDraft)).toMatchObject({
      auth: 'token',
      token: '',
      tokenRef: 'MCP_DEMO_TOKEN',
      headers: [{ key: 'X-Custom', value: '1', secret: false }],
    })

    const oauthDraft = createDraft(connectorSummary({
      raw: {
        transport: 'streamable-http',
        url: 'https://oauth.test/mcp',
        oauth: { credentialKey: 'mcp-client/demo', clientId: 'cid', scope: 'read' },
      },
    }))
    expect(oauthDraft.auth).toBe('oauth')
    expect(connectorFromDraft(oauthDraft)).toMatchObject({
      auth: 'oauth',
      clientId: 'cid',
      scope: 'read',
    })
  })

  it('builds the official draft without authorization and with transport-specific fields only', () => {
    const stdio = connectorDraft('demo', {
      transport: 'stdio', command: ' node ', args: [' server.js ', ''], cwd: ' /w ', url: 'https://ignored',
      env: [], headers: [{ key: 'IGNORED', value: '1', secret: false }],
    })
    expect(stdio.command).toBe('node')
    expect(stdio.args).toEqual(['server.js'])
    expect(stdio.cwd).toBe('/w')
    expect(stdio.headers).toEqual([])
    expect(stdio.auth).toBe('none')

    const http = connectorDraft('demo', {
      transport: 'streamable-http', command: 'ignored', args: ['ignored'], cwd: '/ignored', url: ' https://x.test ',
      env: [{ key: 'IGNORED', value: '1', secret: false }], headers: [{ key: 'X', value: '1', secret: false }],
    })
    expect(http.url).toBe('https://x.test')
    expect(http.command).toBe('')
    expect(http.args).toEqual([])
    expect(http.env).toEqual([])
    expect(http.headers).toEqual([{ key: 'X', value: '1', secret: false }])
  })

  it('renders a stored secret as configured, never as its reference', () => {
    const row = connectorSummary({ raw: { transport: 'stdio', command: 'node', env: { TOKEN: '${credential:MCP_DEMO_ENV_TOKEN}' } } })
    expect(row.kind).toBe('connector')
    expect(row.connector).toEqual({ id: 'mcp-server-demo', inherited: false, editable: true })
    expect(row.env).toEqual([{ key: 'TOKEN', state: { set: true, sensitive: true, template: false, credential: true }, ref: 'MCP_DEMO_ENV_TOKEN' }])
  })

  it('offers the empty list while no connector service answers', () => {
    expect(NO_CONNECTORS).toEqual({ available: false })
  })
})

describe('the editor draft for a connector row', () => {
  it('opens on the connector target and keeps the reference of a stored secret', () => {
    const draft = createDraft(connectorSummary({ raw: { transport: 'stdio', command: 'node', env: { TOKEN: '${credential:MCP_DEMO_ENV_TOKEN}' } } }))
    expect(draft.target).toBe('connector')
    expect(draft.env).toEqual([{ key: 'TOKEN', value: '', secret: true, configured: true, ref: 'MCP_DEMO_ENV_TOKEN' }])
  })

  it('round-trips a row through the official draft without losing its reference', () => {
    const draft = createDraft(connectorSummary({ raw: { transport: 'stdio', command: 'node', env: { TOKEN: '${credential:MCP_DEMO_ENV_TOKEN}' } } }))
    expect(connectorFromDraft(draft)).toEqual({
      name: 'demo', transport: 'stdio', url: '', headers: [], command: 'node', args: [], cwd: '',
      env: [{ key: 'TOKEN', value: '', secret: true, ref: 'MCP_DEMO_ENV_TOKEN' }],
      auth: 'none', token: '', clientId: '', scope: '',
    })
  })

  it('refuses a secret row that neither holds a value nor keeps a reference', () => {
    const draft = { ...createDraft(undefined, 'connector'), name: 'demo', command: 'node' }
    const missing = { ...draft, env: [{ key: 'TOKEN', value: '', secret: true, configured: false }] }
    expect(validateDraft(missing)).toContain('credential')
    expect(validateDraft({ ...missing, env: [{ key: 'TOKEN', value: 'secret', secret: true, configured: false }] })).not.toContain('credential')
    expect(validateDraft({ ...missing, target: 'profile' })).not.toContain('credential')
  })

  it('ignores the OAuth fields the panel never writes on a connector target', () => {
    const draft = { ...createDraft(undefined, 'connector'), name: 'demo', url: 'https://x.test/mcp', transport: 'streamable-http' as const, oauthEnabled: true, oauthCredentialKey: 'not a key' }
    expect(validateDraft(draft)).not.toContain('oauthKey')
  })
})
