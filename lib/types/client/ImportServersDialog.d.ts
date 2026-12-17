/**
 * Import MCP servers dialog, aligned with `@deepseek-ai/dsh-client-ui-connectors`:
 * invokes the official `connectors` Remote (`scanImports` / `importServers`) and
 * renders the same 4-source Pill switcher, project grouping, conflict/blocked
 * tags with Tooltip, local-command RiskConfirmation, and per-item outcomes.
 */
import { type ReactNode } from 'react';
import { type ImportPick, type ImportResult, type ImportSource } from './connector.ts';
import type { McpLocaleKey } from './locales.ts';
type Translate = (key: McpLocaleKey, params?: Record<string, unknown>) => string;
export interface ImportServersDialogProps {
    readonly t: Translate;
    readonly scan: () => Promise<readonly ImportSource[]>;
    readonly onImport: (picks: readonly ImportPick[]) => Promise<readonly ImportResult[]>;
    readonly onClose: () => void;
}
export declare function ImportServersDialog({ t, scan, onImport, onClose }: ImportServersDialogProps): ReactNode;
export {};
//# sourceMappingURL=ImportServersDialog.d.ts.map