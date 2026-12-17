// @vitest-environment jsdom

/** The create/edit dialog: target choice and file-key rows must stay usable at any width. */

import * as React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ServerSummary } from '../src/client/summary.ts'
import { createDraft } from '../src/client/draft.ts'
import { ServerEditor } from '../src/client/ServerEditor.tsx'
import type { McpLocaleKey } from '../src/client/locales.ts'

const t = ((key: string, params?: Record<string, unknown>) => params === undefined ? key : `${key}:${Object.values(params).join(',')}`) as (key: McpLocaleKey, params?: Record<string, unknown>) => string

function row(overrides: Partial<ServerSummary> = {}): ServerSummary {
  return {
    name: 'demo',
    kind: 'file',
    label: 'demo',
    enabled: true,
    transport: 'stdio',
    scope: 'user',
    path: '/home/user/.dsh/mcp.json',
    writable: true,
    compat: false,
    shadowed: [],
    command: 'node',
    args: [],
    cwd: '',
    url: '',
    env: [{ key: 'CBM_SEMANTIC_ENABLED', state: { set: true, sensitive: true, template: false, credential: false } }],
    headers: [],
    toolCallTimeoutMs: 60_000,
    startupTimeoutMs: 30_000,
    closeTimeoutMs: 5_000,
    reconnect: { enabled: true, initialDelayMs: 500, maxDelayMs: 30_000, maxAttempts: 10 },
    toolLoading: 'eager',
    tools: [],
    disabledTools: [],
    conflict: false,
    ...overrides,
  }
}

const noop = (): void => {}

afterEach(cleanup)

describe('server editor', () => {
  it('shows the file scope of an edited server and keeps long keys readable', () => {
    const target = row()
    const { container } = render(
      <ServerEditor row={target} draft={createDraft(target)} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        t={t} onClose={noop} onSave={noop} />,
    )
    const select = container.querySelector<HTMLSelectElement>('select.dsh-mcp-target')
    expect(select?.value).toBe('user')
    expect(Array.from(select?.options ?? []).map(option => option.value)).toEqual(['connector', 'entry', 'project', 'profile', 'user'])
    expect(screen.getByText('editor.secretHint')).toBeTruthy()
    expect(screen.getByText('editor.noProject')).toBeTruthy()
    const key = container.querySelector<HTMLInputElement>('.dsh-mcp-row-key input')
    expect(key?.value).toBe('CBM_SEMANTIC_ENABLED')
    expect(key?.title).toBe('CBM_SEMANTIC_ENABLED')
  })

  it('saves to the chosen file scope instead of the default entry', () => {
    const target = row({ env: [] })
    const onSave = vi.fn()
    const { container } = render(
      <ServerEditor row={target} draft={createDraft(target)} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        t={t} onClose={noop} onSave={onSave} />,
    )
    const select = container.querySelector<HTMLSelectElement>('select.dsh-mcp-target')
    expect(select).not.toBeNull()
    fireEvent.change(select as HTMLSelectElement, { target: { value: 'profile' } })
    fireEvent.click(screen.getByText('save'))
    expect(onSave).toHaveBeenCalledTimes(1)
    expect(onSave.mock.calls[0]?.[0]).toMatchObject({ target: 'profile', name: 'demo', command: 'node' })
  })

  it('renders a unified official-style detail page for both create and edit', () => {
    const target = row({ rowError: 'spawn ENOENT' })
    const onClose = vi.fn()
    const onDelete = vi.fn()
    const { container, rerender } = render(
      <ServerEditor row={target} draft={createDraft(target)} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        onDelete={onDelete} onProbe={async () => ({ ok: true, toolCount: 3 })}
        t={t} onClose={onClose} onSave={noop} />,
    )
    expect(container.querySelector('[role="dialog"]')).toBeNull()
    expect(container.querySelector('.dsh-mcp-detail')).not.toBeNull()
    expect(screen.getByText('editor.edit:demo')).toBeTruthy()
    expect(screen.getByText('card.failed:spawn ENOENT')).toBeTruthy()
    expect(container.querySelectorAll('.dsh-mcp-map-row')).toHaveLength(1)
    expect(container.querySelector('.dsh-mcp-detail-footer')).not.toBeNull()
    expect(screen.getByText('delete')).toBeTruthy()
    expect(screen.getByText('editor.probe')).toBeTruthy()
    expect(screen.getByText('save')).toBeTruthy()
    fireEvent.click(screen.getByText('delete'))
    expect(onDelete).toHaveBeenCalledWith(target)
    fireEvent.click(screen.getByRole('button', { name: 'editor.backToList:title' }))
    expect(onClose).toHaveBeenCalledTimes(1)

    rerender(
      <ServerEditor row={undefined} draft={createDraft(undefined, 'connector')} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        t={t} onClose={onClose} onSave={noop} />,
    )
    expect(container.querySelector('[role="dialog"]')).toBeNull()
    expect(container.querySelector('.dsh-mcp-detail')).not.toBeNull()
    expect(screen.getByText('editor.new')).toBeTruthy()
    expect(screen.queryByText('delete')).toBeNull()
    expect(screen.queryByText('editor.probe')).toBeNull()
  })

  it('disables inline connection test when the draft has unsaved changes and displays probe results', async () => {
    const target = row({ env: [] })
    const onProbe = vi.fn(async () => ({ ok: true as const, toolCount: 4 }))
    render(
      <ServerEditor row={target} draft={createDraft(target)} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        onProbe={onProbe} t={t} onClose={noop} onSave={noop} />,
    )
    const probeBtn = screen.getByRole('button', { name: 'editor.probe' }) as HTMLButtonElement
    expect(probeBtn.disabled).toBe(false)
    fireEvent.click(probeBtn)
    expect(onProbe).toHaveBeenCalledWith(target)
    expect(await screen.findByText('editor.probePassed:4')).toBeTruthy()

    fireEvent.change(screen.getByLabelText('editor.command'), { target: { value: 'deno' } })
    expect((screen.getByRole('button', { name: 'editor.probe' }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('keeps the dialog open and explains a rejected save', () => {
    const target = row({ name: '' })
    const onSave = vi.fn()
    const { container } = render(
      <ServerEditor row={target} draft={createDraft(target)} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        t={t} onClose={noop} onSave={onSave} />,
    )
    fireEvent.click(screen.getByText('save'))
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toBeTruthy()
    expect(container.querySelector('.dsh-mcp-input-invalid')).not.toBeNull()
  })

  it('starts a new server on the official entry', () => {
    const { container } = render(
      <ServerEditor row={undefined} draft={createDraft(undefined, 'entry')} busy={false} entryWritable connectorWritable hasWorkspace hasProjectSelection={false}
        t={t} onClose={noop} onSave={noop} />,
    )
    expect(container.querySelector<HTMLSelectElement>('select.dsh-mcp-target')?.value).toBe('entry')
  })
})
