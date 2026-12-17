/**
 * Import MCP servers dialog, aligned with `@deepseek-ai/dsh-client-ui-connectors`:
 * invokes the official `connectors` Remote (`scanImports` / `importServers`) and
 * renders the same 4-source Pill switcher, project grouping, conflict/blocked
 * tags with Tooltip, local-command RiskConfirmation, and per-item outcomes.
 */

import { useCallback, useEffect, useId, useState, type ReactNode } from 'react'
import {
  Button, Checkbox, Modal, Pill, RiskConfirmation, StateDot, Tag, Tooltip, type StateDotState,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import {
  credentialRef, type ImportBlock, type ImportItem, type ImportPick, type ImportResult, type ImportSource,
  type ImportSourceKind,
} from './connector.ts'
import type { McpLocaleKey } from './locales.ts'
import { cx } from './panel-css.ts'

type Translate = (key: McpLocaleKey, params?: Record<string, unknown>) => string

type DialogPhase =
  | { readonly phase: 'scanning' }
  | { readonly phase: 'failed'; readonly message: string }
  | {
    readonly phase: 'preview'
    readonly scan: number
    readonly sources: readonly ImportSource[]
    readonly importing: boolean
    readonly stale: boolean
    readonly failure?: string
  }
  | {
    readonly phase: 'done'
    readonly sources: readonly ImportSource[]
    readonly results: readonly ImportResult[]
  }

interface Choice {
  readonly scan: number
  readonly picked: ReadonlySet<string>
  readonly risk: boolean | undefined
}

interface RowTag {
  readonly key: string
  readonly text: string
  readonly hint: string
}

export interface ImportServersDialogProps {
  readonly t: Translate
  readonly scan: () => Promise<readonly ImportSource[]>
  readonly onImport: (picks: readonly ImportPick[]) => Promise<readonly ImportResult[]>
  readonly onClose: () => void
}

const SOURCES_ID = 'dsh-mcp-import-source'

function folderOf(path: string): string {
  return path.split(/[\\/]/).filter(part => part !== '').at(-1) ?? path
}

function groupsOf(servers: readonly ImportItem[]): readonly (readonly [string | undefined, readonly ImportItem[]])[] {
  const groups = new Map<string | undefined, ImportItem[]>()
  for (const item of servers) groups.set(item.project, [...groups.get(item.project) ?? [], item])
  return [...groups]
}

function nameKey(item: ImportItem): string {
  return credentialRef(item.name, '')
}

function defaultPicks(items: readonly ImportItem[]): ReadonlySet<string> {
  const names = new Set<string>()
  const picked = new Set<string>()
  for (const item of items) {
    if (item.blocked !== undefined || item.project !== undefined || item.disabled || names.has(nameKey(item))) continue
    names.add(nameKey(item))
    picked.add(item.id)
  }
  return picked
}

function serversOf(sources: readonly ImportSource[]): readonly ImportItem[] {
  return sources.flatMap(source => source.state === 'read' ? source.servers : [])
}

function blockReason(block: ImportBlock, t: Translate): string {
  if (block.kind === 'draft') {
    const map: Record<string, McpLocaleKey> = {
      'name-invalid': 'editor.invalid.name',
      'name-taken': 'editor.invalid.nameTaken',
      'name-oauth': 'editor.invalid.nameOAuth',
      'command-missing': 'editor.invalid.command',
      'url-invalid': 'editor.invalid.url',
      'token-missing': 'editor.invalid.token',
      'row-key-missing': 'editor.invalid.envKey',
      'row-key-duplicate': 'editor.invalid.rowDuplicate',
      'row-key-reserved': 'editor.invalid.rowReserved',
      'row-secret-missing': 'editor.invalid.credential',
      'authorization-header': 'editor.invalid.authorizationHeader',
    }
    return [t('import.blocked.draft'), ...block.problems.map(problem => t(map[problem] ?? 'editor.invalid.name'))].join('\n')
  }
  const key = `import.blocked.${block.kind}` as McpLocaleKey
  return 'detail' in block ? t(key, { detail: block.detail }) : t(key)
}

function tagsOf(item: ImportItem, clash: boolean, t: Translate): readonly RowTag[] {
  if (item.blocked !== undefined) {
    const text = t(item.blocked.kind === 'name-taken' ? 'import.tag.nameTaken' : 'import.tag.blocked')
    return [{ key: 'blocked', text, hint: blockReason(item.blocked, t) }]
  }
  return [
    ...item.disabled ? [{ key: 'disabled', text: t('import.tag.disabled'), hint: t('import.disabled') }] : [],
    ...clash ? [{ key: 'same-name', text: t('import.tag.sameName'), hint: t('import.sameName') }] : [],
  ]
}

function outcomeOf(result: ImportResult, t: Translate): { readonly mark: StateDotState; readonly text: string } {
  switch (result.status) {
    case 'imported': return { mark: 'done', text: t('import.outcome.imported') }
    case 'failed': return { mark: 'error', text: t('import.outcome.failed', { message: result.message }) }
    case 'skipped': return { mark: 'idle', text: t('import.outcome.skipped') }
  }
}

export function ImportServersDialog({ t, scan, onImport, onClose }: ImportServersDialogProps): ReactNode {
  const [state, setState] = useState<DialogPhase>({ phase: 'scanning' })
  const [scanSeq, setScanSeq] = useState(0)
  const [choice, setChoice] = useState<Choice | undefined>(undefined)
  const [chosen, setChosen] = useState<ImportSourceKind | undefined>(undefined)
  const pickedId = useId()
  const outcomesId = useId()

  const runScan = useCallback((stale = false): void => {
    setState({ phase: 'scanning' })
    void scan().then(
      (sources) => {
        setScanSeq((prev) => {
          const next = prev + 1
          setState({ phase: 'preview', scan: next, sources, importing: false, stale })
          return next
        })
      },
      (error: unknown) => {
        setState({ phase: 'failed', message: error instanceof Error ? error.message : String(error) })
      },
    )
  }, [scan])

  useEffect(() => {
    runScan(false)
  }, [runScan])

  const safeClose = useCallback((): void => {
    if (state.phase === 'preview' && state.importing) return
    onClose()
  }, [onClose, state])

  const executeImport = useCallback((picks: readonly ImportPick[]): void => {
    if (state.phase !== 'preview' || state.importing) return
    const currentSources = state.sources
    setState({ ...state, importing: true })
    void onImport(picks).then(
      (results) => {
        if (results.every(result => result.status === 'imported')) {
          onClose()
          return
        }
        if (results.length > 0 && results.every(result => result.status === 'skipped')) {
          runScan(true)
          return
        }
        setState({ phase: 'done', sources: currentSources, results })
      },
      (error: unknown) => {
        setState({
          phase: 'preview',
          scan: scanSeq,
          sources: currentSources,
          importing: false,
          stale: false,
          failure: error instanceof Error ? error.message : String(error),
        })
      },
    )
  }, [onClose, onImport, runScan, scanSeq, state])

  const frame = (body: ReactNode, buttons: ReactNode, description = ''): ReactNode => (
    <Modal
      open
      title={t('import.action')}
      closeLabel={t('close')}
      description={description}
      onClose={safeClose}
      className={cx('dsh-mcp-import-dialog')}
      contentClassName={cx('dsh-mcp-dialog-body')}
      footer={<div className={cx('dsh-mcp-import-buttons')}>{buttons}</div>}
    >
      {body}
    </Modal>
  )

  const closeBtn = <Button variant="outline" onClick={safeClose}>{t('close')}</Button>

  if (state.phase === 'scanning') {
    return frame(
      <p className={cx('dsh-mcp-import-status')} role="status"><StateDot state="ongoing" />{t('import.scanning')}</p>,
      <Button variant="outline" onClick={safeClose}>{t('cancel')}</Button>,
    )
  }

  if (state.phase === 'failed') {
    return frame(
      <p className={cx('dsh-mcp-import-notice')} role="alert">
        {t('import.scanFailed', { message: state.message })}
        <Button variant="ghost" size="sm" onClick={() => { runScan(false) }}>{t('retry')}</Button>
      </p>,
      closeBtn,
    )
  }

  if (state.phase === 'done') {
    const items = serversOf(state.sources)
    const byId = new Map(state.results.map(result => [result.id, result]))
    return frame(
      <ul id={outcomesId} className={cx('dsh-mcp-import-list')}>
        {items.map((item) => {
          const result = byId.get(item.id)
          if (result === undefined) return null
          const { mark, text } = outcomeOf(result, t)
          return (
            <li key={item.id} className={cx('dsh-mcp-import-result')}>
              <span className={cx('dsh-mcp-import-result-mark')}><StateDot state={mark} /></span>
              <div className={cx('dsh-mcp-import-result-text')}>
                <span className={cx('dsh-mcp-import-result-name')}>{item.name}</span>
                <span className={cx('dsh-mcp-import-result-outcome')}>{text}</span>
              </div>
            </li>
          )
        })}
      </ul>,
      <Button variant="primary" aria-describedby={outcomesId} onClick={safeClose}>{t('import.done')}</Button>,
    )
  }

  const items = serversOf(state.sources)
  const importable = items.filter(item => item.blocked === undefined)
  const names = importable.map(nameKey)
  const clashes = new Set(names.filter((name, index) => names.indexOf(name) !== index))
  const current: Choice = choice?.scan === state.scan
    ? choice
    : { scan: state.scan, picked: defaultPicks(items), risk: undefined }
  const picks = importable.filter(item => current.picked.has(item.id))
  const commands = picks.flatMap(item => item.command === undefined ? [] : [item.command])

  const holder = state.sources.find(source => source.state === 'read' && source.servers.length > 0)
  const shown = chosen ?? (holder ?? state.sources[0])?.kind
  if (shown === undefined) return frame(<p className={cx('dsh-mcp-import-empty')}>{t('import.file.empty')}</p>, closeBtn)

  const toggleItem = (item: ImportItem, checked: boolean): void => {
    const nextPicked = new Set(current.picked)
    if (checked) {
      for (const other of importable) {
        if (nameKey(other) === nameKey(item)) nextPicked.delete(other.id)
      }
      nextPicked.add(item.id)
    } else {
      nextPicked.delete(item.id)
    }
    setChoice({ ...current, picked: nextPicked })
  }

  const startImport = (): void => {
    const payload = picks.map(({ id, digest }) => ({ id, digest }))
    if (commands.length === 0) executeImport(payload)
    else setChoice({ ...current, risk: false })
  }

  const offered = importable.length > 0
  return frame(
    <div className={cx('dsh-mcp-import-preview')}>
      {state.stale ? <p className={cx('dsh-mcp-import-notice')} role="alert">{t('import.stale')}</p> : null}
      {state.failure !== undefined
        ? <p className={cx('dsh-mcp-import-notice')} role="alert">{t('import.refused', { message: state.failure })}</p>
        : null}
      <div className={cx('dsh-mcp-import-sources')} role="group" aria-label={t('import.sources')}>
        {state.sources.map(({ kind }) => (
          <Pill
            key={kind}
            id={`${SOURCES_ID}-${kind}`}
            active={kind === shown}
            aria-pressed={kind === shown}
            aria-controls={`${SOURCES_ID}-${kind}-panel`}
            disabled={state.importing}
            onClick={() => { setChosen(kind) }}
          >
            {t(`import.source.${kind}` as McpLocaleKey)}
          </Pill>
        ))}
      </div>
      <div className={cx('dsh-mcp-import-panels')}>
        {state.sources.map((source) => {
          const hidden = source.kind !== shown
          return (
            <div
              key={source.kind}
              id={`${SOURCES_ID}-${source.kind}-panel`}
              role="group"
              aria-labelledby={`${SOURCES_ID}-${source.kind}`}
              className={cx('dsh-mcp-import-panel')}
              aria-hidden={hidden ? true : undefined}
              hidden={hidden}
            >
              {source.state !== 'read'
                ? (
                  <p className={cx('dsh-mcp-import-empty')}>
                    {t((source.state === 'missing' ? 'import.file.missing' : `import.file.${source.reason}`) as McpLocaleKey, { path: source.path })}
                  </p>
                )
                : source.servers.length === 0
                  ? <p className={cx('dsh-mcp-import-empty')}>{t(source.held > 0 ? 'import.file.held' : 'import.file.empty')}</p>
                  : groupsOf(source.servers).map(([project, groupItems]) => {
                    const rows = groupItems.map((item) => {
                      const tags = tagsOf(item, clashes.has(nameKey(item)), t)
                      return (
                        <li key={item.id} className={cx('dsh-mcp-import-item')}>
                          <Checkbox
                            className={cx('dsh-mcp-import-pick')}
                            label={item.name}
                            checked={current.picked.has(item.id)}
                            disabled={state.importing || item.blocked !== undefined}
                            onChange={checked => { toggleItem(item, checked) }}
                          />
                          {tags.length > 0 ? (
                            <span className={cx('dsh-mcp-import-tags')}>
                              {tags.map(tag => (
                                <Tooltip key={tag.key} label={tag.hint} side="top" maxWidth={280} portal openOnClick>
                                  <button type="button" className={cx('dsh-mcp-import-hint')}>
                                    <Tag tone="neutral">{tag.text}</Tag>
                                  </button>
                                </Tooltip>
                              ))}
                            </span>
                          ) : null}
                        </li>
                      )
                    })
                    if (project === undefined) return <ul key="user" className={cx('dsh-mcp-import-list')}>{rows}</ul>
                    const title = t('import.project', { project: folderOf(project) })
                    return (
                      <section key={`project:${project}`} className={cx('dsh-mcp-import-group')} aria-label={title}>
                        <h3 className={cx('dsh-mcp-import-group-title')}>{title}</h3>
                        <ul className={cx('dsh-mcp-import-list')}>{rows}</ul>
                      </section>
                    )
                  })}
            </div>
          )
        })}
      </div>
      <RiskConfirmation
        open={current.risk !== undefined}
        title={t(commands.length === 1 ? 'stdio.title' : 'import.riskTitle')}
        description={t('import.risk', { commands: commands.join(t('import.riskSeparator')) })}
        acknowledgeLabel={t(commands.length === 1 ? 'stdio.acknowledge' : 'import.acknowledge')}
        cancelLabel={t('cancel')}
        closeLabel={t('close')}
        confirmLabel={t('import.confirm')}
        acknowledged={current.risk === true}
        onAcknowledgedChange={risk => { setChoice({ ...current, risk }) }}
        onCancel={() => { setChoice({ ...current, risk: undefined }) }}
        onConfirm={() => {
          setChoice({ ...current, risk: undefined })
          executeImport(picks.map(({ id, digest }) => ({ id, digest })))
        }}
      />
    </div>,
    offered
      ? (
        <>
          <span id={pickedId} className={cx('dsh-mcp-import-picked')}>{t('import.picked', { count: String(picks.length) })}</span>
          <span className={cx('dsh-mcp-import-actions')}>
            <Button variant="outline" disabled={state.importing} onClick={safeClose}>{t('cancel')}</Button>
            <Button
              variant="primary"
              aria-busy={state.importing}
              aria-describedby={pickedId}
              disabled={state.importing || picks.length === 0}
              onClick={startImport}
            >
              {state.importing ? <StateDot state="ongoing" /> : null}
              {state.importing ? t('import.importing') : t('import.confirm')}
            </Button>
          </span>
        </>
      )
      : closeBtn,
    offered ? t('import.intro') : '',
  )
}
