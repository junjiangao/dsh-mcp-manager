/**
 * Official connector-account registrations for the OAuth servers the
 * `mcp.json` scopes define.
 *
 * The official `dsh-mcp-account` bundle owns authorization: it reads a
 * registered server from `ctx.mcpManager`, runs connect, cancel, sign-out, and
 * retry through the manager, and renders the account wherever a surface asks
 * for the `connector.account` factory under the key `mcp:<server>`. This plugin
 * therefore keeps only the registration, never a second authorization path.
 *
 * A profile that composes the MCP manager without `dsh-mcp-account` has no
 * account surface: the fleet then stays empty and the panel says so instead of
 * offering an authorization it cannot run.
 */
import type { McpAccountCopy } from '@deepseek-ai/dsh-mcp-account';
/** The official registry surface this module needs, structurally typed for tests. */
export interface AccountsRegistry {
    register(registration: {
        readonly server: string;
        readonly copy: McpAccountCopy;
    }): () => void;
}
/** Keep one official account per OAuth server the files currently register. */
export declare class AccountFleet {
    private readonly accounts;
    private readonly copy;
    private readonly warn;
    private readonly live;
    private disposed;
    /**
     * @param accounts - the Host's `mcpAccounts` service, or undefined when the profile does not compose it.
     * @param copy - the plugin's text for the account section.
     * @param warn - sink for one server whose account could not be shown.
     */
    constructor(accounts: AccountsRegistry | undefined, copy: McpAccountCopy, warn: (message: string) => void);
    /** Whether this Host offers the official account surface at all. */
    get available(): boolean;
    /**
     * Reconcile one full pass over the OAuth servers that are live in the manager.
     *
     * The registration is keyed by the server name, so an entry whose
     * configuration changed keeps its account: the official surface reads the
     * server's live status and running authorization from the manager instead of
     * caching either.
     * @param names - registered server names that carry an OAuth policy.
     */
    reconcile(names: readonly string[]): void;
    /** Withdraw every account this fleet owns. */
    dispose(): void;
    private drop;
}
//# sourceMappingURL=accounts.d.ts.map