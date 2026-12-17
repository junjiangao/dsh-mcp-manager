/** One server row: official connector visual layout + official account section + enhanced runtime controls. */

import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Button, IconCopyOutlineRegular, IconEditOutlineRegular, IconPlayOutlineRegular, IconRefreshOutlineRegular,
  IconSettingsOutlineRegular, IconTrashOutlineRegular, Input, PluginArtworkDefault, StateDot, Switch, Tag, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { McpLocaleKey } from './locales.ts'
import { cx } from './panel-css.ts'
import { describeStatus } from './status.ts'
import type { ServerSummary } from './summary.ts'

/** Everything the card may ask the page to do. */
export interface ServerCardProps {
  readonly row: ServerSummary
  readonly t: (key: McpLocaleKey, params?: Record<string, unknown>) => string
  readonly busy: boolean
  readonly onToggle: (row: ServerSummary, enabled: boolean) => void
  readonly onEdit: (row: ServerSummary) => void
  readonly onDelete: (row: ServerSummary) => void
  readonly onRestart: (row: ServerSummary) => void
  readonly onProbe: (row: ServerSummary) => void
  /**
   * The official `connector.account` factory bound to this row's server; it is
   * undefined when the profile composes no official account surface.
   */
  readonly renderAccount?: (name: string, presentation: 'status' | 'section') => ReactNode
  readonly onToolToggle: (row: ServerSummary, tool: string, enabled: boolean) => void
  readonly onCopy: (row: ServerSummary) => void
}

function targetSummary(row: ServerSummary, t: ServerCardProps['t']): string {
  if (row.unreadable) return t('card.unreadable')
  if (row.transport === 'stdio') {
    const cmd = [row.command, ...row.args].filter(part => part !== '').join(' ')
    return cmd === '' ? '—' : cmd
  }
  return row.url === '' ? '—' : row.url
}

