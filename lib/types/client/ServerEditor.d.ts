/** The create/edit dialog for one MCP server, aligned with official connectors form UX + advanced options. */
import type { McpLocaleKey } from './locales.ts';
import { type ServerDraft } from './draft.ts';
import type { ServerSummary } from './summary.ts';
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
    readonly hasProfileFile: boolean;
    readonly takenNames?: readonly string[];
    readonly t: (key: McpLocaleKey, params?: Record<string, unknown>) => string;
    readonly onClose: () => void;
    readonly onSave: (draft: ServerDraft) => void;
}
export declare function ServerEditor(props: ServerEditorProps): import("react").JSX.Element;
//# sourceMappingURL=ServerEditor.d.ts.map