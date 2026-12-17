/**
 * The official custom-server rows and external-tool import contract, as
 * `插件 → 连接器` (`@deepseek-ai/dsh-client-ui-connectors`) keeps them.
 *
 * The official Connectors tab lists the profile-patch rows whose plugin is
 * `@deepseek-ai/dsh-mcp-manager/server` and changes them through the
 * `connectors` Remote. This module reads that same stream, speaks that same
 * draft (including Bearer token, OAuth, and secret credential references), and
 * invokes the same `scanImports` / `importServers` Remote methods.
 */
/** The empty list a page renders until the stream delivers one. */
export const NO_CONNECTORS = { available: false };
/** A stored credential reference, alone in the field's value. */
const CREDENTIAL_VALUE = /^\$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u;
/** The `Authorization: Bearer ${credential:REF}` header the official form calls a token. */
const BEARER_VALUE = /^Bearer \$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u;
/** Name the credential reference of one server field; matches official connectors. */
export function credentialRef(server, field) {
    return `MCP_${server}_${field}`.toUpperCase().replace(/[^A-Z0-9_]/g, '_');
}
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
 * Read the fields of a row config, aligned with official `draftFromEntry`.
 * An `Authorization: Bearer ${credential:REF}` header becomes `auth: 'token'`
 * with `tokenRef`, and is stripped from `headers`.
 */
export function connectorFields(raw) {
    const config = raw ?? {};
    const headers = record(config.headers);
    const authorization = Object.keys(headers).find(key => key.toLowerCase() === 'authorization');
    const bearerMatch = authorization === undefined ? null : BEARER_VALUE.exec(text(headers[authorization]));
    const bearer = bearerMatch !== null;
    const otherHeaders = bearer
        ? Object.fromEntries(Object.entries(headers).filter(([key]) => key !== authorization))
        : headers;
    const oauthRecord = record(config.oauth);
    const hasOAuth = config.oauth !== undefined;
    const auth = bearer ? 'token' : hasOAuth ? 'oauth' : 'none';
    const reconnect = record(config.reconnect);
    const toolCallTimeoutMs = integer(config.toolCallTimeoutMs);
    const startupTimeoutMs = integer(config.startupTimeoutMs);
    const closeTimeoutMs = integer(config.closeTimeoutMs);
    const credentialKey = typeof oauthRecord.credentialKey === 'string' ? oauthRecord.credentialKey : undefined;
    return {
        transport: config.transport === 'stdio' ? 'stdio' : 'streamable-http',
        command: text(config.command),
        args: Array.isArray(config.args) ? config.args.map(text) : [],
        cwd: text(config.cwd),
        url: text(config.url),
        env: rowList(record(config.env)),
        headers: rowList(otherHeaders),
        auth,
        ...bearerMatch?.[1] === undefined ? {} : { tokenRef: bearerMatch[1] },
        clientId: text(oauthRecord.clientId),
        scope: text(oauthRecord.scope),
        ...credentialKey === undefined ? {} : { credentialKey },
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
        oauth: hasOAuth,
        bearer,
    };
}
/**
 * Tell whether the panel may rewrite a row.
 * Any row whose config is readable by the official form (including Bearer token
 * and OAuth rows) can now be edited directly through the panel.
 */
export function connectorEditable(view) {
    return view.raw !== undefined;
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
 * Build the draft that creates or rewrites one row through `connectors.saveServer`.
 */
export function connectorDraft(name, fields) {
    const auth = fields.transport === 'stdio' ? 'none' : (fields.auth ?? 'none');
    return {
        name,
        transport: fields.transport,
        url: fields.transport === 'stdio' ? '' : fields.url.trim(),
        headers: fields.transport === 'stdio' ? [] : [...fields.headers],
        command: fields.transport === 'stdio' ? fields.command.trim() : '',
        args: fields.transport === 'stdio' ? fields.args.map(arg => arg.trim()).filter(arg => arg !== '') : [],
        env: fields.transport === 'stdio' ? [...fields.env] : [],
        cwd: fields.transport === 'stdio' ? fields.cwd.trim() : '',
        auth,
        token: auth === 'token' ? (fields.token ?? '') : '',
        ...auth === 'token' && fields.tokenRef !== undefined ? { tokenRef: fields.tokenRef } : {},
        clientId: auth === 'oauth' ? (fields.clientId ?? '').trim() : '',
        scope: auth === 'oauth' ? (fields.scope ?? '').trim() : '',
    };
}
//# sourceMappingURL=connector.js.map