/**
 * The words the official connector-account surface shows for one server this
 * plugin's `mcp.json` scopes define.
 *
 * `ctx.mcpAccounts` adds the shared copy of `@deepseek-ai/dsh-mcp-account`
 * (status lines, buttons, notices, the "authorize in the Host's browser" hint);
 * this file supplies only the service's own text, in the two languages this
 * package ships.
 */
/** Text for a file-defined OAuth server's account section. */
export const MCP_ACCOUNT_COPY = {
    title: { en: 'MCP server authorization', zh: 'MCP 服务器授权' },
    connect: { en: 'Authorize', zh: '授权' },
    activation: {
        title: { en: 'Authorize this MCP server', zh: '授权这个 MCP 服务器' },
        body: {
            en: 'This server stays disconnected until it is authorized. The authorization page opens in the browser that started the Host.',
            zh: '该服务器在完成授权前不会连接。授权页面会在启动 Host 的浏览器中打开。',
        },
    },
    detail: {
        disconnected: { en: 'No authorization is stored for this server yet.', zh: '该服务器还没有保存授权。' },
        waitingBrowser: { en: 'Waiting for the browser to finish authorizing…', zh: '等待在浏览器中完成授权…' },
        authorizing: { en: 'Authorizing…', zh: '正在授权…' },
        connecting: { en: 'Authorizing before the first connection…', zh: '首次连接前正在授权…' },
        connected: { en: 'The stored authorization is in use for this server.', zh: '该服务器正在使用已保存的授权。' },
        rejected: { en: 'The service rejected the stored authorization. Authorize again.', zh: '服务端拒绝了已保存的授权，请重新授权。' },
        scope: {
            en: 'The stored authorization lacks a permission this server requires. Authorize again with the wider scope.',
            zh: '已保存的授权缺少该服务器需要的权限，请以更大范围重新授权。',
        },
    },
    signOut: {
        title: { en: 'Sign out of this MCP server?', zh: '退出该 MCP 服务器的授权？' },
        body: {
            en: 'The local grant is deleted and the server reconnects without it.',
            zh: '将删除本地授权，服务器会在没有授权的情况下重新连接。',
        },
    },
    notice: {
        connected: { en: 'Authorization completed.', zh: '授权已完成。' },
        signedOut: { en: 'Signed out of the MCP server.', zh: '已退出该 MCP 服务器的授权。' },
    },
};
//# sourceMappingURL=account-copy.js.map