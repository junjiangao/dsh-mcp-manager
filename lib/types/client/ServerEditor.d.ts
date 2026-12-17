/**
 * The create/edit page for one MCP server, unified with the official
 * `ServerDetail` layout: back navigation, optional failure and OAuth account
 * header, single-column form, four-column key/value rows, inline validation
 * list, and bottom footer with delete, connection test, cancel, and save.
 */
import type { ReactNode } from 'react';
import type { McpLocaleKey } from './locales.ts';
import { type ServerDraft } from './draft.ts';
import type { ServerSummary } from './summary.ts';
export type EditorProbeResult = {
    readonly ok: true;
    readonly toolCount: number;
} | {
    readonly ok: false;
    readonly message: string;
};
export interface ServerEditorProps {
    /** The server being edited, or `undefined` when creating one. */
    readonly row: ServerSummary | undefined;
    readonly draft: ServerDraft;
    readonly busy: boolean;
    readonly entryWritable: boolean;
    /** Whether the profile composes the official Connectors service, so a connector row can be created. */
    readonly connectorWritable: boolean;
    readonly hasWorkspace: boolean;
    readonly hasProjectSelection: boolean;
    /** Whether this Host already has a profile-scope `mcp.json`; a missing file is not created. */
    readonly hasProfileFile?: boolean;
    readonly takenNames?: readonly string[];
    /** Official `connector.account` slot renderer, shown inline on OAuth servers. */
    readonly renderAccount?: (name: string, presentation: 'status' | 'section') => ReactNode;
    /** Run an inline connection test against the saved server. */
    readonly onProbe?: (row: ServerSummary) => Promise<EditorProbeResult>;
    /** Request removal of the edited server. */
    readonly onDelete?: (row: ServerSummary) => void;
    readonly t: (key: McpLocaleKey, params?: Record<string, unknown>) => string;
    readonly onClose: () => void;
    readonly onSave: (draft: ServerDraft) => void;
}
export declare function ServerEditor(props: ServerEditorProps): import("react").JSX.Element;
//# sourceMappingURL=ServerEditor.d.ts.map