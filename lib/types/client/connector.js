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
/** The empty list a page renders until the stream delivers one. */
export const NO_CONNECTORS = { available: false };
/** A stored credential reference, alone in the field's value. */
const CREDENTIAL_VALUE = /^\$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u;
/** The `Authorization: Bearer ${credential:REF}` header the official form calls a token. */
const BEARER_VALUE = /^Bearer \$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u;
function text(value) {
    return typeof value === 'string' ? value : '';
}
function record(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value) ? value : {};
}
function integer(value) {
    return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : undefined;
}
function rowList(values) {
    return Object.entries(values).map(([key, raw]) => {
        const value = text(raw);
        const secret = CREDENTIAL_VALUE.exec(value);
        return secret === null ? { key, value, secret: false } : { key, value: '', secret: true, ref: secret[1] };
    });
}
/**
 * Read the fields of a row config.
 * @param raw - the config, or `undefined` when the official form cannot edit the row.
 * @returns the fields the panel renders; an unreadable config reads as an empty stdio server.
 */
export function connectorFields(raw) {
    const config = raw ?? {};
    const headers = record(config.headers);
    const authorization = Object.keys(headers).find(key => key.toLowerCase() === 'authorization');
    const bearer = authorization !== undefined && BEARER_VALUE.exec(text(headers[authorization])) !== null;
    const reconnect = record(config.reconnect);
    const toolCallTimeoutMs = integer(config.toolCallTimeoutMs);
    const startupTimeoutMs = integer(config.startupTimeoutMs);
    const closeTimeoutMs = integer(config.closeTimeoutMs);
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
        ...config.toolLoading === 'on-demand' ? { toolLoading: 'on-demand' } : {},
        oauth: config.oauth !== undefined,
        bearer,
    };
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
export function connectorEditable(view) {
    if (view.raw === undefined)
        return false;
    const fields = connectorFields(view.raw);
    return !fields.oauth && !fields.bearer;
}
/**
 * Tell whether the panel can remove a row.
 * @param view - the row.
 * @returns false for a row a bundle adds, which the official page also refuses.
 */
export function connectorRemovable(view) {
    return !view.inherited;
}
/**
 * Build the draft that creates or rewrites one row.
 * @param name - the server name.
 * @param fields - the transport, command or URL, and the rows to write.
 * @returns the draft `saveServer` takes; authorization is always `none`.
 */
export function connectorDraft(name, fields) {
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
    };
}
//# sourceMappingURL=connector.js.map