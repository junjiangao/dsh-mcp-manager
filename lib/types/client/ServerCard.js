import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** One server row: official connector visual layout + official account section + enhanced runtime controls. */
import { useMemo, useState } from 'react';
import { Button, IconCopyOutlineRegular, IconEditOutlineRegular, IconPlayOutlineRegular, IconRefreshOutlineRegular, IconSettingsOutlineRegular, IconTrashOutlineRegular, Input, PluginArtworkDefault, StateDot, Switch, Tag, Tooltip, } from '@deepseek-ai/dsh-client-ui-primitives/client';
import { cx } from "./panel-css.js";
import { describeStatus } from "./status.js";
function targetSummary(row, t) {
    if (row.unreadable)
        return t('card.unreadable');
    if (row.transport === 'stdio') {
        const cmd = [row.command, ...row.args].filter(part => part !== '').join(' ');
        return cmd === '' ? '—' : cmd;
    }
    return row.url === '' ? '—' : row.url;
}
export function ServerCard(props) {
    const { row, t, busy } = props;
    const [toolFilter, setToolFilter] = useState('');
    const status = useMemo(() => describeStatus(row.runtime, t), [row.runtime, t]);
    const tools = useMemo(() => {
        const needle = toolFilter.trim().toLocaleLowerCase();
        if (needle === '')
            return row.tools;
        return row.tools.filter(tool => `${tool.name} ${tool.description}`.toLocaleLowerCase().includes(needle));
    }, [row.tools, toolFilter]);
    const sourceLabel = row.kind === 'entry'
        ? t('scope.entry')
        : row.kind === 'connector' ? t('scope.connector') : scopeLabel(row.scope, t);
    const canToggle = row.unreadable ? false : (row.connector === undefined ? row.writable : true);
    const canEdit = row.unreadable ? false : (row.connector === undefined ? row.writable : row.connector.editable);
    const canRemove = row.connector === undefined ? row.writable : !row.connector.inherited;
    const oauth = row.oauth !== undefined;
    const needsAuthorization = oauth && row.runtime?.status.state === 'waiting-authorization';
    const registrationNote = row.registration !== undefined && row.registration.state !== 'registered' && row.registration.state !== 'disabled'
        ? registrationText(row, t)
        : undefined;
    return (_jsxs("article", { className: cx('dsh-mcp-card'), "data-disabled": !row.enabled, children: [_jsxs("div", { className: cx('dsh-mcp-card-top'), children: [_jsx("span", { className: cx('dsh-mcp-icon'), "aria-hidden": "true", children: _jsx(PluginArtworkDefault, { size: 36 }) }), _jsxs("div", { className: cx('dsh-mcp-card-main'), children: [_jsxs("div", { className: cx('dsh-mcp-card-head'), children: [_jsx("span", { className: cx('dsh-mcp-name'), children: row.name }), _jsxs("span", { className: cx('dsh-mcp-head-tags'), children: [_jsx(Tag, { tone: row.kind === 'file' ? 'outline' : 'info', children: sourceLabel }), row.compat ? _jsx(Tag, { tone: "neutral", children: t('sources.compat') }) : null, row.compat ? _jsx(Tag, { tone: "warning", children: t('card.readonly') }) : null, !row.unreadable ? _jsx(Tag, { tone: "quiet", children: row.transport === 'stdio' ? t('card.stdio') : t('card.http') }) : null, row.auth === 'token' ? _jsx(Tag, { tone: "neutral", children: t('editor.authToken') }) : null, oauth ? _jsx(Tag, { tone: "info", children: t('card.oauth') }) : null, row.toolLoading === 'on-demand' ? _jsx(Tag, { tone: "neutral", children: t('editor.onDemand') }) : null, row.disabledTools.length > 0
                                                ? _jsx(Tag, { tone: "warning", children: t('card.disabledTools', { count: row.disabledTools.length }) })
                                                : null] })] }), _jsx("span", { className: cx('dsh-mcp-summary-line'), title: targetSummary(row, t), children: targetSummary(row, t) }), row.rowError !== undefined
                                ? _jsx("span", { className: cx('dsh-mcp-reason'), children: t('card.failed', { message: row.rowError }) })
                                : null] }), _jsxs("span", { className: cx('dsh-mcp-head-end'), children: [_jsxs("span", { className: cx('dsh-mcp-status'), "data-tone": status.tone, children: [_jsx(StateDot, { state: status.tone, size: 8 }), status.label] }), _jsx(Tooltip, { label: t('card.settings'), side: "bottom", portal: true, delayMs: 300, disabled: !canEdit, children: _jsx(Button, { variant: "ghost", size: "sm", icon: _jsx(IconSettingsOutlineRegular, { size: 14 }), "aria-label": t('card.settings'), disabled: busy || !canEdit, onClick: () => { props.onEdit(row); } }) }), _jsx(Switch, { checked: row.enabled, disabled: busy || !canToggle, label: t(row.enabled ? 'action.disable' : 'action.enable'), title: canToggle ? undefined : (row.unreadable ? t('card.unreadable') : t('card.readonly')), onChange: next => { props.onToggle(row, next); } })] })] }), (row.cwd !== '' || (row.kind === 'file' && row.path !== undefined)) ? (_jsxs("div", { className: cx('dsh-mcp-meta'), children: [row.cwd !== '' ? _jsxs("span", { title: row.cwd, children: [t('card.cwd'), ": ", _jsx("code", { children: row.cwd })] }) : null, row.kind === 'file' && row.path !== undefined ? (_jsxs("span", { title: row.path, children: [t('card.path'), ": ", _jsx("code", { children: row.path })] })) : null] })) : null, status.detail !== undefined ? _jsx("div", { className: cx('dsh-mcp-detail'), children: status.detail }) : null, registrationNote !== undefined
                ? _jsx("div", { className: cx('dsh-mcp-inline-note'), "data-tone": row.registration?.state === 'conflict' ? 'error' : undefined, children: registrationNote })
                : null, row.shadowed.length > 0
                ? _jsx("div", { className: cx('dsh-mcp-inline-note'), children: t('card.shadowed', { scopes: row.shadowed.map(scope => scopeLabel(scope, t)).join(', ') }) })
                : null, row.conflict
                ? _jsx("div", { className: cx('dsh-mcp-inline-note'), "data-tone": "error", children: t('registration.conflict') })
                : null, row.kind === 'entry' ? _jsx("p", { className: cx('dsh-mcp-note'), children: t('card.entryHint') }) : null, row.kind === 'connector'
                ? _jsx("p", { className: cx('dsh-mcp-note'), children: row.connector?.editable === true ? t('card.connectorHint') : t('card.connectorReadonly') })
                : null, oauth
                ? (props.renderAccount === undefined
                    ? _jsx("div", { className: cx('dsh-mcp-inline-note'), "data-tone": "warning", children: t('card.accountsUnavailable') })
                    : (_jsxs("details", { className: cx('dsh-mcp-account'), open: needsAuthorization, children: [_jsx("summary", { children: t('card.account') }), _jsx("div", { className: cx('dsh-mcp-account-body'), children: props.renderAccount(row.name, 'section') })] })))
                : null, _jsxs("div", { className: cx('dsh-mcp-actions'), children: [_jsx(Button, { variant: "ghost", size: "sm", icon: _jsx(IconRefreshOutlineRegular, { size: 14 }), disabled: busy || row.unreadable, onClick: () => { props.onRestart(row); }, children: t('action.restart') }), _jsx(Button, { variant: "ghost", size: "sm", icon: _jsx(IconPlayOutlineRegular, { size: 14 }), disabled: busy || row.unreadable, onClick: () => { props.onProbe(row); }, children: t('action.probe') }), _jsxs("span", { className: cx('dsh-mcp-actions-end'), children: [!row.unreadable ? (_jsx(Button, { variant: "ghost", size: "sm", icon: _jsx(IconCopyOutlineRegular, { size: 14 }), disabled: busy, onClick: () => { props.onCopy(row); }, children: t('copyJson') })) : null, canEdit
                                ? (_jsx(Button, { variant: "ghost", size: "sm", icon: _jsx(IconEditOutlineRegular, { size: 14 }), disabled: busy, onClick: () => { props.onEdit(row); }, children: t('edit') }))
                                : null, canRemove
                                ? (_jsx(Button, { variant: "ghost", size: "sm", className: cx('dsh-mcp-danger'), icon: _jsx(IconTrashOutlineRegular, { size: 14 }), disabled: busy, onClick: () => { props.onDelete(row); }, children: t('delete') }))
                                : null] })] }), row.tools.length > 0
                ? (_jsxs("details", { className: cx('dsh-mcp-tools'), children: [_jsxs("summary", { children: [t('card.tools'), " \u00B7 ", t('card.toolCount', { count: row.tools.length })] }), _jsxs("div", { className: cx('dsh-mcp-tools-body'), children: [row.toolLoading === 'on-demand' ? _jsx("p", { className: cx('dsh-mcp-note'), children: t('card.onDemand') }) : null, row.tools.length > 6
                                    ? (_jsx("div", { className: cx('dsh-mcp-tools-search'), children: _jsx(Input, { type: "search", value: toolFilter, placeholder: t('tool.search'), "aria-label": t('tool.search'), onChange: (event) => { setToolFilter(event.target.value); } }) }))
                                    : null, _jsx("div", { className: cx('dsh-mcp-tool-list'), children: tools.map(tool => (_jsxs("div", { className: cx('dsh-mcp-tool'), children: [_jsxs("div", { className: cx('dsh-mcp-tool-main'), children: [_jsx("div", { className: cx('dsh-mcp-tool-name'), children: tool.name }), tool.description !== '' ? _jsx("div", { className: cx('dsh-mcp-tool-desc'), children: tool.description }) : null] }), _jsx("div", { className: cx('dsh-mcp-tool-toggle'), children: _jsx(Switch, { checked: tool.enabled, disabled: busy, label: t(tool.enabled ? 'tool.disable' : 'tool.enable'), onChange: next => { props.onToolToggle(row, tool.name, next); } }) })] }, tool.name))) })] })] }))
                : (_jsxs("details", { className: cx('dsh-mcp-tools'), children: [_jsx("summary", { children: t('card.tools') }), _jsxs("div", { className: cx('dsh-mcp-tools-body'), children: [_jsx("p", { className: cx('dsh-mcp-note'), children: t('card.noTools') }), row.toolLoading === 'on-demand' ? _jsx("p", { className: cx('dsh-mcp-note'), children: t('card.onDemand') }) : null] })] }))] }));
}
function scopeLabel(scope, t) {
    switch (scope) {
        case 'project': return t('scope.project');
        case 'profile': return t('scope.profile');
        case 'user': return t('scope.user');
        default: return t('scope.connector');
    }
}
function registrationText(row, t) {
    const registration = row.registration;
    if (registration === undefined)
        return undefined;
    switch (registration.state) {
        case 'missing-env': return t('registration.missingEnv', { names: (registration.missing ?? []).join(', ') });
        case 'invalid': return t('registration.invalid', { error: registration.error ?? '' });
        case 'conflict': return t('registration.conflict');
        case 'error': return t('registration.error', { error: registration.error ?? '' });
        default: return undefined;
    }
}
//# sourceMappingURL=ServerCard.js.map