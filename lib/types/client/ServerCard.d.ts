/** One server row: official connector visual layout + official account section + enhanced runtime controls. */
import type { ReactNode } from 'react';
import type { McpLocaleKey } from './locales.ts';
import type { ServerSummary } from './summary.ts';
/** Everything the card may ask the page to do. */
export interface ServerCardProps {
    readonly row: ServerSummary;
    readonly t: (key: McpLocaleKey, params?: Record<string, unknown>) => string;
    readonly busy: boolean;
    readonly onToggle: (row: ServerSummary, enabled: boolean) => void;
    readonly onEdit: (row: ServerSummary) => void;
    readonly onDelete: (row: ServerSummary) => void;
    readonly onRestart: (row: ServerSummary) => void;
    readonly onProbe: (row: ServerSummary) => void;
    /**
     * The official `connector.account` factory bound to this row's server; it is
     * undefined when the profile composes no official account surface.
     */
    readonly renderAccount?: (name: string, presentation: 'status' | 'section') => ReactNode;
    readonly onToolToggle: (row: ServerSummary, tool: string, enabled: boolean) => void;
    readonly onCopy: (row: ServerSummary) => void;
}
export declare function ServerCard(props: ServerCardProps): import("react").JSX.Element;
//# sourceMappingURL=ServerCard.d.ts.map