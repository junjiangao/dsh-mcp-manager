/** Settings → MCP: one page over the official entries and every file scope. */

import { useMemo, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import type { InjectFace, PropsLocale, PropsRenderFactories, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import type {} from '@deepseek-ai/dsh-client-ui-connector-account/client'
import {
  Button, IconPlusOutlineRegular, IconRefreshOutlineRegular, Input, RiskConfirmation, SegmentedControl, StateDot, Tag,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { McpScope } from '../types.ts'
import type { ManagerStore } from './manager-store.ts'
import type { McpLocaleKey } from './locales.ts'
import { connectorFromDraft, createDraft, entryFromDraft, patchFromDraft, scopeOf, type DraftTarget, type ServerDraft } from './draft.ts'
import { buildSummaries, filterSummaries, rowToJson, type ServerSummary, type SourceFilter, type StatusFilter } from './summary.ts'
import { countStatuses } from './status.ts'
import { copyText, cx, PANEL_CSS } from './panel-css.ts'
import { ServerCard } from './ServerCard.tsx'
import { ServerEditor, type EditorProbeResult } from './ServerEditor.tsx'
import { ProbeDialog } from './ProbeDialog.tsx'
import { ImportServersDialog } from './ImportServersDialog.tsx'

/** What the section registration injects. */
export interface McpSectionInjected {
  readonly store: ManagerStore
}

export type McpSectionProps =
  PropsRuntime<'settings.section'>
  & PropsRenderFactories
  & PropsLocale<'settings.mcpManager'>
  & InjectFace<McpSectionInjected>

interface EditorState {
  readonly row?: ServerSummary
  readonly draft: ServerDraft
}

export function McpSection(props: McpSectionProps) {
  const { t } = props
  const store = props.store
  const state = useSyncExternalStore(store.state.subscribe, store.state.getSnapshot)
  const [search, setSearch] = useState('')
  const [source, setSource] = useState<SourceFilter>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [editor, setEditor] = useState<EditorState | undefined>(undefined)
  const [importing, setImporting] = useState(false)
  const [probe, setProbe] = useState<string | undefined>(undefined)
  const [deleting, setDeleting] = useState<ServerSummary | undefined>(undefined)
  const [acknowledged, setAcknowledged] = useState(false)
  const [enablingStdio, setEnablingStdio] = useState<ServerSummary | undefined>(undefined)
  const [stdioAck, setStdioAck] = useState(false)

  const entryServers = state.upstream.value?.servers ?? {}
  const disabledTools = state.own.value?.disabledTools ?? {}
  const entryWritable = state.upstream.status === 'ready' && state.upstream.writable
  const connectors = state.connectors.servers ?? []
  const connectorWritable = state.connectors.available
  const all = useMemo(
    () => buildSummaries(state.snapshot, state.managed, entryServers, connectors, disabledTools, entryWritable),
    [state.snapshot, state.managed, entryServers, connectors, disabledTools, entryWritable],
  )
  const rows = useMemo(() => filterSummaries(all, search, source, status), [all, search, source, status])
  const counts = useMemo(() => countStatuses(all.map(row => row.runtime)), [all])
  const workspaces = state.snapshot?.workspaces ?? []
  const sources = state.snapshot?.sources ?? []
  const profileFileExists = sources.some(source => source.scope === 'profile' && source.exists)
  const busy = state.busy
  const deleteOpen = deleting !== undefined
  /**
   * The official account surface is the only authorization path this panel
   * offers. A shell that composes no `connector.account` factory leaves it
   * undefined, and every card then says the surface is unavailable instead of
   * rendering an empty section.
   */
  const renderAccount = typeof props.renderFactorySlot === 'function'
    ? (name: string, presentation: 'status' | 'section'): ReactNode =>
        props.renderFactorySlot('connector.account', { account: `mcp:${name}`, presentation })
    : undefined

  /**
   * Where a new server goes.
   *
   * A server belongs to the official Connectors tab first: the row the panel
   * writes there is the row that page lists. The legacy entry form and the file
   * scopes are fallbacks for a shell that composes no official service, and the
   * profile `mcp.json` is not created at all.
   */
  const defaultTarget = (): DraftTarget => {
    if (connectorWritable) return 'connector'
    if (entryWritable) return 'entry'
    if (profileFileExists) return 'profile'
    if (workspaces.length > 0 && state.projectPath !== undefined) return 'project'
    return 'user'
  }

  const beginDelete = (row: ServerSummary): void => {
    setAcknowledged(false)
    setDeleting(row)
  }

  const confirmDelete = (): void => {
    if (deleting === undefined) return
    const target = deleting
    void store.removeServer(target)
    setDeleting(undefined)
    setAcknowledged(false)
    if (editor?.row?.kind === target.kind && editor.row.name === target.name) {
      setEditor(undefined)
    }
  }

  const probeFromEditor = async (target: ServerSummary): Promise<EditorProbeResult> => {
    try {
      const outcome = await store.probe(target.name)
      if (!outcome.ok) return { ok: false, message: outcome.message }
      if (outcome.result.ok) return { ok: true, toolCount: outcome.result.toolNames.length }
      return { ok: false, message: outcome.result.message }
    } catch (error: unknown) {
      return { ok: false, message: error instanceof Error ? error.message : String(error) }
    }
  }

  const saveEditor = (draft: ServerDraft): void => {
    const current = editor
    if (current === undefined) return
    const original = current.row
    const write = draft.target === 'connector'
      ? store.saveConnector(connectorFromDraft(draft), original?.connector?.id)
      : draft.target === 'entry'
        ? store.saveEntry(draft.name, entryFromDraft(draft))
        : store.upsertServer({ scope: scopeOf(draft.target) as McpScope, server: patchFromDraft(draft) })
    void write.then((accepted) => {
      if (!accepted) return
      if (original !== undefined && original.name !== draft.name) {
        if (original.kind === 'entry') void store.removeEntry(original.name)
        else void store.removeServer(original)
      }
      setEditor(undefined)
    })
  }

  const toggleServer = (target: ServerSummary, enabled: boolean): void => {
    if (enabled && target.transport === 'stdio') {
      setStdioAck(false)
      setEnablingStdio(target)
      return
    }
    void store.setEnabled(target, enabled)
  }

  const openEditor = (row: ServerSummary | undefined): void => {
    setEditor({ ...row === undefined ? {} : { row }, draft: createDraft(row, defaultTarget()) })
  }

  const notices = (
    <>
      {state.streamFailed ? (
        <div className={cx('dsh-mcp-banner')} data-tone="warning" role="status">
          <span className={cx('dsh-mcp-banner-text')}>{t('error.stream')}</span>
        </div>
      ) : null}
      {state.pollFailed ? (
        <div className={cx('dsh-mcp-banner')} data-tone="warning" role="status">
          <span className={cx('dsh-mcp-banner-text')}>{t('error.snapshot', { message: state.error ?? '' })}</span>
        </div>
      ) : null}
      {state.connectorsFailed ? (
        <div className={cx('dsh-mcp-banner')} data-tone="warning" role="status">
          <span className={cx('dsh-mcp-banner-text')}>{t('error.connectors')}</span>
        </div>
      ) : null}
      {state.upstream.status === 'unavailable' ? (
        <div className={cx('dsh-mcp-banner')} data-tone="warning">
          <span className={cx('dsh-mcp-banner-text')}>{t('error.upstream')}</span>
        </div>
      ) : null}
      {state.notice !== undefined ? (
        <div className={cx('dsh-mcp-banner')} data-tone={state.notice.tone === 'error' ? 'error' : 'success'} role={state.notice.tone === 'error' ? 'alert' : 'status'}>
          <span className={cx('dsh-mcp-banner-text')}>{state.notice.text}</span>
          <span className={cx('dsh-mcp-banner-close')}>
            <Button variant="ghost" size="sm" onClick={() => { store.clearNotice() }}>{t('close')}</Button>
          </span>
        </div>
      ) : null}
    </>
  )

  const deleteConfirmation = (
    <RiskConfirmation
      open={deleteOpen}
      title={t('confirm.deleteTitle')}
      description={deleting === undefined ? '' : t('confirm.deleteDescription', { name: deleting.name })}
      acknowledgeLabel={t('confirm.acknowledge')}
      cancelLabel={t('confirm.cancel')}
      closeLabel={t('close')}
      confirmLabel={t('confirm.delete')}
      acknowledged={acknowledged}
      disabled={busy}
      onAcknowledgedChange={setAcknowledged}
      onCancel={() => { setDeleting(undefined) }}
      onConfirm={confirmDelete}
    />
  )

  if (editor !== undefined) {
    const editedRow = editor.row
    const canRemoveEdited = editedRow !== undefined
      && (editedRow.connector === undefined ? editedRow.writable : !editedRow.connector.inherited)
    return (
      <section className={cx('dsh-mcp')} aria-label={editedRow === undefined ? t('editor.new') : t('editor.edit', { name: editedRow.name })}>
        <style>{PANEL_CSS}</style>
        {notices}
        <ServerEditor
          key={`${editedRow?.kind ?? 'new'}:${editedRow?.name ?? 'new'}`}
          row={editedRow}
          draft={editor.draft}
          busy={busy}
          entryWritable={entryWritable}
          connectorWritable={connectorWritable}
          hasWorkspace={workspaces.length > 0}
          hasProjectSelection={state.projectPath !== undefined}
          hasProfileFile={profileFileExists}
          takenNames={all.filter(item => item !== editedRow).map(item => item.name)}
          renderAccount={renderAccount}
          onProbe={probeFromEditor}
          onDelete={canRemoveEdited ? beginDelete : undefined}
          t={t}
          onClose={() => { setEditor(undefined) }}
          onSave={saveEditor}
        />
        {deleteConfirmation}
      </section>
    )
  }

  return (
    <section className={cx('dsh-mcp')} aria-labelledby="dsh-mcp-title">
      <style>{PANEL_CSS}</style>
      <header className={cx('dsh-mcp-hero')}>
        <div>
          <h2 id="dsh-mcp-title">{t('title')}</h2>
          <p>{t('subtitle')}</p>
        </div>
        <div className={cx('dsh-mcp-hero-actions')}>
          <Button variant="outline" size="sm" className={cx('dsh-mcp-action-btn')} icon={<IconRefreshOutlineRegular size={14} />} disabled={busy}
            onClick={() => { store.refresh() }}>
            {busy ? t('refreshing') : t('refresh')}
          </Button>
          {connectorWritable ? (
            <Button variant="outline" size="sm" className={cx('dsh-mcp-action-btn')} disabled={busy}
              onClick={() => { setImporting(true) }}>
              {t('import.action')}
            </Button>
          ) : null}
          <Button variant="primary" size="sm" className={cx('dsh-mcp-action-btn')} icon={<IconPlusOutlineRegular size={14} />} onClick={() => { openEditor(undefined) }}>
            {t('add')}
          </Button>
        </div>
      </header>

      {notices}

      <div className={cx('dsh-mcp-toolbar')}>
        <div className={cx('dsh-mcp-search')}>
          <Input type="search" value={search} placeholder={t('filter.searchPlaceholder')} aria-label={t('filter.search')}
            onChange={(event) => { setSearch(event.target.value) }} />
        </div>
        <SegmentedControl id="dsh-mcp-source" label={t('filter.source')} value={source}
          options={[
            { value: 'all', label: t('filter.all') },
            { value: 'connector', label: t('source.connector') },
            { value: 'entry', label: t('source.entry') },
            { value: 'file', label: t('source.file') },
          ]}
          onChange={next => { setSource(next) }} />
        <SegmentedControl id="dsh-mcp-status" label={t('filter.status')} value={status}
          options={[
            { value: 'all', label: t('filter.all') },
            { value: 'connected', label: t('status.connected') },
            { value: 'busy', label: t('status.connecting') },
            { value: 'attention', label: t('filter.attention') },
            { value: 'disabled', label: t('status.disabled') },
          ]}
          onChange={next => { setStatus(next) }} />
        {workspaces.length > 0 ? (
          <label className={cx('dsh-mcp-project')}>
            <span>{t('scope.project')}</span>
            <select value={state.projectPath ?? ''} disabled={busy}
              onChange={(event) => { store.selectProject(event.target.value === '' ? undefined : event.target.value) }}>
              <option value="">{t('none')}</option>
              {workspaces.map(workspace => (
                <option key={workspace.path} value={workspace.path}>{workspace.title ?? workspace.path}</option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <div className={cx('dsh-mcp-summary')}>
        <span className={cx('dsh-mcp-summary-chip')}><StateDot state={counts.connected > 0 ? 'done' : 'idle'} size={8} />{t('summary.connected', { count: counts.connected })}</span>
        <span className={cx('dsh-mcp-summary-chip')}><StateDot state={counts.busy > 0 ? 'ongoing' : 'idle'} size={8} />{t('summary.busy', { count: counts.busy })}</span>
        <span className={cx('dsh-mcp-summary-chip')}><StateDot state={counts.attention > 0 ? 'warning' : 'idle'} size={8} />{t('summary.attention', { count: counts.attention })}</span>
        <span className={cx('dsh-mcp-summary-chip')}><StateDot state="idle" size={8} />{t('summary.disabled', { count: counts.disabled })}</span>
        <span className={cx('dsh-mcp-summary-total')}>{t('count', { count: counts.total })}</span>
      </div>

      {state.status === 'error' ? (
        <div className={cx('dsh-mcp-empty')}>
          <strong>{t('error.snapshot', { message: state.error ?? '' })}</strong>
          <Button variant="outline" onClick={() => { store.refresh() }}>{t('retry')}</Button>
        </div>
      ) : null}

      {state.status === 'loading' ? <div className={cx('dsh-mcp-loading')}>{t('loading.servers')}</div> : null}

      {state.status === 'ready' && rows.length === 0 ? (
        <div className={cx('dsh-mcp-empty')}>
          <strong>{t('empty.title')}</strong>
          <span>{all.length === 0 ? t('empty.description') : t('filter.search')}</span>
          <Button variant="primary" size="sm" icon={<IconPlusOutlineRegular size={14} />} onClick={() => { openEditor(undefined) }}>
            {all.length === 0 ? t('empty.action') : t('add')}
          </Button>
        </div>
      ) : null}

      <div className={cx('dsh-mcp-list')}>
        {rows.map(row => (
          <ServerCard
            key={`${row.kind}:${row.name}`}
            row={row}
            t={t}
            busy={busy}
            onToggle={toggleServer}
            onEdit={target => { openEditor(target) }}
            onDelete={beginDelete}
            onRestart={target => { void store.restart(target.name) }}
            onProbe={target => { setProbe(target.name) }}
            renderAccount={renderAccount}
            onToolToggle={(target, tool, enabled) => { void store.setToolEnabled(target.name, tool, enabled) }}
            onCopy={target => {
              void copyText(rowToJson(target)).then((copied) => { store.notify(t(copied ? 'notice.copied' : 'notice.copyFailed'), copied ? 'success' : 'error') })
            }}
          />
        ))}
      </div>

      {sources.length > 0 ? (
        <details className={cx('dsh-mcp-sources')}>
          <summary>{t('sources.title')}</summary>
          <div className={cx('dsh-mcp-sources-body')}>
            <p className={cx('dsh-mcp-note')}>{t('sources.hint')}</p>
            {!profileFileExists ? <p className={cx('dsh-mcp-note')}>{t('sources.profileLegacy')}</p> : null}
            {sources.map(file => (
              <div key={`${file.scope}:${file.path}`} className={cx('dsh-mcp-source-row')}>
                <Tag tone={file.compat ? 'warning' : 'outline'}>{scopeLabel(file.scope, t)}</Tag>
                <code>{file.path}</code>
                <span className={cx('dsh-mcp-tag-note')}>
                  {file.exists ? (file.writable ? t('sources.writable') : t('sources.readonly')) : t('sources.missing')}
                  {' · '}
                  {t('sources.count', { count: file.serverCount })}
                </span>
              </div>
            ))}
          </div>
        </details>
      ) : null}

      <p className={cx('dsh-mcp-note')}>{t('panel.toolsNote')}</p>

      {importing ? (
        <ImportServersDialog
          t={t}
          scan={() => store.scanImports()}
          onImport={picks => store.importServers(picks)}
          onClose={() => { setImporting(false) }}
        />
      ) : null}

      <RiskConfirmation
        open={enablingStdio !== undefined}
        title={t('stdio.title')}
        description={enablingStdio === undefined ? '' : t('stdio.enableBody', { command: [enablingStdio.command, ...enablingStdio.args].filter(Boolean).join(' ') })}
        acknowledgeLabel={t('stdio.acknowledge')}
        cancelLabel={t('cancel')}
        closeLabel={t('close')}
        confirmLabel={t('stdio.enableConfirm')}
        acknowledged={stdioAck}
        disabled={busy}
        onAcknowledgedChange={setStdioAck}
        onCancel={() => { setEnablingStdio(undefined) }}
        onConfirm={() => {
          if (enablingStdio === undefined) return
          const target = enablingStdio
          setEnablingStdio(undefined)
          setStdioAck(false)
          void store.setEnabled(target, true)
        }}
      />

      {probe !== undefined ? (
        <ProbeDialog key={probe} name={probe} t={t} onClose={() => { setProbe(undefined) }} run={name => store.probe(name)} />
      ) : null}

      {deleteConfirmation}
    </section>
  )
}

function scopeLabel(scope: McpScope, t: (key: McpLocaleKey) => string): string {
  switch (scope) {
    case 'project': return t('scope.project')
    case 'profile': return t('scope.profile')
    case 'user': return t('scope.user')
  }
}
