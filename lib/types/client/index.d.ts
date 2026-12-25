/** Browser entry for Settings → MCP. */
import type { Context as ClientContext } from '@deepseek-ai/cordis';
import type { McpLocaleKey } from './locales.ts';
import { McpSection } from './McpSection.tsx';
declare module '@deepseek-ai/dsh-client-ui-slots/client' {
    interface LocaleNamespaceMap {
        'settings.mcpManager': McpLocaleKey;
    }
}
export declare const NS: "settings.mcpManager";
/**
 * `remote.mcpManager` carries the official live status stream, restart, and
 * probe. `configForms` carries the two official entry forms: the upstream
 * `mcp-manager` entry and this plugin's own entry. `connection` carries the
 * file-scope RPC and the Host-only OAuth operations.
 */
export declare const inject: string[];
export declare function apply(ctx: ClientContext): void;
export { McpSection };
export type { McpSectionInjected, McpSectionProps } from './McpSection.tsx';
//# sourceMappingURL=index.d.ts.map