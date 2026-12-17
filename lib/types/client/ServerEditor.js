import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * The create/edit page for one MCP server, unified with the official
 * `ServerDetail` layout: back navigation, optional failure and OAuth account
 * header, single-column form, four-column key/value rows, inline validation
 * list, and bottom footer with delete, connection test, cancel, and save.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Checkbox, IconChevronLeftOutlineMedium, IconCloseOutlineRegular, IconPlusOutlineRegular, IconTrashOutlineRegular, Input, RiskConfirmation, SegmentedControl, Tooltip, } from '@deepseek-ai/dsh-client-ui-primitives/client';
import { cx } from "./panel-css.js";
import { effectiveAuth, issueKey, validateDraft } from "./draft.js";
function probeText(probe, t) {
    switch (probe.status) {
        case 'running': return t('editor.probing');
        case 'passed': return t('editor.probePassed', { count: probe.toolCount });
        case 'failed': return t('editor.probeFailed', { message: probe.message });
    }
}
export function ServerEditor(props) {
    const { t, row } = props;
    const [draft, setDraft] = useState(props.draft);
    const [submitted, setSubmitted] = useState(false);
    const [issues, setIssues] = useState([]);
    const [confirmingStdio, setConfirmingStdio] = useState(false);
    const [stdioAck, setStdioAck] = useState(false);
    const [probeState, setProbeState] = useState(undefined);
    const editing = row !== undefined;
    const isConnector = draft.target === 'connector';
    const showSecretToggle = draft.target !== 'entry';
    const auth = effectiveAuth(draft);
    const hasProfileFile = props.hasProfileFile ?? false;
    const changed = useMemo(() => JSON.stringify(draft) !== JSON.stringify(props.draft), [draft, props.draft]);
    const patch = (fields) => {
        setDraft((current) => {
            const next = { ...current, ...fields };
            if (submitted)
                setIssues(validateDraft(next, props.takenNames ?? []));
            return next;
        });
    };
    const targetOptions = useMemo(() => ([
        { value: 'connector', label: t('editor.targetConnector'), disabled: !props.connectorWritable, title: props.connectorWritable ? undefined : t('editor.noConnectorWrite') },
        { value: 'entry', label: t('editor.targetEntry'), disabled: !props.entryWritable, title: props.entryWritable ? undefined : t('editor.noEntryWrite') },
        { value: 'project', label: t('editor.targetProject'), disabled: !props.hasWorkspace || !props.hasProjectSelection, title: props.hasWorkspace ? undefined : t('editor.noWorkspace') },
        { value: 'profile', label: t('editor.targetProfile'), disabled: !hasProfileFile, title: hasProfileFile ? undefined : t('editor.noProfileFile') },
        { value: 'user', label: t('editor.targetUser') },
    ]), [props.connectorWritable, props.entryWritable, props.hasWorkspace, props.hasProjectSelection, hasProfileFile, t]);
    const submit = () => {
        setSubmitted(true);
        const found = validateDraft(draft, props.takenNames ?? []);
        setIssues(found);
        if (found.length > 0)
            return;
        if (isConnector && draft.transport === 'stdio' && (row === undefined || row.enabled)) {
            setStdioAck(false);
            setConfirmingStdio(true);
            return;
        }
        props.onSave(draft);
    };
    const runProbe = () => {
        if (row === undefined || props.onProbe === undefined)
            return;
        setProbeState({ status: 'running' });
        void props.onProbe(row).then((result) => {
            if (result.ok)
                setProbeState({ status: 'passed', toolCount: result.toolCount });
            else
                setProbeState({ status: 'failed', message: result.message });
        });
    };
    const problemsRef = useRef(null);
    useEffect(() => {
        const list = problemsRef.current;
        if (!submitted || issues.length === 0 || list === null || typeof list.scrollIntoView !== 'function')
            return;
        list.scrollIntoView({ block: 'nearest' });
    }, [submitted, issues]);
    const nameInvalid = submitted && (issues.includes('name') || issues.includes('nameTaken') || issues.includes('nameOAuth'));
    const showAccount = editing && row.oauth !== undefined && row.enabled;
    const canProbe = editing && row.enabled && !row.unreadable && props.onProbe !== undefined;
    const probeSummary = probeState === undefined ? undefined : probeText(probeState, t);
    return (_jsxs("div", { className: cx('dsh-mcp-detail'), "data-mcp-editor-page": editing ? row.name : '', children: [_jsxs("button", { type: "button", className: cx('dsh-mcp-crumb'), "aria-label": t('editor.backToList', { title: t('title') }), onClick: props.onClose, children: [_jsx(IconChevronLeftOutlineMedium, { size: 14 }), _jsx("span", { children: t('title') })] }), _jsx("h3", { className: cx('dsh-mcp-detail-title'), children: editing ? t('editor.edit', { name: row.name }) : t('editor.new') }), editing && row.rowError !== undefined ? (_jsx("p", { className: cx('dsh-mcp-failure'), children: t('card.failed', { message: row.rowError }) })) : null, showAccount ? (props.renderAccount === undefined
                ? _jsx("div", { className: cx('dsh-mcp-inline-note'), "data-tone": "warning", children: t('card.accountsUnavailable') })
                : props.renderAccount(row.name, 'section')) : null, _jsxs("div", { className: cx('dsh-mcp-editor'), children: [_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.target') }), _jsx("select", { className: cx('dsh-mcp-target'), value: draft.target, disabled: props.busy || (editing && draft.target === 'entry' && !props.entryWritable), onChange: (event) => { patch({ target: event.target.value }); }, children: targetOptions.map(option => (_jsx("option", { value: option.value, disabled: option.disabled, title: option.title, children: option.label }, option.value))) }), _jsx("span", { className: cx('dsh-mcp-field-hint'), children: isConnector ? t('editor.targetHintConnector') : draft.target === 'entry' ? t('editor.targetHintEntry') : t('editor.targetHintFile') }), !props.hasWorkspace
                                ? _jsx("span", { className: cx('dsh-mcp-field-hint'), children: t('editor.noWorkspace') })
                                : !props.hasProjectSelection ? _jsx("span", { className: cx('dsh-mcp-field-hint'), children: t('editor.noProject') }) : null, !props.entryWritable ? _jsx("span", { className: cx('dsh-mcp-field-hint'), children: t('editor.noEntryWrite') }) : null] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.name') }), _jsx(Input, { className: cx(nameInvalid && 'dsh-mcp-input-invalid'), value: draft.name, placeholder: "codebase-memory", spellCheck: false, disabled: props.busy || (editing && isConnector), "aria-invalid": nameInvalid, onChange: (event) => { patch({ name: event.target.value }); } }), _jsx("span", { className: cx('dsh-mcp-field-hint'), children: editing && isConnector ? t('editor.connectorRenameHint') : t('editor.nameHint') })] }), _jsxs("div", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.transport') }), _jsx(SegmentedControl, { id: "dsh-mcp-transport", className: cx('dsh-mcp-segments'), label: t('editor.transport'), value: draft.transport, options: [
                                    { value: 'stdio', label: t('editor.stdio') },
                                    { value: 'streamable-http', label: t('editor.remote') },
                                ], onChange: (transport) => { patch({ transport: transport }); }, disabled: props.busy })] }), draft.transport === 'stdio'
                        ? (_jsxs(_Fragment, { children: [_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.command') }), _jsx(Input, { className: cx(submitted && issues.includes('command') && 'dsh-mcp-input-invalid'), value: draft.command, placeholder: "npx", spellCheck: false, disabled: props.busy, "aria-invalid": submitted && issues.includes('command'), onChange: (event) => { patch({ command: event.target.value }); } })] }), _jsxs("fieldset", { className: cx('dsh-mcp-rows'), children: [_jsx("legend", { className: cx('dsh-mcp-field-label'), children: t('editor.args') }), draft.args.map((arg, index) => (_jsxs("div", { className: cx('dsh-mcp-row'), children: [_jsx(Input, { className: cx('dsh-mcp-row-input'), value: arg, spellCheck: false, disabled: props.busy, "aria-label": `${t('editor.args')} ${String(index + 1)}`, onChange: (event) => {
                                                        const args = [...draft.args];
                                                        args[index] = event.target.value;
                                                        patch({ args });
                                                    } }), _jsx(Button, { variant: "ghost", size: "sm", className: cx('dsh-mcp-row-remove'), icon: _jsx(IconCloseOutlineRegular, { size: 13 }), "aria-label": t('editor.removeArg'), disabled: props.busy, onClick: () => { patch({ args: draft.args.filter((_, position) => position !== index) }); } })] }, index))), _jsx(Button, { variant: "ghost", size: "sm", className: cx('dsh-mcp-add-row'), icon: _jsx(IconPlusOutlineRegular, { size: 13 }), disabled: props.busy, onClick: () => { patch({ args: [...draft.args, ''] }); }, children: t('editor.addArg') })] }), _jsx(MapRows, { label: t('editor.env'), addLabel: t('editor.addEnv'), rows: draft.env, busy: props.busy, showSecret: showSecretToggle, isConnector: isConnector, t: t, onChange: (env) => { patch({ env }); } }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.cwd') }), _jsx(Input, { value: draft.cwd, placeholder: "/home/user/project", spellCheck: false, disabled: props.busy, onChange: (event) => { patch({ cwd: event.target.value }); } })] })] }))
                        : (_jsxs(_Fragment, { children: [_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.url') }), _jsx(Input, { className: cx(submitted && issues.includes('url') && 'dsh-mcp-input-invalid'), value: draft.url, placeholder: "https://", spellCheck: false, disabled: props.busy, "aria-invalid": submitted && issues.includes('url'), onChange: (event) => { patch({ url: event.target.value }); } })] }), _jsxs("div", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.auth') }), _jsx(SegmentedControl, { id: "dsh-mcp-auth", className: cx('dsh-mcp-segments'), label: t('editor.auth'), value: auth, options: [
                                                { value: 'none', label: t('editor.authNone') },
                                                { value: 'token', label: t('editor.authToken') },
                                                { value: 'oauth', label: t('editor.authOAuth') },
                                            ], onChange: (nextAuth) => { patch({ auth: nextAuth, oauthEnabled: nextAuth === 'oauth' }); }, disabled: props.busy })] }), auth === 'token' ? (_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.token') }), _jsx(Input, { className: cx(submitted && issues.includes('token') && 'dsh-mcp-input-invalid'), type: "password", value: draft.token, placeholder: draft.tokenRef !== undefined ? t('editor.storedSecret') : undefined, spellCheck: false, disabled: props.busy, "aria-invalid": submitted && issues.includes('token'), onChange: (event) => { patch({ token: event.target.value }); } })] })) : null, auth === 'oauth' ? (_jsxs(_Fragment, { children: [!isConnector ? (_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.credentialKey') }), _jsx(Input, { className: cx(submitted && issues.includes('oauthKey') && 'dsh-mcp-input-invalid'), value: draft.oauthCredentialKey, placeholder: "mcp-client/example", spellCheck: false, disabled: props.busy, "aria-invalid": submitted && issues.includes('oauthKey'), onChange: (event) => { patch({ oauthCredentialKey: event.target.value }); } })] })) : null, _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.clientId') }), _jsx(Input, { value: draft.oauthClientId, spellCheck: false, disabled: props.busy, onChange: (event) => { patch({ oauthClientId: event.target.value }); } })] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.scope') }), _jsx(Input, { value: draft.oauthScope, spellCheck: false, disabled: props.busy, onChange: (event) => { patch({ oauthScope: event.target.value }); } })] })] })) : null, _jsx(MapRows, { label: t('editor.headers'), addLabel: t('editor.addHeader'), rows: draft.headers, busy: props.busy, showSecret: showSecretToggle, isConnector: isConnector, t: t, onChange: (headers) => { patch({ headers }); } })] })), isConnector ? null : (_jsxs("details", { className: cx('dsh-mcp-advanced'), children: [_jsx("summary", { children: t('editor.advanced') }), _jsxs("div", { className: cx('dsh-mcp-advanced-body'), children: [_jsxs("div", { className: cx('dsh-mcp-grid'), children: [_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.startupTimeout') }), _jsx(Input, { value: draft.startupTimeoutMs, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ startupTimeoutMs: event.target.value }); } })] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.closeTimeout') }), _jsx(Input, { value: draft.closeTimeoutMs, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ closeTimeoutMs: event.target.value }); } })] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.toolCallTimeout') }), _jsx(Input, { value: draft.toolCallTimeoutMs, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ toolCallTimeoutMs: event.target.value }); } })] }), draft.transport === 'streamable-http' && auth === 'oauth' ? (_jsxs(_Fragment, { children: [_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.requestTimeout') }), _jsx(Input, { value: draft.oauthRequestTimeout, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ oauthRequestTimeout: event.target.value }); } })] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.authorizationTimeout') }), _jsx(Input, { value: draft.oauthAuthorizationTimeout, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ oauthAuthorizationTimeout: event.target.value }); } })] })] })) : null] }), _jsxs("div", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.toolLoading') }), _jsx(SegmentedControl, { id: "dsh-mcp-tool-loading", className: cx('dsh-mcp-segments'), label: t('editor.toolLoading'), value: draft.toolLoading, options: [
                                                    { value: 'eager', label: t('editor.eager') },
                                                    { value: 'on-demand', label: t('editor.onDemand') },
                                                ], onChange: (toolLoading) => { patch({ toolLoading: toolLoading }); }, disabled: props.busy }), draft.toolLoading === 'on-demand'
                                                ? _jsx("span", { className: cx('dsh-mcp-field-hint'), children: t('editor.onDemandHint') })
                                                : null] }), _jsx("div", { className: cx('dsh-mcp-field'), children: _jsx(Checkbox, { checked: draft.reconnectEnabled, label: t('editor.reconnectEnabled'), disabled: props.busy, onChange: (reconnectEnabled) => { patch({ reconnectEnabled }); } }) }), draft.reconnectEnabled ? (_jsxs("div", { className: cx('dsh-mcp-grid'), children: [_jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.initialDelay') }), _jsx(Input, { value: draft.reconnectInitial, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ reconnectInitial: event.target.value }); } })] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.maxDelay') }), _jsx(Input, { value: draft.reconnectMax, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ reconnectMax: event.target.value }); } })] }), _jsxs("label", { className: cx('dsh-mcp-field'), children: [_jsx("span", { className: cx('dsh-mcp-field-label'), children: t('editor.maxAttempts') }), _jsx(Input, { value: draft.reconnectAttempts, inputMode: "numeric", disabled: props.busy, onChange: (event) => { patch({ reconnectAttempts: event.target.value }); } })] })] })) : null] })] })), submitted && issues.length > 0 ? (_jsx("ul", { ref: problemsRef, className: cx('dsh-mcp-problems'), role: "alert", children: issues.map(issue => _jsx("li", { children: t(issueKey(issue)) }, issue)) })) : null] }), _jsxs("div", { className: cx('dsh-mcp-detail-footer'), children: [editing && props.onDelete !== undefined ? (_jsx(Button, { variant: "outline", className: cx('dsh-mcp-danger'), icon: _jsx(IconTrashOutlineRegular, { size: 14 }), disabled: props.busy, onClick: () => { props.onDelete?.(row); }, children: t('delete') })) : null, _jsxs("div", { className: cx('dsh-mcp-detail-footer-end'), children: [probeSummary !== undefined ? (_jsx(Tooltip, { label: probeSummary, side: "top", delayMs: 200, maxWidth: 320, portal: true, onlyWhenClipped: true, openOnClick: true, children: _jsx("span", { className: cx('dsh-mcp-probe-inline'), "data-tone": probeState?.status === 'failed' ? 'error' : undefined, children: probeSummary }) })) : null, canProbe ? (_jsx(Button, { variant: "outline", disabled: props.busy || changed || probeState?.status === 'running', onClick: runProbe, children: t('editor.probe') })) : null, _jsx(Button, { variant: "outline", onClick: props.onClose, disabled: props.busy, children: t('cancel') }), _jsx(Button, { variant: "primary", onClick: submit, disabled: props.busy, children: props.busy ? t('saving') : t('save') })] })] }), _jsx(RiskConfirmation, { open: confirmingStdio, title: t('stdio.title'), description: t('stdio.body', { command: draft.command.trim() }), acknowledgeLabel: t('stdio.acknowledge'), cancelLabel: t('cancel'), closeLabel: t('close'), confirmLabel: t('stdio.confirm'), acknowledged: stdioAck, disabled: props.busy, onAcknowledgedChange: setStdioAck, onCancel: () => { setConfirmingStdio(false); }, onConfirm: () => {
                    setConfirmingStdio(false);
                    props.onSave(draft);
                } })] }));
}
function MapRows(props) {
    const { t } = props;
    return (_jsxs("fieldset", { className: cx('dsh-mcp-rows'), children: [_jsx("legend", { className: cx('dsh-mcp-field-label'), children: props.label }), props.rows.map((row, index) => (_jsxs("div", { className: cx('dsh-mcp-map-row'), "data-no-secret": !props.showSecret ? 'true' : undefined, children: [_jsx(Input, { className: cx('dsh-mcp-row-key'), value: row.key, placeholder: t('editor.keyPlaceholder'), spellCheck: false, title: row.key, disabled: props.busy, "aria-label": `${props.label} ${t('editor.keyPlaceholder')} ${String(index + 1)}`, onChange: (event) => {
                            const rows = props.rows.map((entry, position) => position === index ? { ...entry, key: event.target.value } : entry);
                            props.onChange(rows);
                        } }), _jsx(Input, { className: cx('dsh-mcp-row-value'), type: props.isConnector && row.secret ? 'password' : 'text', value: row.value, placeholder: row.configured ? (props.isConnector ? t('editor.storedSecret') : t('editor.secretKept')) : t('editor.valuePlaceholder'), spellCheck: false, disabled: props.busy, "aria-label": `${props.label} ${t('editor.valuePlaceholder')} ${String(index + 1)}`, onChange: (event) => {
                            const rows = props.rows.map((entry, position) => position === index ? { ...entry, value: event.target.value } : entry);
                            props.onChange(rows);
                        } }), props.showSecret ? (_jsx("span", { className: cx('dsh-mcp-row-flag'), children: _jsx(Checkbox, { checked: row.secret, label: t('editor.secret'), disabled: props.busy, onChange: (secret) => {
                                const rows = props.rows.map((entry, position) => position === index
                                    ? (props.isConnector ? { key: entry.key, value: '', secret, configured: false } : { ...entry, secret })
                                    : entry);
                                props.onChange(rows);
                            } }) })) : null, _jsx(Button, { variant: "ghost", size: "sm", className: cx('dsh-mcp-row-remove'), icon: _jsx(IconCloseOutlineRegular, { size: 13 }), "aria-label": t('editor.removeRow'), disabled: props.busy, onClick: () => { props.onChange(props.rows.filter((_, position) => position !== index)); } })] }, index))), props.showSecret && props.rows.some(row => row.configured)
                ? _jsx("span", { className: cx('dsh-mcp-field-hint'), children: t('editor.secretHint') })
                : null, _jsx(Button, { variant: "ghost", size: "sm", className: cx('dsh-mcp-add-row'), icon: _jsx(IconPlusOutlineRegular, { size: 13 }), disabled: props.busy, onClick: () => { props.onChange([...props.rows, { key: '', value: '', secret: false, configured: false }]); }, children: props.addLabel })] }));
}
//# sourceMappingURL=ServerEditor.js.map