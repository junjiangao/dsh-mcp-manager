// @vitest-environment jsdom

import * as React from 'react'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Context } from '@deepseek-ai/cordis'
import type { Snapshot } from '../src/types.ts'
import type { ConnectorList, ImportSource } from '../src/client/connector.ts'
import { McpSection, type McpSectionProps } from '../src/client/McpSection.tsx'
import { ServerEditor } from '../src/client/ServerEditor.tsx'
import { ImportServersDialog } from '../src/client/ImportServersDialog.tsx'
import { createDraft } from '../src/client/draft.ts'
import { createManagerStore, type ManagerStore } from '../src/client/manager-store.ts'
import type { ManagerClientApi } from '../src/client/api.ts'
import type { McpLocaleKey } from '../src/client/locales.ts'

const t = ((key: string, params?: Record<string, unknown>) => params === undefined ? key : `${key}:${Object.values(params).join(',')}`) as McpSectionProps['t']

let store: ManagerStore | undefined
afterEach(() => {
  cleanup()
  store?.dispose()
  store = undefined
  vi.restoreAllMocks()
})

function singleYieldStream<T>(value: T) {
  let sent = false
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => {
        if (!sent) {
          sent = true
          return Promise.resolve({ done: false as const, value: { value, accept: () => {} } })
        }
        return new Promise<IteratorResult<{ value: T; accept(): void }>>(() => {})
      },
      return: () => Promise.resolve({ done: true as const, value: undefined as never }),
    }),
    dispose: () => {},
  }
}