export function ServerCard(props: ServerCardProps) {
  const { row, t, busy } = props
  const [toolFilter, setToolFilter] = useState('')
  const status = useMemo(() => describeStatus(row.runtime, t), [row.runtime, t])
  const tools = useMemo(() => {
    const needle = toolFilter.trim().toLocaleLowerCase()
    if (needle === '') return row.tools
    return row.tools.filter(tool => `${tool.name} ${tool.description}`.toLocaleLowerCase().includes(needle))
  }, [row.tools, toolFilter])

  const sourceLabel = row.kind === 'entry'
    ? t('scope.entry')
    : row.kind === 'connector' ? t('scope.connector') : scopeLabel(row.scope, t)
  const canToggle = row.unreadable ? false : (row.connector === undefined ? row.writable : true)
  const canEdit = row.unreadable ? false : (row.connector === undefined ? row.writable : row.connector.editable)
  const canRemove = row.connector === undefined ? row.writable : !row.connector.inherited
  const oauth = row.oauth !== undefined
  const needsAuthorization = oauth && row.runtime?.status.state === 'waiting-authorization'
  const registrationNote = row.registration !== undefined && row.registration.state !== 'registered' && row.registration.state !== 'disabled'
    ? registrationText(row, t)
    : undefined

  return (
    <article className={cx('dsh-mcp-card')} data-disabled={!row.enabled}>
      <div className={cx('dsh-mcp-card-top')}>
        <span className={cx('dsh-mcp-icon')} aria-hidden="true">
          <PluginArtworkDefault size={36} />
        </span>
        <div className={cx('dsh-mcp-card-main')}>
          <div className={cx('dsh-mcp-card-head')}>
            <span className={cx('dsh-mcp-name')}>{row.name}</span>
            <span className={cx('dsh-mcp-head-tags')}>
              <Tag tone={row.kind === 'file' ? 'outline' : 'info'}>{sourceLabel}</Tag>
              {row.compat ? <Tag tone="neutral">{t('sources.compat')}</Tag> : null}
              {row.compat ? <Tag tone="warning">{t('card.readonly')}</Tag> : null}
              {!row.unreadable ? <Tag tone="quiet">{row.transport === 'stdio' ? t('card.stdio') : t('card.http')}</Tag> : null}
              {row.auth === 'token' ? <Tag tone="neutral">{t('editor.authToken')}</Tag> : null}
              {oauth ? <Tag tone="info">{t('card.oauth')}</Tag> : null}
              {row.toolLoading === 'on-demand' ? <Tag tone="neutral">{t('editor.onDemand')}</Tag> : null}
              {row.disabledTools.length > 0
                ? <Tag tone="warning">{t('card.disabledTools', { count: row.disabledTools.length })}</Tag>
                : null}
            </span>
          </div>
          <span className={cx('dsh-mcp-summary-line')} title={targetSummary(row, t)}>{targetSummary(row, t)}</span>
          {row.rowError !== undefined
            ? <span className={cx('dsh-mcp-reason')}>{t('card.failed', { message: row.rowError })}</span>
            : null}
        </div>
        <span className={cx('dsh-mcp-head-end')}>
          <span className={cx('dsh-mcp-status')} data-tone={status.tone}>
            <StateDot state={status.tone} size={8} />
            {status.label}
          </span>
          <Tooltip label={t('card.settings')} side="bottom" portal delayMs={300} disabled={!canEdit}>
            <Button
              variant="ghost"
              size="sm"
              icon={<IconSettingsOutlineRegular size={14} />}
              aria-label={t('card.settings')}
              disabled={busy || !canEdit}
              onClick={() => { props.onEdit(row) }}
            />
          </Tooltip>
          <Switch
            checked={row.enabled}
            disabled={busy || !canToggle}
            label={t(row.enabled ? 'action.disable' : 'action.enable')}
            title={canToggle ? undefined : (row.unreadable ? t('card.unreadable') : t('card.readonly'))}
            onChange={next => { props.onToggle(row, next) }}
          />
        </span>
      </div>

      {(row.cwd !== '' || (row.kind === 'file' && row.path !== undefined)) ? (
        <div className={cx('dsh-mcp-meta')}>
          {row.cwd !== '' ? <span title={row.cwd}>{t('card.cwd')}: <code>{row.cwd}</code></span> : null}
          {row.kind === 'file' && row.path !== undefined ? (
            <span title={row.path}>{t('card.path')}: <code>{row.path}</code></span>
          ) : null}
        </div>
      ) : null}

      {status.detail !== undefined ? <div className={cx('dsh-mcp-detail')}>{status.detail}</div> : null}
      {registrationNote !== undefined
        ? <div className={cx('dsh-mcp-inline-note')} data-tone={row.registration?.state === 'conflict' ? 'error' : undefined}>{registrationNote}</div>
        : null}
      {row.shadowed.length > 0
        ? <div className={cx('dsh-mcp-inline-note')}>{t('card.shadowed', { scopes: row.shadowed.map(scope => scopeLabel(scope, t)).join(', ') })}</div>
        : null}
      {row.conflict
        ? <div className={cx('dsh-mcp-inline-note')} data-tone="error">{t('registration.conflict')}</div>
        : null}
      {row.kind === 'entry' ? <p className={cx('dsh-mcp-note')}>{t('card.entryHint')}</p> : null}
      {row.kind === 'connector'
        ? <p className={cx('dsh-mcp-note')}>{row.connector?.editable === true ? t('card.connectorHint') : t('card.connectorReadonly')}</p>
        : null}

      {oauth
        ? (props.renderAccount === undefined
            ? <div className={cx('dsh-mcp-inline-note')} data-tone="warning">{t('card.accountsUnavailable')}</div>
            : (
              <details className={cx('dsh-mcp-account')} open={needsAuthorization}>
                <summary>{t('card.account')}</summary>
                <div className={cx('dsh-mcp-account-body')}>{props.renderAccount(row.name, 'section')}</div>
              </details>
            ))
        : null}

      <div className={cx('dsh-mcp-actions')}>
        <Button variant="ghost" size="sm" icon={<IconRefreshOutlineRegular size={14} />} disabled={busy || row.unreadable} onClick={() => { props.onRestart(row) }}>
          {t('action.restart')}
        </Button>
        <Button variant="ghost" size="sm" icon={<IconPlayOutlineRegular size={14} />} disabled={busy || row.unreadable} onClick={() => { props.onProbe(row) }}>
          {t('action.probe')}
        </Button>
        <span className={cx('dsh-mcp-actions-end')}>
          {!row.unreadable ? (
            <Button variant="ghost" size="sm" icon={<IconCopyOutlineRegular size={14} />} disabled={busy} onClick={() => { props.onCopy(row) }}>
              {t('copyJson')}
            </Button>
          ) : null}
          {canEdit
            ? (
              <Button variant="ghost" size="sm" icon={<IconEditOutlineRegular size={14} />} disabled={busy} onClick={() => { props.onEdit(row) }}>
                {t('edit')}
              </Button>
            )
            : null}
          {canRemove
            ? (
              <Button variant="ghost" size="sm" className={cx('dsh-mcp-danger')} icon={<IconTrashOutlineRegular size={14} />} disabled={busy} onClick={() => { props.onDelete(row) }}>
                {t('delete')}
              </Button>
            )
            : null}
        </span>
      </div>

      {row.tools.length > 0
        ? (
          <details className={cx('dsh-mcp-tools')}>
            <summary>{t('card.tools')} · {t('card.toolCount', { count: row.tools.length })}</summary>
            <div className={cx('dsh-mcp-tools-body')}>
              {row.toolLoading === 'on-demand' ? <p className={cx('dsh-mcp-note')}>{t('card.onDemand')}</p> : null}
              {row.tools.length > 6
                ? (
                  <div className={cx('dsh-mcp-tools-search')}>
                    <Input type="search" value={toolFilter} placeholder={t('tool.search')} aria-label={t('tool.search')}
                      onChange={(event) => { setToolFilter(event.target.value) }} />
                  </div>
                )
                : null}
              <div className={cx('dsh-mcp-tool-list')}>
                {tools.map(tool => (
                  <div key={tool.name} className={cx('dsh-mcp-tool')}>
                    <div className={cx('dsh-mcp-tool-main')}>
                      <div className={cx('dsh-mcp-tool-name')}>{tool.name}</div>
                      {tool.description !== '' ? <div className={cx('dsh-mcp-tool-desc')}>{tool.description}</div> : null}
                    </div>
                    <div className={cx('dsh-mcp-tool-toggle')}>
                      <Switch checked={tool.enabled} disabled={busy} label={t(tool.enabled ? 'tool.disable' : 'tool.enable')}
                        onChange={next => { props.onToolToggle(row, tool.name, next) }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </details>
        )
        : (
          <details className={cx('dsh-mcp-tools')}>
            <summary>{t('card.tools')}</summary>
            <div className={cx('dsh-mcp-tools-body')}>
              <p className={cx('dsh-mcp-note')}>{t('card.noTools')}</p>
              {row.toolLoading === 'on-demand' ? <p className={cx('dsh-mcp-note')}>{t('card.onDemand')}</p> : null}
            </div>
          </details>
        )}
    </article>
  )
}

function scopeLabel(scope: ServerSummary['scope'], t: (key: McpLocaleKey) => string): string {
  switch (scope) {
    case 'project': return t('scope.project')
    case 'profile': return t('scope.profile')
    case 'user': return t('scope.user')
    default: return t('scope.connector')
  }
}

function registrationText(row: ServerSummary, t: (key: McpLocaleKey, params?: Record<string, unknown>) => string): string | undefined {
  const registration = row.registration
  if (registration === undefined) return undefined
  switch (registration.state) {
    case 'missing-env': return t('registration.missingEnv', { names: (registration.missing ?? []).join(', ') })
    case 'invalid': return t('registration.invalid', { error: registration.error ?? '' })
    case 'conflict': return t('registration.conflict')
    case 'error': return t('registration.error', { error: registration.error ?? '' })
    default: return undefined
  }
}
