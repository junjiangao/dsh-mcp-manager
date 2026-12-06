/** Typed browser wrapper over the authenticated Host Connection RPC channel. */
import type { Context } from '@deepseek-ai/cordis';
import { type RemoveServerRequest, type RpcError, type SetServerEnabledRequest, type Snapshot, type SnapshotRequest, type UpsertServerRequest } from '../types.ts';
export declare class McpManagerRpcError extends Error {
    readonly code: RpcError['code'];
    constructor(error: RpcError);
}
/**
 * The manager's own RPC covers exactly what no official service owns: the
 * `mcp.json` file scopes.
 *
 * Live status, restart, probe, and authorization are the official surfaces
 * (`mcpManager` and `connectorAccounts`); the official `mcp-manager` entry and
 * this plugin's own entry are edited through `ctx.configForms`. Nothing here
 * duplicates those.
 */
export interface ManagerClientApi {
    snapshot(request?: SnapshotRequest, signal?: AbortSignal): Promise<Snapshot>;
    upsertServer(request: UpsertServerRequest, signal?: AbortSignal): Promise<Snapshot>;
    removeServer(request: RemoveServerRequest, signal?: AbortSignal): Promise<Snapshot>;
    setServerEnabled(request: SetServerEnabledRequest, signal?: AbortSignal): Promise<Snapshot>;
}
export declare function createManagerApi(ctx: Context): ManagerClientApi;
//# sourceMappingURL=api.d.ts.map