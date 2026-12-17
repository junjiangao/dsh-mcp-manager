import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Import MCP servers dialog, aligned with `@deepseek-ai/dsh-client-ui-connectors`:
 * invokes the official `connectors` Remote (`scanImports` / `importServers`) and
 * renders the same 4-source Pill switcher, project grouping, conflict/blocked
 * tags with Tooltip, local-command RiskConfirmation, and per-item outcomes.
 */
import { useCallback, useEffect, useId, useState } from 'react';
import { Button, Checkbox, Modal, Pill, RiskConfirmation, StateDot, Tag, Tooltip, } from '@deepseek-ai/dsh-client-ui-primitives/client';
import { credentialRef, } from "./connector.js";
import { cx } from "./panel-css.js";
const SOURCES_ID = 'dsh-mcp-import-source';
function folderOf(path) {
    return path.split(/[\\/]/).filter(part => part !== '').at(-1) ?? path;
}
function groupsOf(servers) {
    const groups = new Map();
    for (const item of servers)
        groups.set(item.project, [...groups.get(item.project) ?? [], item]);
    return [...groups];
}
function nameKey(item) {
    return credentialRef(item.name, '');
}
function defaultPicks(items) {
    const names = new Set();
    const picked = new Set();
    for (const item of items) {
        if (item.blocked !== undefined || item.project !== undefined || item.disabled || names.has(nameKey(item)))
            continue;
        names.add(nameKey(item));
        picked.add(item.id);
    }
    return picked;
}
function serversOf(sources) {
    return sources.flatMap(source => source.state === 'read' ? source.servers : []);
}
function blockReason(block, t) {
    if (block.kind === 'draft') {
        const map = {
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
        };
        return [t('import.blocked.draft'), ...block.problems.map(problem => t(map[problem] ?? 'editor.invalid.name'))].join('\n');
    }
    const key = `import.blocked.${block.kind}`;
    return 'detail' in block ? t(key, { detail: block.detail }) : t(key);
}
function tagsOf(item, clash, t) {
    if (item.blocked !== undefined) {
        const text = t(item.blocked.kind === 'name-taken' ? 'import.tag.nameTaken' : 'import.tag.blocked');
        return [{ key: 'blocked', text, hint: blockReason(item.blocked, t) }];
    }
    return [
        ...item.disabled ? [{ key: 'disabled', text: t('import.tag.disabled'), hint: t('import.disabled') }] : [],
        ...clash ? [{ key: 'same-name', text: t('import.tag.sameName'), hint: t('import.sameName') }] : [],
    ];
}
function outcomeOf(result, t) {
    switch (result.status) {
        case 'imported': return { mark: 'done', text: t('import.outcome.imported') };
        case 'failed': return { mark: 'error', text: t('import.outcome.failed', { message: result.message }) };
        case 'skipped': return { mark: 'idle', text: t('import.outcome.skipped') };
    }
}
export function ImportServersDialog({ t, scan, onImport, onClose }) {
    const [state, setState] = useState({ phase: 'scanning' });
    const [scanSeq, setScanSeq] = useState(0);
    const [choice, setChoice] = useState(undefined);
    const [chosen, setChosen] = useState(undefined);
    const pickedId = useId();
    const outcomesId = useId();
    const runScan = useCallback((stale = false) => {
        setState({ phase: 'scanning' });
        void scan().then((sources) => {
            setScanSeq((prev) => {
                const next = prev + 1;
                setState({ phase: 'preview', scan: next, sources, importing: false, stale });
                return next;
            });
        }, (error) => {
            setState({ phase: 'failed', message: error instanceof Error ? error.message : String(error) });
        });
    }, [scan]);
    useEffect(() => {
        runScan(false);
    }, [runScan]);
    const safeClose = useCallback(() => {
        if (state.phase === 'preview' && state.importing)
            return;
        onClose();
    }, [onClose, state]);
    const executeImport = useCallback((picks) => {
        if (state.phase !== 'preview' || state.importing)
            return;
        const currentSources = state.sources;
        setState({ ...state, importing: true });
        void onImport(picks).then((results) => {
            if (results.every(result => result.status === 'imported')) {
                onClose();
                return;
            }
            if (results.length > 0 && results.every(result => result.status === 'skipped')) {
                runScan(true);
                return;
            }
            setState({ phase: 'done', sources: currentSources, results });
        }, (error) => {
            setState({
                phase: 'preview',
                scan: scanSeq,
                sources: currentSources,
                importing: false,
                stale: false,
                failure: error instanceof Error ? error.message : String(error),
            });
        });
    }, [onClose, onImport, runScan, scanSeq, state]);
    const frame = (body, buttons, description = '') => (_jsx(Modal, { open: true, title: t('import.action'), closeLabel: t('close'), description: description, onClose: safeClose, className: cx('dsh-mcp-import-dialog'), contentClassName: cx('dsh-mcp-dialog-body'), footer: _jsx("div", { className: cx('dsh-mcp-import-buttons'), children: buttons }), children: body }));
    const closeBtn = _jsx(Button, { variant: "outline", onClick: safeClose, children: t('close') });
    if (state.phase === 'scanning') {
        return frame(_jsxs("p", { className: cx('dsh-mcp-import-status'), role: "status", children: [_jsx(StateDot, { state: "ongoing" }), t('import.scanning')] }), _jsx(Button, { variant: "outline", onClick: safeClose, children: t('cancel') }));
    }
    if (state.phase === 'failed') {
        return frame(_jsxs("p", { className: cx('dsh-mcp-import-notice'), role: "alert", children: [t('import.scanFailed', { message: state.message }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => { runScan(false); }, children: t('retry') })] }), closeBtn);
    }
    if (state.phase === 'done') {
        const items = serversOf(state.sources);
        const byId = new Map(state.results.map(result => [result.id, result]));
        return frame(_jsx("ul", { id: outcomesId, className: cx('dsh-mcp-import-list'), children: items.map((item) => {
                const result = byId.get(item.id);
                if (result === undefined)
                    return null;
                const { mark, text } = outcomeOf(result, t);
                return (_jsxs("li", { className: cx('dsh-mcp-import-result'), children: [_jsx("span", { className: cx('dsh-mcp-import-result-mark'), children: _jsx(StateDot, { state: mark }) }), _jsxs("div", { className: cx('dsh-mcp-import-result-text'), children: [_jsx("span", { className: cx('dsh-mcp-import-result-name'), children: item.name }), _jsx("span", { className: cx('dsh-mcp-import-result-outcome'), children: text })] })] }, item.id));
            }) }), _jsx(Button, { variant: "primary", "aria-describedby": outcomesId, onClick: safeClose, children: t('import.done') }));
    }
    const items = serversOf(state.sources);
    const importable = items.filter(item => item.blocked === undefined);
    const names = importable.map(nameKey);
    const clashes = new Set(names.filter((name, index) => names.indexOf(name) !== index));
    const current = choice?.scan === state.scan
        ? choice
        : { scan: state.scan, picked: defaultPicks(items), risk: undefined };
    const picks = importable.filter(item => current.picked.has(item.id));
    const commands = picks.flatMap(item => item.command === undefined ? [] : [item.command]);
    const holder = state.sources.find(source => source.state === 'read' && source.servers.length > 0);
    const shown = chosen ?? (holder ?? state.sources[0])?.kind;
    if (shown === undefined)
        return frame(_jsx("p", { className: cx('dsh-mcp-import-empty'), children: t('import.file.empty') }), closeBtn);
    const toggleItem = (item, checked) => {
        const nextPicked = new Set(current.picked);
        if (checked) {
            for (const other of importable) {
                if (nameKey(other) === nameKey(item))
                    nextPicked.delete(other.id);
            }
            nextPicked.add(item.id);
        }
        else {
            nextPicked.delete(item.id);
        }
        setChoice({ ...current, picked: nextPicked });
    };
    const startImport = () => {
        const payload = picks.map(({ id, digest }) => ({ id, digest }));
        if (commands.length === 0)
            executeImport(payload);
        else
            setChoice({ ...current, risk: false });
    };
    const offered = importable.length > 0;
    return frame(_jsxs("div", { className: cx('dsh-mcp-import-preview'), children: [state.stale ? _jsx("p", { className: cx('dsh-mcp-import-notice'), role: "alert", children: t('import.stale') }) : null, state.failure !== undefined
                ? _jsx("p", { className: cx('dsh-mcp-import-notice'), role: "alert", children: t('import.refused', { message: state.failure }) })
                : null, _jsx("div", { className: cx('dsh-mcp-import-sources'), role: "group", "aria-label": t('import.sources'), children: state.sources.map(({ kind }) => (_jsx(Pill, { id: `${SOURCES_ID}-${kind}`, active: kind === shown, "aria-pressed": kind === shown, "aria-controls": `${SOURCES_ID}-${kind}-panel`, disabled: state.importing, onClick: () => { setChosen(kind); }, children: t(`import.source.${kind}`) }, kind))) }), _jsx("div", { className: cx('dsh-mcp-import-panels'), children: state.sources.map((source) => {
                    const hidden = source.kind !== shown;
                    return (_jsx("div", { id: `${SOURCES_ID}-${source.kind}-panel`, role: "group", "aria-labelledby": `${SOURCES_ID}-${source.kind}`, className: cx('dsh-mcp-import-panel'), "aria-hidden": hidden ? true : undefined, hidden: hidden, children: source.state !== 'read'
                            ? (_jsx("p", { className: cx('dsh-mcp-import-empty'), children: t((source.state === 'missing' ? 'import.file.missing' : `import.file.${source.reason}`), { path: source.path }) }))
                            : source.servers.length === 0
                                ? _jsx("p", { className: cx('dsh-mcp-import-empty'), children: t(source.held > 0 ? 'import.file.held' : 'import.file.empty') })
                                : groupsOf(source.servers).map(([project, groupItems]) => {
                                    const rows = groupItems.map((item) => {
                                        const tags = tagsOf(item, clashes.has(nameKey(item)), t);
                                        return (_jsxs("li", { className: cx('dsh-mcp-import-item'), children: [_jsx(Checkbox, { className: cx('dsh-mcp-import-pick'), label: item.name, checked: current.picked.has(item.id), disabled: state.importing || item.blocked !== undefined, onChange: checked => { toggleItem(item, checked); } }), tags.length > 0 ? (_jsx("span", { className: cx('dsh-mcp-import-tags'), children: tags.map(tag => (_jsx(Tooltip, { label: tag.hint, side: "top", maxWidth: 280, portal: true, openOnClick: true, children: _jsx("button", { type: "button", className: cx('dsh-mcp-import-hint'), children: _jsx(Tag, { tone: "neutral", children: tag.text }) }) }, tag.key))) })) : null] }, item.id));
                                    });
                                    if (project === undefined)
                                        return _jsx("ul", { className: cx('dsh-mcp-import-list'), children: rows }, "user");
                                    const title = t('import.project', { project: folderOf(project) });
                                    return (_jsxs("section", { className: cx('dsh-mcp-import-group'), "aria-label": title, children: [_jsx("h3", { className: cx('dsh-mcp-import-group-title'), children: title }), _jsx("ul", { className: cx('dsh-mcp-import-list'), children: rows })] }, `project:${project}`));
                                }) }, source.kind));
                }) }), _jsx(RiskConfirmation, { open: current.risk !== undefined, title: t(commands.length === 1 ? 'stdio.title' : 'import.riskTitle'), description: t('import.risk', { commands: commands.join(t('import.riskSeparator')) }), acknowledgeLabel: t(commands.length === 1 ? 'stdio.acknowledge' : 'import.acknowledge'), cancelLabel: t('cancel'), closeLabel: t('close'), confirmLabel: t('import.confirm'), acknowledged: current.risk === true, onAcknowledgedChange: risk => { setChoice({ ...current, risk }); }, onCancel: () => { setChoice({ ...current, risk: undefined }); }, onConfirm: () => {
                    setChoice({ ...current, risk: undefined });
                    executeImport(picks.map(({ id, digest }) => ({ id, digest })));
                } })] }), offered
        ? (_jsxs(_Fragment, { children: [_jsx("span", { id: pickedId, className: cx('dsh-mcp-import-picked'), children: t('import.picked', { count: String(picks.length) }) }), _jsxs("span", { className: cx('dsh-mcp-import-actions'), children: [_jsx(Button, { variant: "outline", disabled: state.importing, onClick: safeClose, children: t('cancel') }), _jsxs(Button, { variant: "primary", "aria-busy": state.importing, "aria-describedby": pickedId, disabled: state.importing || picks.length === 0, onClick: startImport, children: [state.importing ? _jsx(StateDot, { state: "ongoing" }) : null, state.importing ? t('import.importing') : t('import.confirm')] })] })] }))
        : closeBtn, offered ? t('import.intro') : '');
}
//# sourceMappingURL=ImportServersDialog.js.map