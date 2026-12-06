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

import type { McpAccountCopy } from '@deepseek-ai/dsh-mcp-account'

/** The official registry surface this module needs, structurally typed for tests. */
export interface AccountsRegistry {
  register(registration: { readonly server: string; readonly copy: McpAccountCopy }): () => void
}

/** Keep one official account per OAuth server the files currently register. */
export class AccountFleet {
  private readonly live = new Map<string, () => void>()
  private disposed = false

  /**
   * @param accounts - the Host's `mcpAccounts` service, or undefined when the profile does not compose it.
   * @param copy - the plugin's text for the account section.
   * @param warn - sink for one server whose account could not be shown.
   */
  constructor(
    private readonly accounts: AccountsRegistry | undefined,
    private readonly copy: McpAccountCopy,
    private readonly warn: (message: string) => void,
  ) {}

  /** Whether this Host offers the official account surface at all. */
  get available(): boolean {
    return this.accounts !== undefined
  }

  /**
   * Reconcile one full pass over the OAuth servers that are live in the manager.
   *
   * The registration is keyed by the server name, so an entry whose
   * configuration changed keeps its account: the official surface reads the
   * server's live status and running authorization from the manager instead of
   * caching either.
   * @param names - registered server names that carry an OAuth policy.
   */
  reconcile(names: readonly string[]): void {
    if (this.disposed) return
    const wanted = new Set(names)
    for (const [name, dispose] of [...this.live]) if (!wanted.has(name)) this.drop(name, dispose)
    const accounts = this.accounts
    if (accounts === undefined) return
    for (const name of wanted) {
      if (this.live.has(name)) continue
      try {
        this.live.set(name, accounts.register({ server: name, copy: this.copy }))
      } catch (error) {
        this.warn(`dsh-mcp-manager: could not show the official account for MCP server ${JSON.stringify(name)}: ${messageOf(error)}`)
      }
    }
  }

  /** Withdraw every account this fleet owns. */
  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    for (const [name, dispose] of [...this.live]) this.drop(name, dispose)
  }

  private drop(name: string, dispose: () => void): void {
    this.live.delete(name)
    try {
      dispose()
    } catch {
      // The registry already withdrew the account; a throwing disposer must not
      // stop the rest of the reconcile.
    }
  }
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