describe('official connector UI alignment', () => {
  it('renders connector rows with import button and requires RiskConfirmation to enable a disabled stdio row', async () => {
    const snap: Snapshot = { writable: true, servers: [], tools: [], sources: [], workspaces: [] }
    const connectorList: ConnectorList = {
      available: true,
      revision: 'rev-1',
      servers: [{
        id: 'mcp-server-local-cli',
        name: 'local-cli',
        state: 'off',
        inherited: false,
        raw: { serverName: 'local-cli', transport: 'stdio', command: 'npx', args: ['-y', 'mcp-tool'] },
      }],
    }
    const setServerEnabled = vi.fn(async () => undefined)
    const ctx = {
      remote: {
        $stream: <T,>(options: { open(signal: AbortSignal): ReturnType<typeof singleYieldStream<T>> }) => options.open(new AbortController().signal),
        mcpManager: {
          watch: () => singleYieldStream([]),
          restart: async () => ({ ok: true }),
          probe: async () => ({ ok: true, value: { ok: true, toolNames: [], truncated: false, durationMs: 2, closeConfirmed: true } }),
        },
        connectors: {
          watchServers: () => singleYieldStream(connectorList),
          saveServer: vi.fn(async () => undefined),
          removeServer: vi.fn(async () => undefined),
          setServerEnabled,
          scanImports: vi.fn(async () => []),
          importServers: vi.fn(async () => []),
        },
      },
      on: () => () => {},
      get: () => undefined,
      logger: { warn: () => {} },
    } as unknown as Context
    const client: ManagerClientApi = {
      snapshot: vi.fn(async () => snap),
      upsertServer: vi.fn(async () => snap),
      removeServer: vi.fn(async () => snap),
      setServerEnabled: vi.fn(async () => snap),
    }
    const upstream = {
      namespace: 'mcp-manager',
      snapshot: () => ({ status: 'ready' as const, writable: true, revision: 1, value: { servers: {} } }),
      subscribe: () => () => {},
      setServer: vi.fn(async () => true),
      removeServer: vi.fn(async () => true),
      setEnabled: vi.fn(async () => true),
    }
    const own = {
      namespace: 'dsh-mcp-manager',
      snapshot: () => ({ status: 'ready' as const, writable: true, revision: 1, value: { disabledTools: {} } }),
      subscribe: () => () => {},
      setDisabledTools: vi.fn(async () => true),
    }
    store = createManagerStore(ctx, client, upstream, own, t)
    render(<McpSection store={store} t={t} renderFactorySlot={() => null} />)

    await waitFor(() => expect(screen.getByText('local-cli')).toBeTruthy())
    expect(screen.getByText('import.action')).toBeTruthy()

    fireEvent.click(screen.getByRole('switch'))
    expect(screen.getByText('stdio.enableBody:npx -y mcp-tool')).toBeTruthy()
    expect(setServerEnabled).not.toHaveBeenCalled()

    const dialog = screen.getByRole('dialog', { name: 'stdio.title' })
    fireEvent.click(within(dialog).getByLabelText('stdio.acknowledge'))
    fireEvent.click(within(dialog).getByText('stdio.enableConfirm'))
    await waitFor(() => expect(setServerEnabled).toHaveBeenCalledWith('mcp-server-local-cli', true, 'rev-1'))
  })

  it('requires RiskConfirmation when saving a new stdio connector row', () => {
    const onSave = vi.fn()
    render(
      <ServerEditor
        row={undefined}
        draft={createDraft(undefined, 'connector')}
        busy={false}
        connectorWritable
        entryWritable
        hasWorkspace={false}
        hasProjectSelection={false}
        hasProfileFile={false}
        t={t as (key: McpLocaleKey, params?: Record<string, unknown>) => string}
        onClose={() => {}}
        onSave={onSave}
      />,
    )
    fireEvent.change(screen.getByLabelText(/editor\.name/u), { target: { value: 'cli-srv' } })
    fireEvent.change(screen.getByLabelText('editor.command'), { target: { value: 'node' } })
    fireEvent.click(screen.getByText('save'))
    expect(onSave).not.toHaveBeenCalled()

    const dialog = screen.getByRole('dialog', { name: 'stdio.title' })
    fireEvent.click(within(dialog).getByLabelText('stdio.acknowledge'))
    fireEvent.click(within(dialog).getByText('stdio.confirm'))
    expect(onSave).toHaveBeenCalledTimes(1)
    expect(onSave.mock.calls[0]?.[0]).toMatchObject({ target: 'connector', name: 'cli-srv', command: 'node' })
  })

  it('scans sources, enforces same-name exclusivity, and confirms local commands in ImportServersDialog', async () => {
    const sources: ImportSource[] = [
      {
        kind: 'codex',
        path: '/home/u/.codex/config.toml',
        state: 'read',
        held: 0,
        servers: [{ id: 'codex::shared', digest: 'd1', name: 'shared', command: 'npx tool', disabled: false }],
      },
      {
        kind: 'claude-code',
        path: '/home/u/.claude.json',
        state: 'read',
        held: 0,
        servers: [
          { id: 'claude::shared', digest: 'd2', name: 'shared', disabled: false },
          { id: 'claude::blocked', digest: 'd3', name: 'bad', disabled: false, blocked: { kind: 'transport', detail: 'sse' } },
        ],
      },
    ]
    const onImport = vi.fn(async () => [{ id: 'codex::shared', status: 'imported' as const }])
    const onClose = vi.fn()
    render(
      <ImportServersDialog
        t={t as (key: McpLocaleKey, params?: Record<string, unknown>) => string}
        scan={async () => sources}
        onImport={onImport}
        onClose={onClose}
      />,
    )
    await waitFor(() => expect(screen.getByText('import.picked:1')).toBeTruthy())

    fireEvent.click(screen.getByText('import.confirm'))
    const riskDialog = screen.getByRole('dialog', { name: 'stdio.title' })
    expect(within(riskDialog).getByText('import.risk:npx tool')).toBeTruthy()
    fireEvent.click(within(riskDialog).getByLabelText('stdio.acknowledge'))
    fireEvent.click(within(riskDialog).getByText('import.confirm'))

    await waitFor(() => expect(onImport).toHaveBeenCalledWith([{ id: 'codex::shared', digest: 'd1' }]))
    await waitFor(() => expect(onClose).toHaveBeenCalled())
  })
})
