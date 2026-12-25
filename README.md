# DSH MCP Manager

MCP control panel for DeepSeek Harness. The plugin adds a **Settings → MCP** section that manages MCP servers from three sources in one list:

- the official connector rows (the `@deepseek-ai/dsh-mcp-manager/server` rows of the profile patch), which is the same data the **Plugins → Connectors** tab shows,
- the legacy `mcp-manager.servers` config entries (`ctx.mcpManager`), and
- `mcp.json` files in the project, profile, and user scopes.

The panel shows the live status the official manager reports, embeds the official connector account for OAuth servers (connect, cancel, sign out, retry), aligns with the official Connectors tab UI and capabilities (importing MCP servers from Codex, Claude Code, Kimi Code, and ZCode, Bearer/OAuth authentication with DSH credentials, and local-command risk confirmations), and retains restart, probe, enable or disable a server, and per-agent individual MCP tool switches.

Supports DSH 0.3.x starting with `0.3.0-rc.3` and 0.4.x starting with `0.4.0-alpha.1`. See `engines.dsh` in `package.json` for the exact range.

## Installation and updates

In DSH **Plugins → Discover**, add the following market source, then find and install `@junjiangao/dsh-mcp-manager`.

```text
git+https://github.com/junjiangao/dsh-plugin-market.git
```

The market pins each release to a full Git commit. Refresh the market and select **Update** when a newer version appears. For a branch, local directory or tarball install, back up your configuration, remove the old install and reinstall from the market.

Remove the legacy `dsh-web-mcp-manager` package before migrating. The Loader entry ID is `dsh-mcp-manager`.

## How it works

The plugin owns no MCP runtime of its own. It registers each effective `mcp.json` server with the official `ctx.mcpManager`, then projects the official status stream, restart, and probe remotes into the panel. Connector rows go through the official `connectors` Remote (`watchServers`, `saveServer`, `removeServer`, `setServerEnabled`), so a server added here appears on the Plugins → Connectors tab at once, and every edit uses the official schema, revision fencing, credential store, and persistence.

The legacy `mcp-manager.servers` entries still go through the shared `ctx.configForms` form (namespace `mcp-manager`), but only this panel lists them: the official Connectors tab lists profile rows, not entry-layer servers. New servers are connector rows by default.

Authorization on a connector row (token or OAuth) is never written here. A row created here carries none; a row that holds one, or that a bundle adds (`inherited`), is shown read-only but still switchable, and is edited on the official page.

Deviations from the official client surface, both documented in code:

- **OAuth** is not implemented here: the Host registers each file server that carries an `oauth` policy with the official `ctx.mcpAccounts`, and the panel renders the official `connector.account` factory (`mcp:<server>`). Connect, cancel, sign-out, and retry all run through `connectorAccounts` and the official manager, so this plugin owns no authorization state. A profile that composes no `dsh-mcp-account` shows that the surface is unavailable instead.
- **Per-tool disable** is stored in this plugin's own volatile entry config (`disabledTools`), enforced with a `tools.guard` and per-agent `tools.restrict`; it does not modify the official entry.

## File sources

One name resolves to the highest-precedence definition; the rest are shown as *shadowed* rather than dropped.

| Scope | Path | Notes |
|---|---|---|
| project | `<workspace>/.dsh/mcp.json` | selected from the workspace registry; the Host refuses any path outside a registered root |
| project (compat) | `<workspace>/.mcp.json` | Claude Code's file, read-only, ranks below the project file |
| profile | `~/.dsh/profiles/<profile>/mcp.json` | default target for a new server |
| user | `~/.dsh/mcp.json` | honours `$DSH_HOME` |

The file format is the ecosystem format, so the same files work in other MCP clients:

```json
{
  "mcpServers": {
    "github": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_TOKEN": "${env:GITHUB_TOKEN}" },
      "sensitive": { "env": ["GITHUB_TOKEN"] }
    },
    "web": { "type": "http", "url": "https://example.com/mcp" }
  }
}
```

- `stdio` and `streamable-http` are supported; `sse` is refused with a clear message.
- `${env:NAME}`, `${NAME}`, and `${NAME:-fallback}` expand only on the way into `dsh-mcp-client`; the panel never receives the value and the file keeps the template. `${credential:mcp-client/<id>}` stays intact for the official credentials service.
- Secrets are masked by name or by the `sensitive` list; an unchanged masked row is written back as a keep marker instead of a value.
- Writes take the cross-process lock and commit through an atomic rename at mode `0600`. A file with invalid JSON refuses the write instead of being overwritten.
- Files are watched, so editing one in an editor reconciles the running registrations.

## Verification

```sh
pnpm test                    # 16 suites, 115 tests
pnpm typecheck
pnpm build
pnpm check:compat            # installed dsh, or pass a version
pnpm preview                 # self-contained UI preview in preview/mcp-panel-preview.html
```

`pnpm preview` renders the real panel components over fixed fixture data; it is a review page, not a running Host.

## Known limits

- The panel cannot test a real MCP connection without the Host runtime; use **Probe** in a live profile.
- OAuth is the official connector-account surface; the panel embeds it and never runs an authorization of its own.
- A visual cross-client file (`.mcp.json`) is readable but never written.
- Values inherited from an older entry-layer `Config.servers` are not migrated; move them to `mcp.json` or re-add them to the official entry.
