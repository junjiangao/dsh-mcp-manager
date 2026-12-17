window.__ModuleLoader__.load({
	id: "@junjiangao/dsh-mcp-manager",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		//#region lib/types/client/locales.js
		/** Settings → MCP dictionary. The Host sends only keys; every string lives here. */
		const zh = {
			title: "MCP 服务",
			subtitle: "统一管理官方 mcp-manager 配置条目与各作用域的 mcp.json。",
			count: "{count} 个服务",
			add: "新增服务",
			refresh: "刷新",
			refreshing: "刷新中…",
			close: "关闭",
			cancel: "取消",
			save: "保存",
			saving: "保存中…",
			delete: "删除",
			edit: "编辑",
			more: "更多操作",
			back: "返回",
			none: "无",
			unknown: "未知",
			retry: "重试",
			loading: "加载中…",
			copied: "已复制",
			copyJson: "复制 JSON",
			"summary.connected": "{count} 已连接",
			"summary.busy": "{count} 连接中",
			"summary.attention": "{count} 需处理",
			"summary.disabled": "{count} 已停用",
			"filter.search": "搜索服务",
			"filter.searchPlaceholder": "名称、命令、URL 或工具",
			"filter.source": "来源",
			"filter.status": "状态",
			"filter.all": "全部",
			"filter.attention": "需处理",
			"source.connector": "官方连接器",
			"source.entry": "配置条目",
			"source.file": "mcp.json",
			"status.connected": "已连接",
			"status.connecting": "连接中",
			"status.reconnecting": "重连中",
			"status.waitingCredentials": "缺少凭据",
			"status.waitingAuthorization": "等待授权",
			"status.failed": "连接失败",
			"status.disabled": "已停用",
			"status.closed": "已关闭",
			"status.unknown": "等待状态",
			"status.cleanup": "清理未完成",
			"detail.connected": "{count} 个工具 · 最近连接于 {time}",
			"detail.connecting": "第 {attempt} 次尝试",
			"detail.reconnecting": "第 {attempt}/{max} 次 · {time} 后重试",
			"detail.waitingCredentials": "{error}",
			"detail.waitingAuthorization": "需要 OAuth 授权：{reason}",
			"detail.failed": "{reason}",
			"detail.cleanup": "实例未能确认关闭，重启 DSH 可重新接管。",
			"reason.gaveUp": "重连次数已达上限",
			"reason.reconnectDisabled": "已关闭自动重连",
			"reason.unclosed": "上一代实例未能确认关闭",
			"reason.load": "插件加载失败：{error}",
			"authReason.missing": "尚未授权",
			"authReason.expired": "授权已过期",
			"authReason.binding": "授权与当前配置不匹配",
			"authReason.rejected": "服务器拒绝了授权",
			"authReason.scope": "授权范围不足",
			"registration.registered": "已注册",
			"registration.disabled": "已停用（不注册）",
			"registration.missingEnv": "缺少环境变量：{names}",
			"registration.invalid": "配置无效：{error}",
			"registration.conflict": "名称已被配置条目占用",
			"registration.error": "注册失败：{error}",
			"scope.project": "项目",
			"scope.profile": "配置级",
			"scope.user": "用户级",
			"scope.connector": "官方连接器",
			"scope.entry": "配置条目",
			"scope.compat": "兼容文件",
			"action.restart": "重启",
			"action.probe": "探测",
			"action.viewTools": "查看工具",
			"action.copyJson": "复制 JSON",
			"action.enable": "启用",
			"action.disable": "停用",
			"notice.restarted": "已请求重启 {name}",
			"notice.saved": "已保存 {name}",
			"notice.deleted": "已删除 {name}",
			"notice.enabled": "已启用 {name}",
			"notice.disabled": "已停用 {name}",
			"notice.probeOk": "{name} 探测成功",
			"notice.probeFailed": "{name} 探测失败",
			"notice.copied": "已复制到剪贴板",
			"notice.copyFailed": "复制失败，请手动选择文本",
			"notice.failed": "操作失败：{message}",
			"confirm.deleteTitle": "删除 MCP 服务",
			"confirm.deleteDescription": "将从其所在的 mcp.json 中删除「{name}」，并立刻撤销注册与其工具。此操作不可撤销。",
			"confirm.acknowledge": "我已了解影响",
			"confirm.cancel": "取消",
			"confirm.delete": "删除服务",
			"card.stdio": "stdio",
			"card.http": "streamable-http",
			"card.command": "命令",
			"card.url": "URL",
			"card.args": "参数",
			"card.cwd": "工作目录",
			"card.env": "环境变量",
			"card.headers": "请求头",
			"card.tools": "工具",
			"card.toolCount": "{count} 个工具",
			"card.noTools": "当前没有已注册的工具",
			"card.onDemand": "按需加载：工具进入上下文前不会出现在列表里，可在探测中查看服务器声明。",
			"card.timeouts": "启动 {startup} ms · 关闭 {close} ms · 调用 {call} ms",
			"card.reconnect": "重连：{initial}→{max} ms，最多 {attempts} 次",
			"card.reconnectOff": "重连：关闭",
			"card.oauth": "OAuth",
			"card.readonly": "只读文件",
			"card.account": "官方 MCP 授权",
			"card.accountsUnavailable": "当前 profile 未启用官方账号能力（dsh-mcp-account），无法在此完成授权。",
			"editor.noProfileFile": "配置级 mcp.json 不存在；新建请选项目或用户级",
			"sources.profileLegacy": "配置级文件仅保留给已有配置；新建服务请用项目级或官方配置条目。",
			"card.shadowed": "被 {scopes} 中的同名定义覆盖",
			"card.path": "来源文件",
			"card.disabledTools": "{count} 个工具已禁用",
			"card.entryHint": "旧式配置条目（mcp-manager.servers），只在面板可见；「插件 → 连接器」不列它。",
			"card.connectorHint": "官方连接器行，与「插件 → 连接器」同一份数据，两边实时同步。",
			"card.connectorReadonly": "该行带令牌或 OAuth 授权，请到「插件 → 连接器」编辑。",
			"card.toolPolicy": "工具策略",
			"tool.search": "搜索工具",
			"tool.parameters": "参数 schema",
			"tool.enable": "启用工具",
			"tool.disable": "禁用工具",
			"editor.new": "添加 MCP 服务器",
			"editor.edit": "编辑 {name}",
			"editor.backToList": "返回 {title}",
			"editor.probe": "测试连接",
			"editor.probing": "正在测试…",
			"editor.probePassed": "连接成功，共 {count} 个工具",
			"editor.probeFailed": "测试失败：{message}",
			"editor.target": "写入位置",
			"editor.targetEntry": "官方配置条目（推荐）",
			"editor.targetProject": "项目级 .dsh/mcp.json",
			"editor.targetProfile": "配置级 mcp.json",
			"editor.targetUser": "用户级 mcp.json",
			"editor.targetConnector": "官方连接器行（推荐）",
			"editor.targetHintConnector": "写入 profile 行 mcp-server-<name>，「插件 → 连接器」立即能看到并管理。",
			"editor.noConnectorWrite": "此 DSH 没有官方连接器服务，无法创建官方行，请改用 mcp.json。",
			"editor.connectorAuthHint": "面板创建的服务器不带授权；令牌或 OAuth 请到「插件 → 连接器」配置。",
			"editor.connectorRenameHint": "官方行不能改名（官方保存会拒绝）；改名请新建一行再删掉旧行。",
			"editor.connectorAdvancedHint": "超时、重连和工具加载策略由官方连接器表单维护，面板保存时保持不变。",
			"editor.targetHintEntry": "写入 mcp-manager 的 servers（旧式条目），只有本面板可见，官方连接器页不列它。",
			"editor.targetHintFile": "写入文件，与其它 MCP 客户端共享；注册由本插件负责。",
			"editor.name": "名称",
			"editor.nameHint": "字母、数字、下划线和减号，最多 32 个字符；也是工具命名空间。",
			"editor.transport": "连接方式",
			"editor.command": "启动命令",
			"editor.args": "参数",
			"editor.addArg": "添加参数",
			"editor.removeArg": "删除参数",
			"editor.cwd": "工作目录（可选）",
			"editor.url": "URL",
			"editor.env": "环境变量",
			"editor.headers": "请求头",
			"editor.addRow": "添加一行",
			"editor.removeRow": "删除这一行",
			"editor.keyPlaceholder": "名称",
			"editor.valuePlaceholder": "值",
			"editor.secret": "作为密钥",
			"editor.secretKept": "已保存，留空则不变",
			"editor.secretHint": "已保存的敏感值不会回显；留空保存时保持原值。",
			"editor.templated": "环境模板",
			"editor.credentialTemplate": "凭据模板，由 dsh 解析",
			"editor.advanced": "高级选项",
			"editor.startupTimeout": "启动超时（毫秒）",
			"editor.closeTimeout": "关闭超时（毫秒）",
			"editor.toolCallTimeout": "工具调用超时（毫秒）",
			"editor.reconnect": "自动重连",
			"editor.reconnectEnabled": "启用自动重连",
			"editor.initialDelay": "首次延迟（毫秒）",
			"editor.maxDelay": "最大延迟（毫秒）",
			"editor.maxAttempts": "最大次数",
			"editor.toolLoading": "工具加载",
			"editor.eager": "全部加载",
			"editor.onDemand": "按需加载",
			"editor.onDemandHint": "按需加载只注册一个加载器，模型需要时再取工具目录。",
			"editor.oauth": "OAuth 授权",
			"editor.oauthAdd": "配置 OAuth",
			"editor.oauthRemove": "移除 OAuth",
			"editor.credentialKey": "凭据键",
			"editor.clientId": "Client ID（可选）",
			"editor.scope": "Scope（可选）",
			"editor.requestTimeout": "请求超时（毫秒）",
			"editor.authorizationTimeout": "授权超时（毫秒）",
			"editor.oauthHint": "凭据值由 dsh 的凭据存储保存；此处只保留引用。",
			"editor.invalid.required": "必填",
			"editor.invalid.name": "名称必须匹配 [-A-Za-z0-9_]{1,32}",
			"editor.invalid.command": "stdio 服务必须填写命令",
			"editor.invalid.url": "请输入 http(s) URL",
			"editor.invalid.timeout": "请输入 1 到 2147483647 之间的整数",
			"editor.invalid.envKey": "环境变量/请求头名称不能为空",
			"editor.invalid.credential": "凭据模板必须独占整个值",
			"editor.conflict": "保存被拒绝：配置已在别处修改",
			"editor.conflictHint": "面板已重新读取最新配置，请核对后再次保存。",
			"editor.noWorkspace": "还没有可用的项目工作区",
			"editor.noProject": "先选择项目，才能写入项目级 mcp.json。",
			"editor.noEntryWrite": "官方 mcp-manager 不可用：无法写入配置条目，请改用 mcp.json。",
			"probe.title": "探测 {name}",
			"probe.running": "正在连接并读取工具目录…",
			"probe.success": "探测成功",
			"probe.failure": "探测失败",
			"probe.stage": "阶段",
			"probe.duration": "耗时",
			"probe.server": "服务器",
			"probe.tools": "声明的工具",
			"probe.truncated": "工具列表已截断",
			"probe.closeConfirmed": "连接已确认关闭",
			"probe.cleanupError": "清理异常：{error}",
			"probe.again": "再次探测",
			"probe.done": "完成",
			"probe.stageConnect": "连接",
			"probe.stageList": "列举工具",
			"probe.empty": "服务器没有声明任何工具",
			"sources.title": "文件来源",
			"sources.hint": "同名服务按项目 → 配置级 → 用户级顺序生效；上层定义会覆盖下层。",
			"sources.writable": "可写",
			"sources.readonly": "只读",
			"sources.missing": "文件尚未创建",
			"sources.count": "{count} 个服务",
			"sources.problems": "{count} 个条目无效",
			"sources.compat": "兼容文件",
			"sources.error": "读取失败：{error}",
			"sources.open": "查看",
			"empty.title": "还没有 MCP 服务",
			"empty.description": "新增一个服务，或把现有 MCP 客户端的 mcpServers 配置放进 ~/.dsh/mcp.json。",
			"empty.action": "新增第一个服务",
			"error.snapshot": "读取 MCP 配置失败：{message}",
			"error.stream": "服务状态流已断开，正在等待重连…",
			"error.upstream": "官方 mcp-manager 表单不可用，配置条目暂不可编辑。",
			"error.connectors": "官方连接器服务不可用，无法修改官方行。",
			"error.importUnavailable": "官方连接器服务不可用，无法导入外部 MCP 服务器。",
			"card.settings": "设置",
			"card.unreadable": "无法识别的条目",
			"card.failed": "未能启动：{message}",
			"editor.auth": "认证",
			"editor.authNone": "无",
			"editor.authToken": "Bearer 令牌",
			"editor.authOAuth": "OAuth",
			"editor.token": "令牌",
			"editor.stdio": "本地命令",
			"editor.remote": "URL",
			"editor.addEnv": "添加环境变量",
			"editor.addHeader": "添加请求头",
			"editor.storedSecret": "已保存，留空则不变",
			"editor.invalid.nameTaken": "该名称或凭据前缀已被其他服务器占用",
			"editor.invalid.nameOAuth": "使用默认 OAuth 凭据键时，名称只能包含小写字母、数字和减号，并以字母开头",
			"editor.invalid.token": "Bearer 认证需要填写令牌",
			"editor.invalid.rowDuplicate": "存在重复的键名或凭据引用冲突",
			"editor.invalid.rowReserved": "不能使用保留键名 __jsExpr",
			"editor.invalid.authorizationHeader": "启用 Bearer 或 OAuth 认证时，请勿在请求头中重复填写 Authorization",
			"stdio.title": "运行本地命令？",
			"stdio.body": "保存后将在这台电脑上以当前用户权限运行「{command}」，不经过沙箱。",
			"stdio.enableBody": "开启后将在这台电脑上以当前用户权限运行「{command}」，不经过沙箱。",
			"stdio.acknowledge": "我了解该命令以用户权限运行，不经过沙箱",
			"stdio.confirm": "保存并运行",
			"stdio.enableConfirm": "开启并运行",
			"import.action": "导入 MCP 服务器",
			"import.intro": "只导入名称与 URL（或命令与参数）；请求头、令牌、OAuth 和环境变量请在导入后编辑设置。",
			"import.sources": "导入来源",
			"import.source.codex": "Codex",
			"import.source.claude-code": "Claude Code",
			"import.source.kimi-code": "Kimi Code",
			"import.source.zcode": "ZCode",
			"import.scanning": "正在扫描配置文件…",
			"import.scanFailed": "扫描失败：{message}",
			"import.stale": "配置在预览后发生变化，已重新读取列表。",
			"import.refused": "导入被拒绝：{message}",
			"import.file.missing": "未找到配置文件：{path}",
			"import.file.access": "无法读取配置文件：{path}",
			"import.file.syntax": "配置文件格式无法解析：{path}",
			"import.file.empty": "文件中没有可导入的 MCP 服务器。",
			"import.file.held": "该文件中的 MCP 服务器都已导入。",
			"import.project": "项目：{project}",
			"import.picked": "已选 {count} 项",
			"import.confirm": "导入",
			"import.importing": "正在导入…",
			"import.done": "完成",
			"import.tag.nameTaken": "名称冲突",
			"import.tag.blocked": "无法导入",
			"import.tag.disabled": "原工具已停用",
			"import.tag.sameName": "存在同名",
			"import.disabled": "该服务器在原工具中处于停用状态，导入后将自动开启。",
			"import.sameName": "多个来源中存在同名服务器，最多同时选中一个。",
			"import.blocked.app-entry": "原应用内置条目，无法导入。",
			"import.blocked.template": "命令、参数、工作目录或 URL 包含 ${…} 表达式，无法直接导入。",
			"import.blocked.directory": "该项目目录不存在。",
			"import.blocked.transport": "不支持的传输方式：{detail}",
			"import.blocked.environment": "非本地环境：{detail}",
			"import.blocked.entry": "条目字段无法读取：{detail}",
			"import.blocked.name-taken": "名称已被现有服务器「{detail}」占用。",
			"import.blocked.draft": "服务器配置不符合表单要求：",
			"import.outcome.imported": "已导入",
			"import.outcome.skipped": "未导入（配置已变化或名称冲突）",
			"import.outcome.failed": "未完成：{message}",
			"import.riskTitle": "运行本地命令？",
			"import.risk": "以下本地命令将在导入后以当前用户权限运行，不经过沙箱：\n{commands}",
			"import.riskSeparator": "\n",
			"import.acknowledge": "我了解这些命令以用户权限运行，不经过沙箱",
			"error.write": "保存失败：{message}",
			"loading.servers": "正在读取 MCP 配置…",
			"loading.tools": "正在读取工具…",
			"panel.toolsNote": "工具开关仅影响本插件对模型的暴露；服务器仍会保持连接。",
			"panel.entryUnavailable": "未检测到官方 mcp-manager 配置，配置条目只读。",
			"panel.scopeNote": "项目级服务只在该工作区生效。"
		};
		const en = {
			title: "MCP servers",
			subtitle: "One place for the official mcp-manager entries and every mcp.json scope.",
			count: "{count} servers",
			add: "Add server",
			refresh: "Refresh",
			refreshing: "Refreshing…",
			close: "Close",
			cancel: "Cancel",
			save: "Save",
			saving: "Saving…",
			delete: "Delete",
			edit: "Edit",
			more: "More actions",
			back: "Back",
			none: "None",
			unknown: "Unknown",
			retry: "Retry",
			loading: "Loading…",
			copied: "Copied",
			copyJson: "Copy JSON",
			"summary.connected": "{count} connected",
			"summary.busy": "{count} connecting",
			"summary.attention": "{count} need attention",
			"summary.disabled": "{count} disabled",
			"filter.search": "Search servers",
			"filter.searchPlaceholder": "Name, command, URL, or tool",
			"filter.source": "Source",
			"filter.status": "Status",
			"filter.all": "All",
			"filter.attention": "Needs attention",
			"source.connector": "Connectors",
			"source.entry": "Config entry",
			"source.file": "mcp.json",
			"status.connected": "Connected",
			"status.connecting": "Connecting",
			"status.reconnecting": "Reconnecting",
			"status.waitingCredentials": "Missing credentials",
			"status.waitingAuthorization": "Waiting for authorization",
			"status.failed": "Failed",
			"status.disabled": "Disabled",
			"status.closed": "Closed",
			"status.unknown": "Waiting for status",
			"status.cleanup": "Cleanup incomplete",
			"detail.connected": "{count} tools · connected {time}",
			"detail.connecting": "Attempt {attempt}",
			"detail.reconnecting": "Attempt {attempt}/{max} · retrying in {time}",
			"detail.waitingCredentials": "{error}",
			"detail.waitingAuthorization": "OAuth required: {reason}",
			"detail.failed": "{reason}",
			"detail.cleanup": "The previous instance did not confirm closure; restart DSH to take it over again.",
			"reason.gaveUp": "Reconnect attempts exhausted",
			"reason.reconnectDisabled": "Automatic reconnect is off",
			"reason.unclosed": "The previous generation did not confirm closure",
			"reason.load": "Plugin activation failed: {error}",
			"authReason.missing": "not authorized yet",
			"authReason.expired": "authorization expired",
			"authReason.binding": "authorization no longer matches the configuration",
			"authReason.rejected": "the server rejected the authorization",
			"authReason.scope": "insufficient scope",
			"registration.registered": "Registered",
			"registration.disabled": "Disabled (not registered)",
			"registration.missingEnv": "Missing environment: {names}",
			"registration.invalid": "Invalid configuration: {error}",
			"registration.conflict": "The name is already taken by a config entry",
			"registration.error": "Registration failed: {error}",
			"scope.project": "Project",
			"scope.profile": "Profile",
			"scope.user": "User",
			"scope.connector": "Connectors",
			"scope.entry": "Config entry",
			"scope.compat": "Compat file",
			"action.restart": "Restart",
			"action.probe": "Probe",
			"action.viewTools": "View tools",
			"action.copyJson": "Copy JSON",
			"action.enable": "Enable",
			"action.disable": "Disable",
			"notice.restarted": "Restart requested for {name}",
			"notice.saved": "Saved {name}",
			"notice.deleted": "Deleted {name}",
			"notice.enabled": "Enabled {name}",
			"notice.disabled": "Disabled {name}",
			"notice.probeOk": "Probe of {name} succeeded",
			"notice.probeFailed": "Probe of {name} failed",
			"notice.copied": "Copied to clipboard",
			"notice.copyFailed": "Copy failed; select the text manually",
			"notice.failed": "Operation failed: {message}",
			"confirm.deleteTitle": "Delete MCP server",
			"confirm.deleteDescription": "Removes \"{name}\" from its mcp.json and immediately withdraws its registration and tools. This cannot be undone.",
			"confirm.acknowledge": "I understand the impact",
			"confirm.cancel": "Cancel",
			"confirm.delete": "Delete server",
			"card.stdio": "stdio",
			"card.http": "streamable-http",
			"card.command": "Command",
			"card.url": "URL",
			"card.args": "Arguments",
			"card.cwd": "Working directory",
			"card.env": "Environment",
			"card.headers": "Headers",
			"card.tools": "Tools",
			"card.toolCount": "{count} tools",
			"card.noTools": "No registered tools right now",
			"card.onDemand": "On demand: tools stay out of the list until an agent loads them; probe the server to see what it advertises.",
			"card.timeouts": "Startup {startup} ms · Close {close} ms · Call {call} ms",
			"card.reconnect": "Reconnect: {initial}→{max} ms, {attempts} attempts",
			"card.reconnectOff": "Reconnect: off",
			"card.oauth": "OAuth",
			"card.readonly": "Read-only file",
			"card.account": "Official MCP authorization",
			"card.accountsUnavailable": "This profile composes no official account surface (dsh-mcp-account), so authorization cannot run here.",
			"editor.noProfileFile": "No profile mcp.json exists; create new servers at the project or user scope",
			"sources.profileLegacy": "The profile file is kept for existing servers only; new servers belong in the project scope or the official entries.",
			"card.shadowed": "Shadowed by a definition in {scopes}",
			"card.path": "Source file",
			"card.disabledTools": "{count} tools disabled",
			"card.entryHint": "Legacy config entry in mcp-manager.servers: only this panel lists it, and the Plugins → Connectors tab does not.",
			"card.connectorHint": "Official connector row: the same row the Plugins → Connectors tab lists, kept in sync both ways.",
			"card.connectorReadonly": "This row holds a token or OAuth grant; edit it on the Plugins → Connectors tab.",
			"card.toolPolicy": "Tool policy",
			"tool.search": "Search tools",
			"tool.parameters": "Parameter schema",
			"tool.enable": "Enable tool",
			"tool.disable": "Disable tool",
			"editor.new": "Add an MCP server",
			"editor.edit": "Edit {name}",
			"editor.backToList": "Back to {title}",
			"editor.probe": "Test connection",
			"editor.probing": "Testing…",
			"editor.probePassed": "Connected, {count} tools",
			"editor.probeFailed": "Test failed: {message}",
			"editor.target": "Write to",
			"editor.targetEntry": "Official config entry (recommended)",
			"editor.targetProject": "Project .dsh/mcp.json",
			"editor.targetProfile": "Profile mcp.json",
			"editor.targetUser": "User mcp.json",
			"editor.targetConnector": "Connector row (recommended)",
			"editor.targetHintConnector": "Writes the profile row mcp-server-<name>, which the Plugins → Connectors tab shows and manages at once.",
			"editor.noConnectorWrite": "This DSH composes no official Connectors service, so a connector row cannot be created. Use mcp.json instead.",
			"editor.connectorAuthHint": "A server created here carries no authorization; configure its token or OAuth grant on the Plugins → Connectors tab.",
			"editor.connectorRenameHint": "A connector row cannot be renamed: the official save refuses it. Create the new row and remove the old one.",
			"editor.connectorAdvancedHint": "The official connector form keeps the timeouts, reconnect policy, and tool loading of the row; a save here leaves them unchanged.",
			"editor.targetHintEntry": "Stored in mcp-manager.servers (a legacy entry): only this panel lists it, and the official Connectors tab does not.",
			"editor.targetHintFile": "Stored in a file shared with other MCP clients; this plugin keeps the registration.",
			"editor.name": "Name",
			"editor.nameHint": "Letters, digits, underscore, and dash, up to 32 characters; also the tool namespace.",
			"editor.transport": "Connection",
			"editor.command": "Launch command",
			"editor.args": "Arguments",
			"editor.addArg": "Add argument",
			"editor.removeArg": "Remove argument",
			"editor.cwd": "Working directory (optional)",
			"editor.url": "URL",
			"editor.env": "Environment variables",
			"editor.headers": "Headers",
			"editor.addRow": "Add row",
			"editor.removeRow": "Remove row",
			"editor.keyPlaceholder": "Name",
			"editor.valuePlaceholder": "Value",
			"editor.secret": "Secret",
			"editor.secretKept": "Saved; leave empty to keep it",
			"editor.secretHint": "Saved secrets are never shown; leave a field empty to keep its value.",
			"editor.templated": "Environment template",
			"editor.credentialTemplate": "Credential template, resolved by dsh",
			"editor.advanced": "Advanced",
			"editor.startupTimeout": "Startup timeout (ms)",
			"editor.closeTimeout": "Close timeout (ms)",
			"editor.toolCallTimeout": "Tool call timeout (ms)",
			"editor.reconnect": "Automatic reconnect",
			"editor.reconnectEnabled": "Enable automatic reconnect",
			"editor.initialDelay": "First delay (ms)",
			"editor.maxDelay": "Max delay (ms)",
			"editor.maxAttempts": "Max attempts",
			"editor.toolLoading": "Tool loading",
			"editor.eager": "Eager",
			"editor.onDemand": "On demand",
			"editor.onDemandHint": "On demand registers only a loader; the model fetches the catalogue when it needs it.",
			"editor.oauth": "OAuth",
			"editor.oauthAdd": "Configure OAuth",
			"editor.oauthRemove": "Remove OAuth",
			"editor.credentialKey": "Credential key",
			"editor.clientId": "Client ID (optional)",
			"editor.scope": "Scope (optional)",
			"editor.requestTimeout": "Request timeout (ms)",
			"editor.authorizationTimeout": "Authorization timeout (ms)",
			"editor.oauthHint": "The credential value lives in dsh credentials; only the reference is stored here.",
			"editor.invalid.required": "Required",
			"editor.invalid.name": "Name must match [-A-Za-z0-9_]{1,32}",
			"editor.invalid.command": "A stdio server needs a command",
			"editor.invalid.url": "Enter an http(s) URL",
			"editor.invalid.timeout": "Enter an integer from 1 to 2147483647",
			"editor.invalid.envKey": "Environment/header names must not be empty",
			"editor.invalid.credential": "A credential template must be the whole value",
			"editor.conflict": "Save rejected: the configuration changed elsewhere",
			"editor.conflictHint": "The panel re-read the latest configuration; review it and save again.",
			"editor.noWorkspace": "No project workspace is available yet",
			"editor.noProject": "Select a project before choosing a project-level mcp.json.",
			"editor.noEntryWrite": "The official mcp-manager is unavailable: config entries cannot be written. Use mcp.json instead.",
			"probe.title": "Probe {name}",
			"probe.running": "Connecting and reading the tool catalogue…",
			"probe.success": "Probe succeeded",
			"probe.failure": "Probe failed",
			"probe.stage": "Stage",
			"probe.duration": "Duration",
			"probe.server": "Server",
			"probe.tools": "Advertised tools",
			"probe.truncated": "Tool list truncated",
			"probe.closeConfirmed": "Transport closure confirmed",
			"probe.cleanupError": "Cleanup error: {error}",
			"probe.again": "Probe again",
			"probe.done": "Done",
			"probe.stageConnect": "Connect",
			"probe.stageList": "List tools",
			"probe.empty": "The server advertised no tools",
			"sources.title": "File sources",
			"sources.hint": "Same-name servers resolve project → profile → user; a higher scope shadows the lower ones.",
			"sources.writable": "Writable",
			"sources.readonly": "Read-only",
			"sources.missing": "Not created yet",
			"sources.count": "{count} servers",
			"sources.problems": "{count} invalid entries",
			"sources.compat": "Compat file",
			"sources.error": "Read failed: {error}",
			"sources.open": "View",
			"empty.title": "No MCP servers yet",
			"empty.description": "Add a server, or put an existing client's mcpServers map into ~/.dsh/mcp.json.",
			"empty.action": "Add the first server",
			"error.snapshot": "Could not read the MCP configuration: {message}",
			"error.stream": "The server status stream is disconnected; waiting to reconnect…",
			"error.upstream": "The official mcp-manager form is unavailable, so config entries cannot be edited.",
			"error.connectors": "The official Connectors service is unavailable, so connector rows cannot be changed.",
			"error.write": "Save failed: {message}",
			"loading.servers": "Reading the MCP configuration…",
			"loading.tools": "Reading tools…",
			"panel.toolsNote": "A tool switch only changes what this plugin exposes to the model; the server stays connected.",
			"panel.entryUnavailable": "No official mcp-manager configuration detected; config entries are read-only.",
			"panel.scopeNote": "A project-level server only applies inside that workspace.",
			"error.importUnavailable": "Official Connectors service is unavailable; cannot import external MCP servers.",
			"card.settings": "Settings",
			"card.unreadable": "Unrecognized entry",
			"card.failed": "Failed to start: {message}",
			"editor.auth": "Authentication",
			"editor.authNone": "None",
			"editor.authToken": "Bearer token",
			"editor.authOAuth": "OAuth",
			"editor.token": "Token",
			"editor.stdio": "Local command",
			"editor.remote": "URL",
			"editor.addEnv": "Add environment variable",
			"editor.addHeader": "Add header",
			"editor.storedSecret": "Saved; leave empty to keep it",
			"editor.invalid.nameTaken": "Name or credential prefix is already used by another server",
			"editor.invalid.nameOAuth": "With default OAuth credential key, name must start with a lowercase letter and use only lowercase letters, digits, and hyphens",
			"editor.invalid.token": "Bearer authentication requires a token",
			"editor.invalid.rowDuplicate": "Duplicate key or colliding credential reference",
			"editor.invalid.rowReserved": "Reserved key __jsExpr is not allowed",
			"editor.invalid.authorizationHeader": "Remove custom Authorization header when using Bearer or OAuth authentication",
			"stdio.title": "Run local command?",
			"stdio.body": "Saving will run \"{command}\" on this computer with your user privileges and without a sandbox.",
			"stdio.enableBody": "Enabling will run \"{command}\" on this computer with your user privileges and without a sandbox.",
			"stdio.acknowledge": "I understand this command runs with my user privileges and without a sandbox",
			"stdio.confirm": "Save and run",
			"stdio.enableConfirm": "Enable and run",
			"import.action": "Import MCP servers",
			"import.intro": "Only name and URL (or command and args) are imported; configure headers, tokens, OAuth, and env vars afterwards.",
			"import.sources": "Import sources",
			"import.source.codex": "Codex",
			"import.source.claude-code": "Claude Code",
			"import.source.kimi-code": "Kimi Code",
			"import.source.zcode": "ZCode",
			"import.scanning": "Scanning configuration files…",
			"import.scanFailed": "Scan failed: {message}",
			"import.stale": "Servers changed after the scan; the list was refreshed.",
			"import.refused": "Import refused: {message}",
			"import.file.missing": "File not found: {path}",
			"import.file.access": "Could not read file: {path}",
			"import.file.syntax": "Could not parse file: {path}",
			"import.file.empty": "No MCP servers found in this file.",
			"import.file.held": "All MCP servers in this file are already imported.",
			"import.project": "Project: {project}",
			"import.picked": "{count} selected",
			"import.confirm": "Import",
			"import.importing": "Importing…",
			"import.done": "Done",
			"import.tag.nameTaken": "Name conflict",
			"import.tag.blocked": "Cannot import",
			"import.tag.disabled": "Disabled in source",
			"import.tag.sameName": "Duplicate name",
			"import.disabled": "This server is disabled in the source tool and will be enabled on import.",
			"import.sameName": "Multiple sources define this server name; at most one can be selected.",
			"import.blocked.app-entry": "Built-in application entry cannot be imported.",
			"import.blocked.template": "Command, args, cwd, or URL contains a ${…} expression.",
			"import.blocked.directory": "The project directory does not exist.",
			"import.blocked.transport": "Unsupported transport: {detail}",
			"import.blocked.environment": "Non-local environment: {detail}",
			"import.blocked.entry": "Unreadable entry field: {detail}",
			"import.blocked.name-taken": "Name is already taken by \"{detail}\".",
			"import.blocked.draft": "Server entry fails form validation:",
			"import.outcome.imported": "Imported",
			"import.outcome.skipped": "Skipped (changed or name conflict)",
			"import.outcome.failed": "Failed: {message}",
			"import.riskTitle": "Run local commands?",
			"import.risk": "These local commands will run with your user privileges and without a sandbox:\n{commands}",
			"import.riskSeparator": "\n",
			"import.acknowledge": "I understand these commands run with my user privileges and without a sandbox"
		};
		//#endregion
		//#region lib/types/types.js
		/** Shared JSON-safe contracts for the Host RPC and the browser panel. */
		/**
		* Shared channel carrying the manager's authenticated RPC.
		*
		* The manager rides the Connection service's own `/api` channel instead of
		* claiming a private prefix route:
		*
		* - The physical `/api` route is mounted by `@deepseek-ai/dsh-client-connection`
		*   itself and applies the Host/Origin fence plus browser authentication before
		*   anything reaches a handler, so this plugin never repeats that logic.
		* - `connection.rpc.handle(channel, …)` cannot be used: its `register()` mounts
		*   the physical route through `owner.webServer` where `owner` is the Connection
		*   service's own Context, which fails with `cannot get property "webServer"
		*   without inject`.
		* - `connection.rpc.intercept('/api', …)` cannot be used either: the shared
		*   channel accepts exactly one interceptor and `@deepseek-ai/dsh-api-gateway`
		*   already owns it.
		* - `connection.fetch.register()` is therefore the supported path: one exact
		*   Fetch route per endpoint, taking precedence over the interceptor.
		*/
		const MCP_MANAGER_API_CHANNEL = "/api";
		/** Endpoint prefix this plugin owns inside the shared channel. */
		const MCP_MANAGER_ENDPOINT_PREFIX = "mcp-manager";
		/** The Loader entry id this plugin's Host half is mounted under, and its settings namespace. */
		const MCP_MANAGER_NAMESPACE = "dsh-mcp-manager";
		/**
		* The official MCP manager's Loader entry id in the `dsh-web-app` composition.
		* It is the settings namespace the panel writes `servers` through.
		*/
		const MCP_UPSTREAM_NAMESPACE = "mcp-manager";
		function isRpcResult(value) {
			if (typeof value !== "object" || value === null) return false;
			const record = value;
			if (record.ok === true) return "value" in record;
			if (record.ok !== false || typeof record.error !== "object" || record.error === null) return false;
			const error = record.error;
			return typeof error.code === "string" && typeof error.message === "string";
		}
		//#endregion
		//#region lib/types/client/api.js
		/** Typed browser wrapper over the authenticated Host Connection RPC channel. */
		var McpManagerRpcError = class extends Error {
			code;
			constructor(error) {
				super(error.message);
				this.name = "McpManagerRpcError";
				this.code = error.code;
			}
		};
		function createManagerApi(ctx) {
			const rpc = ctx.get("connection").rpc;
			const call = async (endpoint, payload, signal) => {
				const result = await rpc.call(MCP_MANAGER_API_CHANNEL, `${MCP_MANAGER_ENDPOINT_PREFIX}/${endpoint}`, payload, signal);
				if (!isRpcResult(result)) throw new Error("MCP manager returned an invalid RPC response");
				if (!result.ok) throw new McpManagerRpcError(result.error);
				return result.value;
			};
			return {
				snapshot: (request = {}, signal) => call("snapshot", request, signal),
				upsertServer: (request, signal) => call("upsertServer", request, signal),
				removeServer: (request, signal) => call("removeServer", request, signal),
				setServerEnabled: (request, signal) => call("setServerEnabled", request, signal)
			};
		}
		//#endregion
		//#region lib/types/client/entry-form.js
		/**
		* The two official shared settings forms this page writes through.
		*
		* `mcp-manager` owns the official server entries; `dsh-mcp-manager` is this
		* plugin's own entry and holds the per-server disabled tool names. Both are
		* volatile, revision-checked documents managed by the Host, so the page never
		* posts a private configuration protocol for them.
		*/
		/**
		* Build the writer for the official `mcp-manager` entry.
		* @param form - the shared form for that entry id.
		* @returns the page's upstream form face.
		*/
		function createUpstreamForm(form) {
			return {
				namespace: MCP_UPSTREAM_NAMESPACE,
				snapshot: () => {
					const snapshot = form.getSnapshot();
					return {
						status: snapshot.status,
						writable: snapshot.writable,
						...snapshot.value === void 0 ? {} : { value: snapshot.value },
						...snapshot.revision === void 0 ? {} : { revision: snapshot.revision }
					};
				},
				subscribe: (listener) => form.subscribe(listener),
				setServer: (name, entry) => form.mutate([{
					op: "set",
					path: ["servers", name],
					value: entry
				}]),
				removeServer: (name) => form.mutate([{
					op: "unset",
					path: ["servers", name]
				}]),
				setEnabled: (name, enabled) => {
					const current = form.getSnapshot().value?.servers?.[name];
					if (current === void 0) return Promise.resolve(false);
					return form.mutate([{
						op: "set",
						path: ["servers", name],
						value: {
							...current,
							enabled
						}
					}]);
				}
			};
		}
		/**
		* Build the writer for this plugin's own entry.
		* @param form - the shared form for the `dsh-mcp-manager` entry id.
		* @returns the page's own form face.
		*/
		function createOwnForm(form) {
			return {
				namespace: MCP_MANAGER_NAMESPACE,
				snapshot: () => {
					const snapshot = form.getSnapshot();
					return {
						status: snapshot.status,
						writable: snapshot.writable,
						...snapshot.value === void 0 ? {} : { value: snapshot.value },
						...snapshot.revision === void 0 ? {} : { revision: snapshot.revision }
					};
				},
				subscribe: (listener) => form.subscribe(listener),
				setDisabledTools: (server, names) => names.length === 0 ? form.mutate([{
					op: "unset",
					path: ["disabledTools", server]
				}]) : form.mutate([{
					op: "set",
					path: ["disabledTools", server],
					value: [...names]
				}])
			};
		}
		//#endregion
		//#region lib/types/client/connector.js
		/**
		* The official custom-server rows and external-tool import contract, as
		* `插件 → 连接器` (`@deepseek-ai/dsh-client-ui-connectors`) keeps them.
		*
		* The official Connectors tab lists the profile-patch rows whose plugin is
		* `@deepseek-ai/dsh-mcp-manager/server` and changes them through the
		* `connectors` Remote. This module reads that same stream, speaks that same
		* draft (including Bearer token, OAuth, and secret credential references), and
		* invokes the same `scanImports` / `importServers` Remote methods.
		*/
		/** The empty list a page renders until the stream delivers one. */
		const NO_CONNECTORS = { available: false };
		/** A stored credential reference, alone in the field's value. */
		const CREDENTIAL_VALUE = /^\$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u;
		/** The `Authorization: Bearer ${credential:REF}` header the official form calls a token. */
		const BEARER_VALUE = /^Bearer \$\{credential:([A-Za-z_][A-Za-z0-9_]*)\}$/u;
		/** Name the credential reference of one server field; matches official connectors. */
		function credentialRef(server, field) {
			return `MCP_${server}_${field}`.toUpperCase().replace(/[^A-Z0-9_]/g, "_");
		}
		function text(value) {
			return typeof value === "string" ? value : "";
		}
		function record(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
		}
		function integer(value) {
			return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : void 0;
		}
		function rowList(values) {
			return Object.entries(values).map(([key, raw]) => {
				const value = text(raw);
				const secret = CREDENTIAL_VALUE.exec(value);
				return secret === null ? {
					key,
					value,
					secret: false
				} : {
					key,
					value: "",
					secret: true,
					ref: secret[1]
				};
			});
		}
		/**
		* Read the fields of a row config, aligned with official `draftFromEntry`.
		* An `Authorization: Bearer ${credential:REF}` header becomes `auth: 'token'`
		* with `tokenRef`, and is stripped from `headers`.
		*/
		function connectorFields(raw) {
			const config = raw ?? {};
			const headers = record(config.headers);
			const authorization = Object.keys(headers).find((key) => key.toLowerCase() === "authorization");
			const bearerMatch = authorization === void 0 ? null : BEARER_VALUE.exec(text(headers[authorization]));
			const bearer = bearerMatch !== null;
			const otherHeaders = bearer ? Object.fromEntries(Object.entries(headers).filter(([key]) => key !== authorization)) : headers;
			const oauthRecord = record(config.oauth);
			const hasOAuth = config.oauth !== void 0;
			const auth = bearer ? "token" : hasOAuth ? "oauth" : "none";
			const reconnect = record(config.reconnect);
			const toolCallTimeoutMs = integer(config.toolCallTimeoutMs);
			const startupTimeoutMs = integer(config.startupTimeoutMs);
			const closeTimeoutMs = integer(config.closeTimeoutMs);
			const credentialKey = typeof oauthRecord.credentialKey === "string" ? oauthRecord.credentialKey : void 0;
			return {
				transport: config.transport === "stdio" ? "stdio" : "streamable-http",
				command: text(config.command),
				args: Array.isArray(config.args) ? config.args.map(text) : [],
				cwd: text(config.cwd),
				url: text(config.url),
				env: rowList(record(config.env)),
				headers: rowList(otherHeaders),
				auth,
				...bearerMatch?.[1] === void 0 ? {} : { tokenRef: bearerMatch[1] },
				clientId: text(oauthRecord.clientId),
				scope: text(oauthRecord.scope),
				...credentialKey === void 0 ? {} : { credentialKey },
				...toolCallTimeoutMs === void 0 ? {} : { toolCallTimeoutMs },
				...startupTimeoutMs === void 0 ? {} : { startupTimeoutMs },
				...closeTimeoutMs === void 0 ? {} : { closeTimeoutMs },
				reconnect: {
					enabled: reconnect.enabled === void 0 ? void 0 : reconnect.enabled === true,
					initialDelayMs: integer(reconnect.initialDelayMs),
					maxDelayMs: integer(reconnect.maxDelayMs),
					maxAttempts: integer(reconnect.maxAttempts)
				},
				...config.toolLoading === "on-demand" ? { toolLoading: "on-demand" } : {},
				oauth: hasOAuth,
				bearer
			};
		}
		/**
		* Tell whether the panel may rewrite a row.
		* Any row whose config is readable by the official form (including Bearer token
		* and OAuth rows) can now be edited directly through the panel.
		*/
		function connectorEditable(view) {
			return view.raw !== void 0;
		}
		/**
		* Tell whether the panel can remove a row.
		* @param view - the row.
		* @returns false for a row a bundle adds, which the official page also refuses.
		*/
		function connectorRemovable(view) {
			return !view.inherited;
		}
		//#endregion
		//#region lib/types/client/manager-store.js
		/**
		* The panel's data layer, held in the official client store.
		*
		* Three sources feed one reference-stable snapshot:
		*
		* 1. the Host's `snapshot` RPC (file scopes, registration outcomes, tools);
		* 2. the official `mcpManager.watch` stream (live status and OAuth attempts);
		* 3. the two official shared forms (`mcp-manager` entries and this plugin's
		*    own `disabledTools`), which the Host writes through the settings service.
		*
		* Live status is push-based, so the file snapshot can poll at a calm interval
		* without making the page feel stale. Every operation publishes through this
		* store, and a monotonic sequence keeps a slow read from overwriting a newer
		* one.
		*/
		/** How often a visible page re-reads the file scopes and tools. */
		const POLL_INTERVAL_MS = 2e3;
		/**
		* Create the store and start its read loop.
		* @param ctx - the browser plugin context (connection, remote, forms).
		* @param api - the Host RPC face.
		* @param upstream - the official entry form face.
		* @param own - this plugin's entry form face.
		* @param translate - the page translator, used for notices.
		*/
		function createManagerStore(ctx, api, upstream, own, translate) {
			const initial = {
				status: "loading",
				snapshot: void 0,
				error: void 0,
				pollFailed: false,
				busy: false,
				notice: void 0,
				managed: [],
				connectors: NO_CONNECTORS,
				connectorsFailed: false,
				streamFailed: false,
				upstream: upstream.snapshot(),
				own: own.snapshot(),
				projectPath: void 0,
				updatedAt: void 0
			};
			const state = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(initial);
			let disposed = false;
			let sequence = 0;
			let pollTimer;
			let stream;
			let streamAbort;
			let connectorStream;
			let connectorAbort;
			const disposers = [];
			const t = translate;
			const patch = (mutate) => {
				state.update(mutate);
			};
			const requestRefresh = () => {
				if (disposed) return;
				const current = state.getSnapshot();
				const request = ++sequence;
				api.snapshot(current.projectPath === void 0 ? {} : { projectPath: current.projectPath }, streamAbort?.signal).then((snapshot) => {
					if (disposed || request !== sequence) return;
					patch((draft) => {
						draft.status = "ready";
						draft.snapshot = snapshot;
						draft.error = void 0;
						draft.pollFailed = false;
						draft.projectPath = snapshot.projectPath;
						draft.updatedAt = Date.now();
					});
				}).catch((error) => {
					if (disposed || request !== sequence) return;
					const message = errorMessage(error);
					patch((draft) => {
						if (draft.snapshot === void 0) {
							draft.status = "error";
							draft.error = message;
						} else draft.pollFailed = true;
					});
				});
			};
			const begin = () => {
				patch((draft) => {
					draft.busy = true;
				});
			};
			const end = () => {
				patch((draft) => {
					draft.busy = false;
				});
			};
			const succeed = (text) => {
				patch((draft) => {
					draft.notice = {
						tone: "success",
						text
					};
				});
			};
			const fail = (error) => {
				patch((draft) => {
					draft.notice = {
						tone: "error",
						text: t("notice.failed", { message: errorMessage(error) })
					};
				});
			};
			const disposeStream = () => {
				try {
					stream?.dispose?.();
				} catch {}
				stream = void 0;
				try {
					streamAbort?.abort();
				} catch {}
				streamAbort = void 0;
			};
			const openStream = () => {
				if (disposed) return;
				disposeStream();
				const remote = ctx.remote;
				streamAbort = new AbortController();
				const handle = remote.$stream({
					name: "MCP server status",
					open: (signal) => remote.mcpManager.watch(signal),
					ended: () => /* @__PURE__ */ new Error("MCP server status stream ended"),
					carrierFailed: () => {
						if (!disposed) patch((draft) => {
							draft.streamFailed = true;
						});
					}
				});
				stream = handle;
				(async () => {
					try {
						for await (const item of handle) {
							if (disposed) return;
							patch((draft) => {
								draft.managed = item.value;
								draft.streamFailed = false;
							});
							item.accept();
						}
					} catch {
						if (!disposed) patch((draft) => {
							draft.streamFailed = true;
						});
					}
				})();
			};
			const disposeConnectors = () => {
				try {
					connectorStream?.dispose?.();
				} catch {}
				connectorStream = void 0;
				try {
					connectorAbort?.abort();
				} catch {}
				connectorAbort = void 0;
			};
			/**
			* Follow the official Connectors tab's rows.
			*
			* The service mounts its Remote only while the Connectors bundle is composed,
			* so a profile without it reports an unavailable list and the panel keeps
			* writing file scopes instead of offering a target that cannot work.
			*/
			const openConnectorStream = () => {
				if (disposed) return;
				disposeConnectors();
				const remote = ctx.remote;
				let connectors;
				try {
					connectors = remote.connectors;
				} catch {
					connectors = void 0;
				}
				if (connectors === void 0) {
					patch((draft) => {
						draft.connectors = NO_CONNECTORS;
					});
					return;
				}
				connectorAbort = new AbortController();
				try {
					const handle = remote.$stream({
						name: "official connector rows",
						open: (signal) => connectors.watchServers(signal),
						ended: () => /* @__PURE__ */ new Error("official connector rows stream ended"),
						carrierFailed: () => {
							if (!disposed) patch((draft) => {
								draft.connectorsFailed = true;
							});
						}
					});
					connectorStream = handle;
					(async () => {
						try {
							for await (const item of handle) {
								if (disposed) return;
								patch((draft) => {
									draft.connectors = item.value;
									draft.connectorsFailed = false;
								});
								item.accept();
							}
						} catch {
							if (!disposed) patch((draft) => {
								draft.connectorsFailed = true;
							});
						}
					})();
				} catch {
					patch((draft) => {
						draft.connectors = NO_CONNECTORS;
					});
				}
			};
			const connectorRemote = () => {
				const remote = ctx.remote.connectors;
				const revision = state.getSnapshot().connectors.revision;
				if (remote === void 0 || revision === void 0) throw new Error(t("error.connectors"));
				return {
					remote,
					revision
				};
			};
			/**
			* The Connectors bundle mounts its Remote during its own `apply`, which may
			* run after this panel. Until a list arrives, every poll looks again, so a
			* page opened first starts following the rows once the Remote exists.
			*/
			const ensureConnectors = () => {
				if (disposed || state.getSnapshot().connectors.available) return;
				let connectors;
				try {
					connectors = ctx.remote.connectors;
				} catch {
					connectors = void 0;
				}
				if (connectors !== void 0) openConnectorStream();
			};
			const startPolling = () => {
				if (pollTimer !== void 0) return;
				pollTimer = setInterval(() => {
					if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
					ensureConnectors();
					requestRefresh();
				}, POLL_INTERVAL_MS);
			};
			const applyOperation = async (operation, success) => {
				if (state.getSnapshot().busy) return false;
				begin();
				try {
					await operation();
					succeed(success);
					requestRefresh();
					return true;
				} catch (error) {
					fail(error);
					return false;
				} finally {
					end();
				}
			};
			disposers.push(upstream.subscribe(() => {
				patch((draft) => {
					draft.upstream = upstream.snapshot();
				});
			}));
			disposers.push(own.subscribe(() => {
				patch((draft) => {
					draft.own = own.snapshot();
				});
			}));
			const onReset = () => {
				requestRefresh();
				openStream();
				openConnectorStream();
			};
			disposers.push(ctx.on("connection/reset", onReset));
			const onVisibility = () => {
				if (document.visibilityState === "visible") requestRefresh();
			};
			if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisibility);
			disposers.push(() => {
				if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisibility);
			});
			openStream();
			openConnectorStream();
			requestRefresh();
			startPolling();
			const store = {
				state,
				selectProject: (projectPath) => {
					patch((draft) => {
						draft.projectPath = projectPath;
					});
					requestRefresh();
				},
				refresh: requestRefresh,
				notify: (text, tone = "success") => {
					patch((draft) => {
						draft.notice = {
							tone,
							text
						};
					});
				},
				clearNotice: () => {
					patch((draft) => {
						draft.notice = void 0;
					});
				},
				upsertServer: (request) => applyOperation(async () => {
					await api.upsertServer({
						scope: request.scope,
						server: request.server,
						...currentProject(state)
					});
				}, t("notice.saved", { name: request.server.id })),
				saveConnector: (draft, id) => applyOperation(async () => {
					const { remote, revision } = connectorRemote();
					await remote.saveServer(draft, revision, id);
				}, t("notice.saved", { name: draft.name })),
				removeServer: (row) => {
					if (row.kind === "connector") return applyOperation(async () => {
						const { remote, revision } = connectorRemote();
						await remote.removeServer(row.connector?.id ?? row.name, revision);
					}, t("notice.deleted", { name: row.name }));
					if (row.kind === "entry") return store.removeEntry(row.name);
					return applyOperation(async () => {
						await api.removeServer({
							id: row.name,
							...currentProject(state)
						});
					}, t("notice.deleted", { name: row.name }));
				},
				setEnabled: (row, enabled) => {
					if (row.kind === "connector") return applyOperation(async () => {
						const { remote, revision } = connectorRemote();
						await remote.setServerEnabled(row.connector?.id ?? row.name, enabled, revision);
					}, t(enabled ? "notice.enabled" : "notice.disabled", { name: row.name }));
					if (row.kind === "entry") return store.setEntryEnabled(row.name, enabled);
					return applyOperation(async () => {
						await api.setServerEnabled({
							id: row.name,
							enabled,
							...currentProject(state)
						});
					}, t(enabled ? "notice.enabled" : "notice.disabled", { name: row.name }));
				},
				restart: (name) => applyOperation(async () => {
					const result = await ctx.remote.mcpManager.restart(name);
					if (!result.ok) throw new Error(remoteErrorText(result));
				}, t("notice.restarted", { name })),
				probe: async (name) => {
					const remote = ctx.remote.mcpManager;
					const controller = new AbortController();
					const timer = setTimeout(() => {
						controller.abort();
					}, 2e4);
					try {
						const result = await remote.probe(name, controller.signal);
						if (!result.ok || result.value === void 0) {
							patch((draft) => {
								draft.notice = {
									tone: "error",
									text: t("notice.probeFailed", { name })
								};
							});
							return {
								ok: false,
								message: remoteErrorText(result)
							};
						}
						patch((draft) => {
							draft.notice = result.value?.ok === true ? {
								tone: "success",
								text: t("notice.probeOk", { name })
							} : {
								tone: "error",
								text: t("notice.probeFailed", { name })
							};
						});
						return {
							ok: true,
							result: result.value
						};
					} catch (error) {
						fail(error);
						return {
							ok: false,
							message: errorMessage(error)
						};
					} finally {
						clearTimeout(timer);
					}
				},
				saveEntry: (name, entry) => applyOperation(async () => {
					if (!await upstream.setServer(name, entry)) throw new Error(t("editor.conflict"));
				}, t("notice.saved", { name })),
				scanImports: async () => {
					const remote = ctx.remote.connectors;
					if (remote?.scanImports === void 0) throw new Error(t("error.importUnavailable"));
					const result = await remote.scanImports();
					if (isRemoteResult(result)) {
						if (!result.ok || result.value === void 0) throw new Error(remoteErrorText(result));
						return result.value;
					}
					return result;
				},
				importServers: async (picks) => {
					const remote = ctx.remote.connectors;
					if (remote?.importServers === void 0) throw new Error(t("error.importUnavailable"));
					const result = await remote.importServers(picks);
					if (isRemoteResult(result)) {
						if (!result.ok || result.value === void 0) throw new Error(remoteErrorText(result));
						requestRefresh();
						return result.value;
					}
					requestRefresh();
					return result;
				},
				removeEntry: (name) => applyOperation(async () => {
					if (!await upstream.removeServer(name)) throw new Error(t("editor.conflict"));
				}, t("notice.deleted", { name })),
				setEntryEnabled: (name, enabled) => applyOperation(async () => {
					if (!await upstream.setEnabled(name, enabled)) throw new Error(t("editor.conflict"));
				}, t(enabled ? "notice.enabled" : "notice.disabled", { name })),
				setToolEnabled: (server, tool, enabled) => {
					const current = state.getSnapshot().own.value?.disabledTools?.[server] ?? [];
					const next = enabled ? current.filter((name) => name !== tool) : [.../* @__PURE__ */ new Set([...current, tool])];
					begin();
					try {
						return own.setDisabledTools(server, next).then((accepted) => {
							if (accepted) requestRefresh();
							return accepted;
						}, () => false).finally(() => {
							end();
						});
					} catch {
						end();
						return Promise.resolve(false);
					}
				},
				dispose: () => {
					if (disposed) return;
					disposed = true;
					if (pollTimer !== void 0) clearInterval(pollTimer);
					pollTimer = void 0;
					for (const dispose of disposers.splice(0)) dispose();
					disposeStream();
					disposeConnectors();
				}
			};
			return store;
		}
		/** The project target every file write carries, or nothing when none is selected. */
		function currentProject(state) {
			const projectPath = state.getSnapshot().projectPath;
			return projectPath === void 0 ? {} : { projectPath };
		}
		function isRemoteResult(value) {
			return typeof value === "object" && value !== null && "ok" in value && typeof value.ok === "boolean";
		}
		function remoteErrorText(result) {
			const error = result.error;
			if (error === void 0) return "remote call failed";
			return error.message ?? error.code ?? "remote call failed";
		}
		function errorMessage(error) {
			return error instanceof Error ? error.message : String(error);
		}
		const DEFAULT_TOOL_CALL_TIMEOUT_MS = 6e4;
		/** The official manager's `startupTimeoutMs` default. */
		const DEFAULT_STARTUP_TIMEOUT_MS = 3e4;
		/** The official client's `closeTimeoutMs` default. */
		const DEFAULT_CLOSE_TIMEOUT_MS = 5e3;
		const DEFAULT_OAUTH_REQUEST_TIMEOUT_MS = 1e4;
		const DEFAULT_OAUTH_AUTHORIZATION_TIMEOUT_MS = 6e5;
		/** `mcp-client` reconnect defaults, kept equal to the official `RECONNECT_DEFAULTS`. */
		const DEFAULT_RECONNECT = Object.freeze({
			enabled: true,
			initialDelayMs: 500,
			maxDelayMs: 3e4,
			maxAttempts: 10
		});
		/** The `mcp-client` credential scope the manager requires for OAuth entries. */
		const CREDENTIAL_KEY_PATTERN = /^mcp-client\/[^/\s]+$/u;
		/** One `${credential:REF}` token; the whole value must be the token when present. */
		const CREDENTIAL_TEMPLATE_PATTERN = /\$\{credential:[^}]+\}/u;
		/** Whether a stored value references the official credential store. */
		function isCredentialTemplate(value) {
			return CREDENTIAL_TEMPLATE_PATTERN.test(value);
		}
		//#endregion
		//#region lib/types/client/draft.js
		/** The editor's form model: strings in, a validated connector draft, patch, or entry out. */
		const SERVER_ID_RE = /^[-A-Za-z0-9_]{1,32}$/u;
		const OAUTH_NAME_RE = /^[a-z][a-z0-9-]*$/u;
		const EXPRESSION_KEY = "__jsExpr";
		/**
		* Build an editing draft.
		* @param row - the server to edit, or `undefined` for a new one.
		* @param defaultTarget - where a new server is written when the official form is unavailable.
		* @returns the draft.
		*/
		function createDraft(row, defaultTarget = "connector") {
			if (row === void 0) return {
				target: defaultTarget,
				name: "",
				enabled: true,
				transport: "stdio",
				command: "",
				args: [],
				cwd: "",
				url: "",
				env: [],
				headers: [],
				auth: "none",
				token: "",
				toolCallTimeoutMs: String(DEFAULT_TOOL_CALL_TIMEOUT_MS),
				startupTimeoutMs: String(DEFAULT_STARTUP_TIMEOUT_MS),
				closeTimeoutMs: String(DEFAULT_CLOSE_TIMEOUT_MS),
				reconnectEnabled: DEFAULT_RECONNECT.enabled,
				reconnectInitial: String(DEFAULT_RECONNECT.initialDelayMs),
				reconnectMax: String(DEFAULT_RECONNECT.maxDelayMs),
				reconnectAttempts: String(DEFAULT_RECONNECT.maxAttempts),
				toolLoading: "eager",
				oauthEnabled: false,
				oauthCredentialKey: "",
				oauthClientId: "",
				oauthScope: "",
				oauthRequestTimeout: String(DEFAULT_OAUTH_REQUEST_TIMEOUT_MS),
				oauthAuthorizationTimeout: String(DEFAULT_OAUTH_AUTHORIZATION_TIMEOUT_MS)
			};
			const auth = row.auth ?? (row.oauth !== void 0 ? "oauth" : "none");
			return {
				target: row.kind === "connector" ? "connector" : row.kind === "entry" ? "entry" : row.scope ?? "profile",
				name: row.name,
				enabled: row.enabled,
				transport: row.transport,
				command: row.command,
				args: [...row.args],
				cwd: row.cwd,
				url: row.url,
				env: draftRows(row.env),
				headers: draftRows(row.headers),
				auth,
				token: "",
				...row.tokenRef === void 0 ? {} : { tokenRef: row.tokenRef },
				toolCallTimeoutMs: String(row.toolCallTimeoutMs),
				startupTimeoutMs: String(row.startupTimeoutMs),
				closeTimeoutMs: String(row.closeTimeoutMs),
				reconnectEnabled: row.reconnect.enabled,
				reconnectInitial: String(row.reconnect.initialDelayMs),
				reconnectMax: String(row.reconnect.maxDelayMs),
				reconnectAttempts: String(row.reconnect.maxAttempts),
				toolLoading: row.toolLoading,
				oauthEnabled: auth === "oauth",
				oauthCredentialKey: row.oauth?.credentialKey ?? "",
				oauthClientId: row.oauth?.clientId ?? "",
				oauthScope: row.oauth?.scope ?? "",
				oauthRequestTimeout: String(row.oauth?.requestTimeoutMs ?? 1e4),
				oauthAuthorizationTimeout: String(row.oauth?.authorizationTimeoutMs ?? 6e5)
			};
		}
		function draftRows(rows) {
			return rows.map((row) => ({
				key: row.key,
				value: row.state === void 0 ? row.value ?? "" : "",
				secret: row.state?.sensitive ?? false,
				configured: row.state?.set ?? false,
				...row.ref === void 0 ? {} : { ref: row.ref }
			}));
		}
		/** Resolve effective auth mode (honoring legacy `oauthEnabled` mutations in tests). */
		function effectiveAuth(draft) {
			if (draft.auth === "token") return "token";
			if (draft.auth === "oauth" || draft.oauthEnabled) return "oauth";
			return "none";
		}
		/** Field-level issues in display order; empty means the draft is writable. */
		function validateDraft(draft, taken = []) {
			const issues = [];
			const auth = effectiveAuth(draft);
			if (!SERVER_ID_RE.test(draft.name)) issues.push("name");
			else if (draft.target === "connector" && taken.some((other) => credentialRef(other, "") === credentialRef(draft.name, ""))) issues.push("nameTaken");
			if (draft.transport === "stdio" && draft.command.trim() === "") issues.push("command");
			if (draft.transport === "streamable-http" && !/^https?:\/\/[^\s]+$/u.test(draft.url.trim())) issues.push("url");
			if (draft.transport === "streamable-http" && auth === "token" && draft.token === "" && draft.tokenRef === void 0) issues.push("token");
			if (draft.transport === "streamable-http" && auth !== "none" && draft.headers.some((row) => row.key.trim().toLowerCase() === "authorization")) issues.push("authorizationHeader");
			for (const value of [
				draft.toolCallTimeoutMs,
				draft.startupTimeoutMs,
				draft.closeTimeoutMs
			]) if (!validTimeout(value)) issues.push("timeout");
			if (draft.reconnectEnabled) {
				for (const value of [
					draft.reconnectInitial,
					draft.reconnectMax,
					draft.reconnectAttempts
				]) if (!validTimeout(value)) issues.push("timeout");
				const initial = Number(draft.reconnectInitial);
				const max = Number(draft.reconnectMax);
				if (Number.isFinite(initial) && Number.isFinite(max) && initial > max) issues.push("reconnect");
			}
			const keyed = draft.transport === "stdio" ? draft.env : draft.headers;
			for (const row of [...draft.env, ...draft.headers]) {
				if (row.key.trim() === "") issues.push("envKey");
				if (draft.target === "connector" && row.key.trim() === EXPRESSION_KEY) issues.push("rowReserved");
				if (row.value !== "" && row.value.trim() !== row.value && isCredentialTemplate(row.value)) issues.push("credential");
				if (draft.target === "connector" && row.secret && row.value === "" && row.ref === void 0) issues.push("credential");
			}
			if (draft.target === "connector") {
				const prefix = draft.transport === "stdio" ? "ENV" : "HEADER";
				const refs = keyed.filter((row) => row.secret).map((row) => row.ref ?? credentialRef(draft.name, `${prefix}_${row.key.trim()}`));
				if (draft.transport !== "stdio" && auth === "token") refs.push(draft.tokenRef ?? credentialRef(draft.name, "TOKEN"));
				if (new Set(keyed.map((row) => credentialRef("", row.key.trim()))).size !== keyed.length || new Set(refs).size !== refs.length) issues.push("rowDuplicate");
			}
			if (auth === "oauth" && draft.transport === "streamable-http") {
				if (draft.target === "connector") {
					if (draft.oauthCredentialKey.trim() === "" && SERVER_ID_RE.test(draft.name) && !OAUTH_NAME_RE.test(draft.name)) issues.push("nameOAuth");
				} else {
					if (!CREDENTIAL_KEY_PATTERN.test(draft.oauthCredentialKey)) issues.push("oauthKey");
					if (!validTimeout(draft.oauthRequestTimeout) || !validTimeout(draft.oauthAuthorizationTimeout)) issues.push("timeout");
				}
			}
			return [...new Set(issues)];
		}
		function validTimeout(value) {
			const parsed = Number(value);
			return Number.isSafeInteger(parsed) && parsed >= 1 && parsed <= 2147483647;
		}
		/** The scope a file target writes to; the official targets both name the profile. */
		function scopeOf(target) {
			return target === "connector" || target === "entry" ? "profile" : target;
		}
		/**
		* Build the official form's draft for a connector target, including Bearer
		* token, OAuth, and secret credential references.
		*/
		function connectorFromDraft(draft) {
			const auth = draft.transport === "stdio" ? "none" : effectiveAuth(draft);
			const rows = (list) => list.filter((row) => row.key.trim() !== "").map((row) => {
				const key = row.key.trim();
				if (!row.secret) return {
					key,
					value: row.value,
					secret: false
				};
				return row.ref === void 0 ? {
					key,
					value: row.value,
					secret: true
				} : {
					key,
					value: row.value,
					secret: true,
					ref: row.ref
				};
			});
			return {
				name: draft.name.trim(),
				transport: draft.transport,
				url: draft.transport === "stdio" ? "" : draft.url.trim(),
				headers: draft.transport === "stdio" ? [] : rows(draft.headers),
				command: draft.transport === "stdio" ? draft.command.trim() : "",
				args: draft.transport === "stdio" ? draft.args.map((arg) => arg.trim()).filter((arg) => arg !== "") : [],
				env: draft.transport === "stdio" ? rows(draft.env) : [],
				cwd: draft.transport === "stdio" ? draft.cwd.trim() : "",
				auth,
				token: auth === "token" ? draft.token : "",
				...auth === "token" && draft.tokenRef !== void 0 ? { tokenRef: draft.tokenRef } : {},
				clientId: auth === "oauth" ? draft.oauthClientId.trim() : "",
				scope: auth === "oauth" ? draft.oauthScope.trim() : ""
			};
		}
		/**
		* Build the RPC patch for a file target.
		* @param draft - a draft that passed {@link validateDraft}.
		* @returns the patch, with masked secrets marked keep and untouched rows omitted.
		*/
		function patchFromDraft(draft) {
			const auth = effectiveAuth(draft);
			const patch = {
				id: draft.name,
				transport: draft.transport,
				enabled: draft.enabled,
				args: [...draft.args],
				toolCallTimeoutMs: Number(draft.toolCallTimeoutMs),
				startupTimeoutMs: Number(draft.startupTimeoutMs),
				closeTimeoutMs: Number(draft.closeTimeoutMs),
				reconnect: reconnectOf(draft),
				toolLoading: draft.toolLoading
			};
			if (draft.transport === "stdio") {
				patch.command = draft.command;
				patch.cwd = draft.cwd;
				patch.env = secretMap(draft.env);
				patch.envSensitive = draft.env.filter((row) => row.secret && row.key.trim() !== "").map((row) => row.key);
			} else {
				patch.url = draft.url;
				const headers = secretMap(draft.headers);
				const sensitive = draft.headers.filter((row) => row.secret && row.key.trim() !== "").map((row) => row.key);
				if (auth === "token" && draft.token.trim() !== "") {
					headers.Authorization = `Bearer ${draft.token.trim()}`;
					if (!sensitive.includes("Authorization")) sensitive.push("Authorization");
				}
				patch.headers = headers;
				patch.headerSensitive = sensitive;
				patch.oauth = oauthOf(draft);
			}
			return patch;
		}
		/**
		* Build a complete official manager entry for an entry target.
		* @param draft - a draft that passed {@link validateDraft}.
		* @returns the entry; transport-specific fields of the other transport are absent.
		*/
		function entryFromDraft(draft) {
			const auth = effectiveAuth(draft);
			const entry = {
				transport: draft.transport,
				enabled: draft.enabled,
				toolCallTimeoutMs: Number(draft.toolCallTimeoutMs),
				startupTimeoutMs: Number(draft.startupTimeoutMs),
				closeTimeoutMs: Number(draft.closeTimeoutMs),
				reconnect: reconnectOf(draft),
				toolLoading: draft.toolLoading
			};
			if (draft.transport === "stdio") {
				entry.command = draft.command;
				entry.args = [...draft.args];
				if (draft.cwd.trim() !== "") entry.cwd = draft.cwd;
				const env = plainMap(draft.env);
				if (Object.keys(env).length > 0) entry.env = env;
			} else {
				entry.url = draft.url;
				const headers = plainMap(draft.headers);
				if (auth === "token" && draft.token.trim() !== "") headers.Authorization = `Bearer ${draft.token.trim()}`;
				if (Object.keys(headers).length > 0) entry.headers = headers;
				const oauth = oauthOf(draft);
				if (oauth !== null && oauth !== void 0) entry.oauth = oauth;
			}
			return entry;
		}
		function reconnectOf(draft) {
			return {
				enabled: draft.reconnectEnabled,
				initialDelayMs: Number(draft.reconnectInitial),
				maxDelayMs: Number(draft.reconnectMax),
				maxAttempts: Number(draft.reconnectAttempts)
			};
		}
		function oauthOf(draft) {
			if (effectiveAuth(draft) !== "oauth" || draft.transport !== "streamable-http") return null;
			const policy = {
				credentialKey: draft.oauthCredentialKey,
				requestTimeoutMs: Number(draft.oauthRequestTimeout),
				authorizationTimeoutMs: Number(draft.oauthAuthorizationTimeout)
			};
			if (draft.oauthClientId.trim() !== "") policy.clientId = draft.oauthClientId;
			if (draft.oauthScope.trim() !== "") policy.scope = draft.oauthScope;
			return policy;
		}
		function secretMap(rows) {
			const map = {};
			for (const row of rows) {
				const key = row.key.trim();
				if (key === "") continue;
				if (row.configured && row.value === "") {
					map[key] = {};
					continue;
				}
				map[key] = row.value;
			}
			return map;
		}
		function plainMap(rows) {
			const map = {};
			for (const row of rows) {
				const key = row.key.trim();
				if (key !== "") map[key] = row.value;
			}
			return map;
		}
		/** The locale key explaining one issue. */
		function issueKey(issue) {
			switch (issue) {
				case "name": return "editor.invalid.name";
				case "nameTaken": return "editor.invalid.nameTaken";
				case "nameOAuth": return "editor.invalid.nameOAuth";
				case "command": return "editor.invalid.command";
				case "url": return "editor.invalid.url";
				case "token": return "editor.invalid.token";
				case "timeout": return "editor.invalid.timeout";
				case "envKey": return "editor.invalid.envKey";
				case "rowDuplicate": return "editor.invalid.rowDuplicate";
				case "rowReserved": return "editor.invalid.rowReserved";
				case "authorizationHeader": return "editor.invalid.authorizationHeader";
				case "credential": return "editor.invalid.credential";
				case "oauthKey": return "editor.invalid.credential";
				case "reconnect": return "editor.invalid.timeout";
			}
		}
		//#endregion
		//#region lib/types/client/summary.js
		/** Merge the three data sources (file snapshot, official manager stream, entry form) into one row model. */
		/**
		* Merge every source into panel rows.
		* @param snapshot - the Host's file view, or `undefined` while loading.
		* @param managed - the official manager's status stream.
		* @param entryServers - `mcp-manager.servers` values from the shared form.
		* @param disabledTools - this plugin's per-server disabled tool names.
		* @param entryWritable - whether the official form accepts writes.
		* @returns entry servers first, then file servers, each sorted by name.
		*/
		function buildSummaries(snapshot, managed, entryServers, connectors, disabledTools, entryWritable) {
			const runtimes = new Map(managed.map((view) => [view.name, view]));
			const fileServers = snapshot?.servers ?? [];
			const toolsByServer = /* @__PURE__ */ new Map();
			for (const tool of snapshot?.tools ?? []) {
				const list = toolsByServer.get(tool.serverId) ?? [];
				list.push(tool);
				toolsByServer.set(tool.serverId, list);
			}
			const fileNames = new Set(fileServers.map((server) => server.id));
			const entryNames = new Set(Object.keys(entryServers));
			const connectorNames = new Set(connectors.map((view) => view.name));
			const rows = [];
			for (const view of [...connectors].sort((left, right) => left.name.localeCompare(right.name))) {
				const runtime = runtimes.get(view.name);
				rows.push(connectorSummary(view, runtime, toolsByServer.get(view.name) ?? [], disabledTools[view.name] ?? [], fileNames.has(view.name) || entryNames.has(view.name)));
			}
			for (const name of [...entryNames].sort((left, right) => left.localeCompare(right))) {
				const entry = entryServers[name] ?? {};
				rows.push(entrySummary(name, entry, runtimes.get(name), toolsByServer.get(name) ?? [], disabledTools[name] ?? [], entryWritable, fileNames.has(name)));
			}
			for (const server of fileServers) rows.push(fileSummary(server, runtimes.get(server.id), toolsByServer.get(server.id) ?? [], disabledTools[server.id] ?? [], entryNames.has(server.id) || connectorNames.has(server.id)));
			return rows;
		}
		function entrySummary(name, entry, runtime, tools, disabled, writable, conflict) {
			const transport = entry.transport === "streamable-http" ? "streamable-http" : "stdio";
			return {
				name,
				kind: "entry",
				label: name,
				enabled: entry.enabled !== false,
				transport,
				writable,
				compat: false,
				shadowed: [],
				command: entry.command ?? "",
				args: [...entry.args ?? []],
				cwd: entry.cwd ?? "",
				url: entry.url ?? "",
				env: mapRows(entry.env),
				headers: mapRows(entry.headers),
				toolCallTimeoutMs: entry.toolCallTimeoutMs ?? 6e4,
				startupTimeoutMs: entry.startupTimeoutMs ?? 3e4,
				closeTimeoutMs: entry.closeTimeoutMs ?? 5e3,
				reconnect: {
					...DEFAULT_RECONNECT,
					...entry.reconnect
				},
				toolLoading: entry.toolLoading === "on-demand" ? "on-demand" : "eager",
				...entry.oauth === void 0 ? {} : { oauth: entry.oauth },
				...runtime === void 0 ? {} : { runtime },
				tools,
				disabledTools: disabled,
				entry,
				conflict
			};
		}
		function connectorSummary(view, runtime, tools, disabled, conflict) {
			const fields = connectorFields(view.raw);
			const reconnect = fields.reconnect ?? {};
			const oauth = fields.oauth ? {
				credentialKey: fields.credentialKey ?? `mcp-client/${view.name}`,
				requestTimeoutMs: DEFAULT_OAUTH_REQUEST_TIMEOUT_MS,
				authorizationTimeoutMs: DEFAULT_OAUTH_AUTHORIZATION_TIMEOUT_MS,
				...fields.clientId === "" ? {} : { clientId: fields.clientId },
				...fields.scope === "" ? {} : { scope: fields.scope }
			} : void 0;
			return {
				name: view.name,
				kind: "connector",
				label: view.name,
				enabled: view.state !== "off",
				transport: fields.transport,
				writable: view.raw !== void 0,
				compat: false,
				shadowed: [],
				command: fields.command,
				args: [...fields.args],
				cwd: fields.cwd,
				url: fields.url,
				env: connectorMapRows(fields.env),
				headers: connectorMapRows(fields.headers),
				toolCallTimeoutMs: fields.toolCallTimeoutMs ?? 6e4,
				startupTimeoutMs: fields.startupTimeoutMs ?? 3e4,
				closeTimeoutMs: fields.closeTimeoutMs ?? 5e3,
				reconnect: {
					enabled: reconnect.enabled ?? DEFAULT_RECONNECT.enabled,
					initialDelayMs: reconnect.initialDelayMs ?? DEFAULT_RECONNECT.initialDelayMs,
					maxDelayMs: reconnect.maxDelayMs ?? DEFAULT_RECONNECT.maxDelayMs,
					maxAttempts: reconnect.maxAttempts ?? DEFAULT_RECONNECT.maxAttempts
				},
				toolLoading: fields.toolLoading === "on-demand" ? "on-demand" : "eager",
				...oauth === void 0 ? {} : { oauth },
				auth: fields.auth,
				...fields.tokenRef === void 0 ? {} : { tokenRef: fields.tokenRef },
				unreadable: view.raw === void 0,
				...view.state === "failed" && view.error !== void 0 ? { rowError: view.error } : {},
				...runtime === void 0 ? {} : { runtime },
				tools,
				disabledTools: disabled,
				connector: {
					id: view.id,
					inherited: !connectorRemovable(view),
					editable: connectorEditable(view)
				},
				conflict
			};
		}
		/** Render the official form's rows: a stored secret shows as configured, never as its reference. */
		function connectorMapRows(rows) {
			return rows.map((row) => row.secret && row.value === "" ? {
				key: row.key,
				state: {
					set: true,
					sensitive: true,
					template: false,
					credential: true
				},
				ref: row.ref
			} : {
				key: row.key,
				value: row.value
			});
		}
		function fileSummary(server, runtime, tools, disabled, conflict) {
			return {
				name: server.id,
				kind: "file",
				label: server.label,
				enabled: server.enabled,
				transport: server.transport,
				scope: server.scope,
				path: server.path,
				writable: server.writable,
				compat: server.scope === "project" && server.writable === false,
				shadowed: server.shadowed,
				command: server.command,
				args: [...server.args],
				cwd: server.cwd,
				url: server.url,
				env: secretRows(server.env),
				headers: secretRows(server.headers),
				toolCallTimeoutMs: server.toolCallTimeoutMs,
				startupTimeoutMs: server.startupTimeoutMs,
				closeTimeoutMs: server.closeTimeoutMs,
				reconnect: { ...server.reconnect },
				toolLoading: server.toolLoading,
				...server.oauth === void 0 ? {} : { oauth: server.oauth },
				templates: server.templates,
				registration: server.registration,
				...runtime === void 0 ? {} : { runtime },
				tools,
				disabledTools: disabled,
				file: server,
				conflict
			};
		}
		function mapRows(values) {
			return Object.entries(values ?? {}).map(([key, value]) => ({
				key,
				value
			}));
		}
		function secretRows(values) {
			return Object.entries(values).map(([key, state]) => ({
				key,
				state
			}));
		}
		/** The status bucket a row belongs to, for the status filter. */
		function statusBucket(runtime) {
			const state = runtime?.status.state;
			if (state === "connected") return "connected";
			if (state === "connecting" || state === "reconnecting") return "busy";
			if (state === "waiting-credentials" || state === "waiting-authorization" || state === "failed") return "attention";
			if (state === "disabled") return "disabled";
			return "unknown";
		}
		/** Filter rows by search text, source, and status bucket. */
		function filterSummaries(rows, query, source, status) {
			const needle = query.trim().toLocaleLowerCase();
			return rows.filter((row) => {
				if (source !== "all" && row.kind !== source) return false;
				if (status !== "all" && statusBucket(row.runtime) !== status) return false;
				if (needle === "") return true;
				return [
					row.name,
					row.label,
					row.command,
					row.url,
					row.cwd,
					...row.args,
					...row.env.map((entry) => entry.key),
					...row.headers.map((entry) => entry.key),
					...row.tools.map((tool) => `${tool.name} ${tool.description}`),
					row.scope ?? ""
				].join("\n").toLocaleLowerCase().includes(needle);
			});
		}
		/**
		* Serialize one row as the `mcp.json` entry it would be written as, for the copy action.
		* @param row - the row to render.
		* @returns pretty-printed JSON.
		*/
		function rowToJson(row) {
			const entry = { type: row.transport === "stdio" ? "stdio" : "http" };
			if (row.transport === "stdio") {
				entry.command = row.command;
				entry.args = [...row.args];
				if (row.cwd !== "") entry.cwd = row.cwd;
				if (row.env.length > 0) entry.env = Object.fromEntries(row.env.map((item) => [item.key, item.value ?? ""]));
			} else {
				entry.url = row.url;
				if (row.headers.length > 0) entry.headers = Object.fromEntries(row.headers.map((item) => [item.key, item.value ?? ""]));
			}
			if (!row.enabled) entry.enabled = false;
			if (row.toolLoading !== "eager") entry.toolLoading = row.toolLoading;
			if (row.oauth !== void 0) entry.oauth = { ...row.oauth };
			return `${JSON.stringify(entry, null, 2)}\n`;
		}
		//#endregion
		//#region lib/types/client/status.js
		/** Runtime status → panel vocabulary. Pure: the caller passes the translator and clock. */
		/**
		* Describe one managed server's status.
		* @param view - the manager's view, or `undefined` when the status stream has not delivered it yet.
		* @param t - the page translator.
		* @param now - current epoch milliseconds, for relative times.
		* @returns the state dot tone, the short label, and the explanatory line.
		*/
		function describeStatus(view, t, now = Date.now()) {
			if (view === void 0) return {
				tone: "idle",
				label: t("status.unknown")
			};
			return describeStatusValue(view.status, t, now);
		}
		/** Describe one status value; exported for tests that do not build a view. */
		function describeStatusValue(status, t, now = Date.now()) {
			switch (status.state) {
				case "connected": return {
					tone: "done",
					label: t("status.connected"),
					detail: t("detail.connected", {
						count: status.toolCount,
						time: clock(status.connectedAt)
					})
				};
				case "connecting": return {
					tone: "ongoing",
					label: t("status.connecting"),
					detail: t("detail.connecting", { attempt: status.attempt + 1 })
				};
				case "reconnecting": return {
					tone: "ongoing",
					label: t("status.reconnecting"),
					detail: t("detail.reconnecting", {
						attempt: status.attempt,
						max: status.maxAttempts,
						time: secondsUntil(status.nextRetryAtMs, now)
					})
				};
				case "waiting-credentials": return {
					tone: "warning",
					label: t("status.waitingCredentials"),
					detail: t("detail.waitingCredentials", { error: status.lastError })
				};
				case "waiting-authorization": return {
					tone: "warning",
					label: t("status.waitingAuthorization"),
					detail: t("detail.waitingAuthorization", { reason: authorizationReason(status.reason, t) })
				};
				case "failed": {
					if ("reason" in status && status.reason === "cleanup") return {
						tone: "error",
						label: t("status.cleanup"),
						detail: t("detail.cleanup")
					};
					if ("reason" in status && status.reason === "load") return {
						tone: "error",
						label: t("status.failed"),
						detail: t("reason.load", { error: status.lastError })
					};
					const reason = "reason" in status ? status.reason : "gave-up";
					const detail = reason === "gave-up" ? t("reason.gaveUp") : reason === "reconnect-disabled" ? t("reason.reconnectDisabled") : t("reason.unclosed");
					const lastError = "lastError" in status ? status.lastError : void 0;
					return {
						tone: "error",
						label: t("status.failed"),
						detail: lastError === void 0 ? detail : `${detail} · ${lastError}`
					};
				}
				case "disabled": return {
					tone: "idle",
					label: t("status.disabled")
				};
				case "closed": return {
					tone: "idle",
					label: t("status.closed")
				};
				default: return {
					tone: "idle",
					label: t("status.unknown")
				};
			}
		}
		function countStatuses(views) {
			let connected = 0;
			let busy = 0;
			let attention = 0;
			let disabled = 0;
			for (const view of views) {
				const state = view?.status.state;
				if (state === "connected") connected += 1;
				else if (state === "connecting" || state === "reconnecting") busy += 1;
				else if (state === "waiting-credentials" || state === "waiting-authorization" || state === "failed") attention += 1;
				else if (state === "disabled") disabled += 1;
			}
			return {
				total: views.length,
				connected,
				busy,
				attention,
				disabled
			};
		}
		function authorizationReason(reason, t) {
			switch (reason) {
				case "missing": return t("authReason.missing");
				case "expired": return t("authReason.expired");
				case "binding": return t("authReason.binding");
				case "rejected": return t("authReason.rejected");
				case "scope": return t("authReason.scope");
				default: return reason;
			}
		}
		/** Local wall-clock time as `HH:MM`; fixed so the line reads the same on every host locale. */
		function clock(epochMs) {
			const date = new Date(epochMs);
			if (Number.isNaN(date.getTime())) return String(epochMs);
			return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
		}
		function secondsUntil(epochMs, now) {
			const seconds = Math.max(0, Math.ceil((epochMs - now) / 1e3));
			return `${String(seconds)} s`;
		}
		//#endregion
		//#region lib/types/client/panel-css.js
		/**
		* The page stylesheet, injected once by the section.
		*
		* The product ships no CSS-module loader for third-party client plugins, so the
		* rules live in one scoped string. Every selector is prefixed with
		* `.dsh-mcp` and every color is an official `--dsw-*` token with a light-theme
		* fallback; dark mode comes from the host's `data-ds-dark-theme` attribute.
		*/
		const COLORS = {
			text: "var(--dsw-alias-label-primary, #1b1e23)",
			secondary: "var(--dsw-alias-label-secondary, #5d6470)",
			tertiary: "var(--dsw-alias-label-tertiary, #8a919c)",
			border: "var(--dsw-alias-border-l2, #e1e4ea)",
			borderL3: "var(--dsw-alias-border-l3, #dcdfe5)",
			borderSubtle: "var(--dsw-alias-border-l1, #eceef2)",
			borderControl: "var(--dsw-alias-border-l4, #dcdfe5)",
			surface: "var(--dsw-alias-bg-layer-2, #ffffff)",
			surfaceSubtle: "var(--dsw-alias-bg-layer-1, #fafbfc)",
			surfaceRaised: "var(--dsw-alias-bg-layer-3, #f4f5f7)",
			business: "var(--dsw-alias-state-business-primary, #2f6fed)",
			businessSoft: "var(--dsw-alias-state-business-tertiary, #eaf1ff)",
			warn: "var(--dsw-alias-state-warn-primary, #b7791f)",
			warnSoft: "var(--dsw-alias-state-warn-tertiary, #fff6e5)",
			danger: "var(--dsw-alias-state-error-primary, #c93c37)",
			dangerSoft: "var(--dsw-alias-state-error-tertiary, #fdeeee)",
			success: "var(--dsw-alias-state-success-primary, #1c7c4a)",
			successSoft: "var(--dsw-alias-state-success-tertiary, #e9f8ef)",
			shadow: "var(--dsw-alias-drop-shadow-1, 0 8px 24px rgba(16, 24, 40, 0.10))"
		};
		const RADIUS = "var(--dsw-radius-md, 8px)";
		const RADIUS_LG = "var(--dsw-radius-lg, 12px)";
		const RADIUS_SM = "var(--dsw-radius-sm, 6px)";
		const MONO = "var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)";
		const FOCUS = "0 0 0 2px var(--dsw-alias-state-business-tertiary, #dbe7ff)";
		const PANEL_CSS = `
.dsh-mcp {
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: ${COLORS.text};
  font-size: 13px;
  line-height: 1.55;
}
.dsh-mcp * { box-sizing: border-box; }
/* The dialog portals to document.body, so the panel scope above never reaches it: restore the same
   base type scale and box model on the dialog root, and cap its height the way the host contracts ask. */
.dsh-mcp-dialog {
  width: min(560px, 100%);
  max-height: 100%;
  color: ${COLORS.text};
  font-size: 13px;
  line-height: 1.55;
}
.dsh-mcp-dialog * { box-sizing: border-box; }
.dsh-mcp-dialog-body { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.dsh-mcp-hero { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.dsh-mcp-hero h2 { margin: 0 0 4px; font-size: 18px; font-weight: 600; line-height: 1.3; }
.dsh-mcp-hero p { margin: 0; color: ${COLORS.secondary}; max-width: 62ch; }
.dsh-mcp-hero-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dsh-mcp-action-btn { height: 32px; font-size: 13px; line-height: 20px; padding: 0 12px; border-radius: ${RADIUS}; }
.dsh-mcp-banner {
  display: flex; align-items: flex-start; gap: 8px; padding: 10px 12px; border-radius: ${RADIUS};
  border: 1px solid ${COLORS.border}; background: ${COLORS.surfaceRaised}; color: ${COLORS.secondary};
}
.dsh-mcp-banner[data-tone="error"] { border-color: ${COLORS.danger}; background: ${COLORS.dangerSoft}; color: ${COLORS.danger}; }
.dsh-mcp-banner[data-tone="warning"] { border-color: ${COLORS.warn}; background: ${COLORS.warnSoft}; color: ${COLORS.warn}; }
.dsh-mcp-banner[data-tone="success"] { border-color: ${COLORS.success}; background: ${COLORS.successSoft}; color: ${COLORS.success}; }
.dsh-mcp-banner-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.dsh-mcp-banner-close { flex: none; }
.dsh-mcp-toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.dsh-mcp-search { flex: 1 1 240px; min-width: 180px; }
.dsh-mcp-search input { width: 100%; }
.dsh-mcp-project { display: inline-flex; align-items: center; gap: 6px; color: ${COLORS.secondary}; }
.dsh-mcp-project select {
  max-width: 280px; padding: 5px 8px; border-radius: ${RADIUS_SM}; border: 1px solid ${COLORS.border};
  background: ${COLORS.surface}; color: ${COLORS.text}; font: inherit;
}
.dsh-mcp-project select:focus-visible { outline: none; box-shadow: ${FOCUS}; }
.dsh-mcp-summary { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; color: ${COLORS.secondary}; }
.dsh-mcp-summary-chip { display: inline-flex; align-items: center; gap: 6px; }
.dsh-mcp-summary-total { margin-left: auto; color: ${COLORS.tertiary}; }
.dsh-mcp-list { display: flex; flex-direction: column; gap: 10px; }
.dsh-mcp-card {
  display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border: 0.5px solid ${COLORS.borderL3};
  border-radius: ${RADIUS_LG}; background: ${COLORS.surface};
}
.dsh-mcp-card[data-disabled="true"] { background: ${COLORS.surfaceSubtle}; }
.dsh-mcp-card-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.dsh-mcp-icon {
  display: inline-flex; flex: none; align-items: center; justify-content: center;
  width: 48px; height: 48px; border: 0.5px solid ${COLORS.borderL3}; border-radius: ${RADIUS_LG};
}
.dsh-mcp-card-main { display: flex; flex: 1 1 180px; flex-direction: column; gap: 3px; min-width: 0; }
.dsh-mcp-card-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dsh-mcp-name { font-size: 14px; font-weight: 500; line-height: 20px; overflow-wrap: anywhere; }
.dsh-mcp-summary-line {
  font-size: 13px; line-height: 18px; color: ${COLORS.tertiary};
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dsh-mcp-reason { font-size: 13px; line-height: 18px; color: ${COLORS.danger}; overflow-wrap: anywhere; }
.dsh-mcp-head-tags { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dsh-mcp-head-end { margin-inline-start: auto; display: inline-flex; flex: none; align-items: center; gap: 8px; }
.dsh-mcp-status { display: inline-flex; align-items: center; gap: 6px; color: ${COLORS.secondary}; white-space: nowrap; }
.dsh-mcp-status[data-tone="error"] { color: ${COLORS.danger}; }
.dsh-mcp-status[data-tone="warning"] { color: ${COLORS.warn}; }
.dsh-mcp-status[data-tone="done"] { color: ${COLORS.success}; }
.dsh-mcp-meta { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: baseline; color: ${COLORS.secondary}; }
.dsh-mcp-meta code, .dsh-mcp-code {
  font-family: ${MONO}; font-size: 12px; color: ${COLORS.text}; background: ${COLORS.surfaceRaised};
  padding: 1px 6px; border-radius: ${RADIUS_SM}; overflow-wrap: anywhere;
}
.dsh-mcp-detail { color: ${COLORS.secondary}; overflow-wrap: anywhere; }
.dsh-mcp-detail strong { color: ${COLORS.danger}; font-weight: 500; }
.dsh-mcp-inline-note { display: flex; align-items: flex-start; gap: 6px; color: ${COLORS.warn}; }
.dsh-mcp-inline-note[data-tone="error"] { color: ${COLORS.danger}; }
.dsh-mcp-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.dsh-mcp-actions-end { margin-left: auto; display: inline-flex; gap: 6px; }
.dsh-mcp-tools { border-top: 1px dashed ${COLORS.border}; padding-top: 8px; }
.dsh-mcp-tools summary {
  display: flex; align-items: center; gap: 6px; cursor: pointer; color: ${COLORS.secondary}; list-style: none;
}
.dsh-mcp-tools summary::-webkit-details-marker { display: none; }
.dsh-mcp-tools summary::before {
  content: ''; width: 0; height: 0; border-left: 4px solid currentColor; border-top: 4px solid transparent;
  border-bottom: 4px solid transparent; transition: transform 120ms ease;
}
.dsh-mcp-tools[open] summary::before { transform: rotate(90deg); }
.dsh-mcp-tools-body { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
.dsh-mcp-tools-search input { width: 100%; max-width: 320px; }
.dsh-mcp-tool-list { display: flex; flex-direction: column; gap: 2px; max-height: 320px; overflow: auto; }
.dsh-mcp-tool {
  display: flex; align-items: flex-start; gap: 12px; padding: 6px 8px; border-radius: ${RADIUS_SM};
}
.dsh-mcp-tool:hover { background: ${COLORS.surfaceSubtle}; }
.dsh-mcp-tool-main { flex: 1; min-width: 0; }
.dsh-mcp-tool-name { font-family: ${MONO}; font-size: 12px; overflow-wrap: anywhere; }
.dsh-mcp-tool-desc { color: ${COLORS.tertiary}; font-size: 12px; overflow-wrap: anywhere; }
.dsh-mcp-tool-toggle { flex: none; }
.dsh-mcp-empty {
  display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 40px 16px; text-align: center;
  border: 1px dashed ${COLORS.border}; border-radius: ${RADIUS}; color: ${COLORS.secondary};
}
.dsh-mcp-empty strong { color: ${COLORS.text}; font-size: 14px; }
.dsh-mcp-account { border: 1px solid ${COLORS.border}; border-radius: ${RADIUS}; background: ${COLORS.surfaceSubtle}; }
.dsh-mcp-account summary { cursor: pointer; padding: 8px 12px; color: ${COLORS.secondary}; }
.dsh-mcp-account-body { padding: 0 12px 12px; }
.dsh-mcp-sources { border: 1px solid ${COLORS.border}; border-radius: ${RADIUS}; background: ${COLORS.surfaceSubtle}; }
.dsh-mcp-sources summary { cursor: pointer; padding: 10px 14px; color: ${COLORS.secondary}; }
.dsh-mcp-sources-body { display: flex; flex-direction: column; gap: 8px; padding: 0 14px 14px; }
.dsh-mcp-source-row { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.dsh-mcp-source-row code { font-family: ${MONO}; font-size: 11px; overflow-wrap: anywhere; }
.dsh-mcp-note { color: ${COLORS.tertiary}; font-size: 12px; margin: 0; }
.dsh-mcp-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 640px;
}
.dsh-mcp-crumb {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 4px;
  padding: 4px 8px 4px 2px;
  margin-left: -2px;
  border: 0;
  border-radius: ${RADIUS_SM};
  background: transparent;
  color: ${COLORS.secondary};
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
}
.dsh-mcp-crumb:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04)); color: ${COLORS.text}; }
.dsh-mcp-crumb:focus-visible { outline: none; box-shadow: ${FOCUS}; }
.dsh-mcp-detail-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${COLORS.text};
}
.dsh-mcp-failure {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: ${COLORS.danger};
  overflow-wrap: anywhere;
}
.dsh-mcp-editor { display: flex; flex-direction: column; gap: 12px; }
.dsh-mcp-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dsh-mcp-field > label, .dsh-mcp-field-label { color: ${COLORS.secondary}; font-size: 13px; line-height: 18px; }
.dsh-mcp-segments { align-self: flex-start; }
/* Input primitives draw their own frame on the wrapper: never restyle the inner <input>. */
.dsh-mcp-input-invalid { border-color: ${COLORS.danger}; }
.dsh-mcp-target {
  width: 100%; height: 32px; padding: 0 12px; border-radius: ${RADIUS};
  border: 0.5px solid ${COLORS.borderControl}; background: ${COLORS.surfaceSubtle}; color: ${COLORS.text};
  font: inherit; font-size: 13px;
}
.dsh-mcp-target:focus-visible { outline: none; border-color: ${COLORS.business}; }
.dsh-mcp-field-hint { color: ${COLORS.tertiary}; font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dsh-mcp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; }
.dsh-mcp-section-title { font-weight: 600; color: ${COLORS.text}; margin: 0; }
.dsh-mcp-rows {
  display: flex; flex-direction: column; gap: 8px;
  margin: 0; padding: 0; border: 0; min-width: 0;
}
.dsh-mcp-rows > legend { padding: 0; margin-bottom: 4px; }
.dsh-mcp-row {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 8px;
}
.dsh-mcp-row-input { min-width: 0; width: 100%; }
.dsh-mcp-row-key, .dsh-mcp-row-value { min-width: 0; width: 100%; }
/* Key/value rows align with the official CustomServers single-line four-column layout. */
.dsh-mcp-map-row {
  display: grid; align-items: center; gap: 8px;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr) auto auto;
}
.dsh-mcp-map-row[data-no-secret="true"] {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr) auto;
}
.dsh-mcp-row-flag { display: inline-flex; align-items: center; gap: 4px; color: ${COLORS.secondary}; font-size: 13px; white-space: nowrap; }
.dsh-mcp-row-remove { flex: none; }
.dsh-mcp-add-row {
  width: 100%; height: 32px; font-size: 13px; line-height: 20px;
  border: 1px dashed ${COLORS.borderL3}; border-radius: ${RADIUS};
}
.dsh-mcp-problems {
  margin: 0; padding-left: 18px;
  font-size: 13px; line-height: 18px; color: ${COLORS.danger};
}
.dsh-mcp-detail-footer {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  padding-top: 12px; border-top: 0.5px solid ${COLORS.borderL3};
}
.dsh-mcp-detail-footer-end {
  display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap;
  min-width: 0; margin-left: auto;
}
.dsh-mcp-probe-inline {
  overflow: hidden; max-width: 240px;
  font-size: 12px; line-height: 18px; color: ${COLORS.tertiary};
  text-overflow: ellipsis; white-space: nowrap;
}
.dsh-mcp-probe-inline[data-tone="error"] { color: ${COLORS.danger}; }
.dsh-mcp-advanced {
  border-top: 0.5px solid ${COLORS.borderL3}; padding-top: 10px;
}
.dsh-mcp-advanced summary {
  display: flex; align-items: center; gap: 6px; cursor: pointer;
  color: ${COLORS.secondary}; font-size: 13px; line-height: 18px; list-style: none;
}
.dsh-mcp-advanced summary::-webkit-details-marker { display: none; }
.dsh-mcp-advanced summary::before {
  content: ''; width: 0; height: 0; border-left: 4px solid currentColor; border-top: 4px solid transparent;
  border-bottom: 4px solid transparent; transition: transform 120ms ease;
}
.dsh-mcp-advanced[open] summary::before { transform: rotate(90deg); }
.dsh-mcp-advanced-body { display: flex; flex-direction: column; gap: 12px; margin-top: 10px; }
.dsh-mcp-danger {
  color: ${COLORS.danger};
  --dsh-button-outline-color: color-mix(in srgb, ${COLORS.danger} 30%, transparent);
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, ${COLORS.danger} 8%, transparent);
}
.dsh-mcp-import-dialog {
  width: min(480px, 100%); max-height: min(800px, 100%);
  color: ${COLORS.text}; font-size: 13px; line-height: 1.55;
}
.dsh-mcp-import-dialog * { box-sizing: border-box; }
.dsh-mcp-import-status { display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: 13px; line-height: 20px; color: ${COLORS.tertiary}; }
.dsh-mcp-import-notice { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 13px; line-height: 18px; color: ${COLORS.secondary}; overflow-wrap: anywhere; }
.dsh-mcp-import-preview { display: flex; flex-direction: column; gap: 12px; }
.dsh-mcp-import-sources { display: flex; flex-wrap: wrap; gap: 6px; }
.dsh-mcp-import-panels { display: grid; }
.dsh-mcp-import-panel {
  display: flex; flex-direction: column; gap: 16px; min-width: 0; max-height: min(388px, 50vh);
  margin: -4px; padding: 4px; overflow-y: auto; scroll-padding-block: 4px;
}
.dsh-mcp-import-panel[hidden] { display: none; }
.dsh-mcp-import-empty, .dsh-mcp-import-group-title { margin: 0; min-width: 0; font-size: 13px; line-height: 18px; overflow-wrap: anywhere; }
.dsh-mcp-import-empty { color: ${COLORS.tertiary}; }
.dsh-mcp-import-group { display: flex; flex-direction: column; gap: 8px; }
.dsh-mcp-import-group-title { font-weight: 500; color: ${COLORS.secondary}; }
.dsh-mcp-import-list { display: flex; flex-direction: column; gap: 12px; margin: 0; padding: 0; list-style: none; }
.dsh-mcp-import-item { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; row-gap: 4px; }
.dsh-mcp-import-pick { align-items: flex-start; min-width: 0; font-weight: 500; }
.dsh-mcp-import-tags { display: flex; flex-wrap: wrap; gap: 4px 6px; min-width: 0; margin-inline-start: 24px; padding-top: 0.5px; }
.dsh-mcp-import-hint {
  display: inline-flex; min-width: 0; max-width: 100%; padding: 0; border: 0;
  border-radius: 999px; background: none; font: inherit; color: inherit; cursor: pointer;
}
.dsh-mcp-import-buttons, .dsh-mcp-import-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; min-width: 0; }
.dsh-mcp-import-buttons { flex: 1; align-items: center; }
.dsh-mcp-import-picked { margin-inline-end: auto; font-size: 13px; line-height: 20px; color: ${COLORS.secondary}; }
.dsh-mcp-import-result { display: flex; align-items: flex-start; gap: 8px; }
.dsh-mcp-import-result-mark { display: inline-flex; flex: none; align-items: center; height: 20px; }
.dsh-mcp-import-result-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
.dsh-mcp-import-result-name { font-size: 14px; font-weight: 500; line-height: 20px; color: ${COLORS.text}; }
.dsh-mcp-import-result-outcome { font-size: 13px; line-height: 18px; color: ${COLORS.secondary}; }
.dsh-mcp-tag-note { color: ${COLORS.tertiary}; font-size: 11px; }
.dsh-mcp-probe { display: flex; flex-direction: column; gap: 10px; }
.dsh-mcp-probe-list { display: flex; flex-direction: column; gap: 2px; max-height: 280px; overflow: auto; }
.dsh-mcp-probe-item { font-family: ${MONO}; font-size: 12px; padding: 3px 6px; border-radius: ${RADIUS_SM}; background: ${COLORS.surfaceSubtle}; }
.dsh-mcp-kv { display: grid; grid-template-columns: max-content 1fr; gap: 4px 12px; font-size: 12px; }
.dsh-mcp-kv dt { color: ${COLORS.secondary}; }
.dsh-mcp-kv dd { margin: 0; overflow-wrap: anywhere; }
.dsh-mcp-oauth-link {
  display: inline-flex; align-items: center; gap: 6px; color: ${COLORS.business}; overflow-wrap: anywhere;
}
.dsh-mcp-loading { display: flex; align-items: center; gap: 8px; padding: 24px 0; color: ${COLORS.secondary}; }
.dsh-mcp-visually-hidden {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
@media (max-width: 767px) {
  .dsh-mcp-hero { flex-direction: column; }
  .dsh-mcp-hero-actions { width: 100%; }
  .dsh-mcp-card { padding: 12px; }
  .dsh-mcp-head-end { margin-left: 0; width: 100%; }
  .dsh-mcp-summary-total { margin-left: 0; }
  .dsh-mcp-source-row { flex-direction: column; gap: 2px; }
}
@media (max-width: 520px) {
  .dsh-mcp-map-row {
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas: 'key key remove' 'value flag remove';
  }
  .dsh-mcp-map-row[data-no-secret="true"] {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: 'key remove' 'value remove';
  }
  .dsh-mcp-map-row > .dsh-mcp-row-key { grid-area: key; }
  .dsh-mcp-map-row > .dsh-mcp-row-value { grid-area: value; }
  .dsh-mcp-map-row > .dsh-mcp-row-flag { grid-area: flag; }
  .dsh-mcp-map-row > .dsh-mcp-row-remove { grid-area: remove; }
}
`;
		/** Join truthy class names. */
		function cx(...names) {
			return names.filter((name) => typeof name === "string" && name !== "").join(" ");
		}
		/**
		* Copy text through the Clipboard API, falling back to a hidden textarea.
		* @param text - the text to copy.
		* @returns whether the copy succeeded.
		*/
		async function copyText(text) {
			try {
				if (typeof navigator !== "undefined" && navigator.clipboard !== void 0) {
					await navigator.clipboard.writeText(text);
					return true;
				}
			} catch {}
			if (typeof document === "undefined") return false;
			try {
				const area = document.createElement("textarea");
				area.value = text;
				area.setAttribute("readonly", "");
				area.style.position = "fixed";
				area.style.opacity = "0";
				document.body.appendChild(area);
				area.select();
				const copied = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
				area.remove();
				return copied;
			} catch {
				return false;
			}
		}
		//#endregion
		//#region lib/types/client/ServerCard.js
		/** One server row: official connector visual layout + official account section + enhanced runtime controls. */
		function targetSummary(row, t) {
			if (row.unreadable) return t("card.unreadable");
			if (row.transport === "stdio") {
				const cmd = [row.command, ...row.args].filter((part) => part !== "").join(" ");
				return cmd === "" ? "—" : cmd;
			}
			return row.url === "" ? "—" : row.url;
		}
		function ServerCard(props) {
			const { row, t, busy } = props;
			const [toolFilter, setToolFilter] = (0, react.useState)("");
			const status = (0, react.useMemo)(() => describeStatus(row.runtime, t), [row.runtime, t]);
			const tools = (0, react.useMemo)(() => {
				const needle = toolFilter.trim().toLocaleLowerCase();
				if (needle === "") return row.tools;
				return row.tools.filter((tool) => `${tool.name} ${tool.description}`.toLocaleLowerCase().includes(needle));
			}, [row.tools, toolFilter]);
			const sourceLabel = row.kind === "entry" ? t("scope.entry") : row.kind === "connector" ? t("scope.connector") : scopeLabel$1(row.scope, t);
			const canToggle = row.unreadable ? false : row.connector === void 0 ? row.writable : true;
			const canEdit = row.unreadable ? false : row.connector === void 0 ? row.writable : row.connector.editable;
			const canRemove = row.connector === void 0 ? row.writable : !row.connector.inherited;
			const oauth = row.oauth !== void 0;
			const needsAuthorization = oauth && row.runtime?.status.state === "waiting-authorization";
			const registrationNote = row.registration !== void 0 && row.registration.state !== "registered" && row.registration.state !== "disabled" ? registrationText(row, t) : void 0;
			return (0, react_jsx_runtime.jsxs)("article", {
				className: cx("dsh-mcp-card"),
				"data-disabled": !row.enabled,
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-card-top"),
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								className: cx("dsh-mcp-icon"),
								"aria-hidden": "true",
								children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.PluginArtworkDefault, { size: 36 })
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								className: cx("dsh-mcp-card-main"),
								children: [
									(0, react_jsx_runtime.jsxs)("div", {
										className: cx("dsh-mcp-card-head"),
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: cx("dsh-mcp-name"),
											children: row.name
										}), (0, react_jsx_runtime.jsxs)("span", {
											className: cx("dsh-mcp-head-tags"),
											children: [
												(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: row.kind === "file" ? "outline" : "info",
													children: sourceLabel
												}),
												row.compat ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "neutral",
													children: t("sources.compat")
												}) : null,
												row.compat ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "warning",
													children: t("card.readonly")
												}) : null,
												!row.unreadable ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "quiet",
													children: row.transport === "stdio" ? t("card.stdio") : t("card.http")
												}) : null,
												row.auth === "token" ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "neutral",
													children: t("editor.authToken")
												}) : null,
												oauth ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "info",
													children: t("card.oauth")
												}) : null,
												row.toolLoading === "on-demand" ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "neutral",
													children: t("editor.onDemand")
												}) : null,
												row.disabledTools.length > 0 ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
													tone: "warning",
													children: t("card.disabledTools", { count: row.disabledTools.length })
												}) : null
											]
										})]
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-summary-line"),
										title: targetSummary(row, t),
										children: targetSummary(row, t)
									}),
									row.rowError !== void 0 ? (0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-reason"),
										children: t("card.failed", { message: row.rowError })
									}) : null
								]
							}),
							(0, react_jsx_runtime.jsxs)("span", {
								className: cx("dsh-mcp-head-end"),
								children: [
									(0, react_jsx_runtime.jsxs)("span", {
										className: cx("dsh-mcp-status"),
										"data-tone": status.tone,
										children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
											state: status.tone,
											size: 8
										}), status.label]
									}),
									(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
										label: t("card.settings"),
										side: "bottom",
										portal: true,
										delayMs: 300,
										disabled: !canEdit,
										children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "ghost",
											size: "sm",
											icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconSettingsOutlineRegular, { size: 14 }),
											"aria-label": t("card.settings"),
											disabled: busy || !canEdit,
											onClick: () => {
												props.onEdit(row);
											}
										})
									}),
									(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
										checked: row.enabled,
										disabled: busy || !canToggle,
										label: t(row.enabled ? "action.disable" : "action.enable"),
										title: canToggle ? void 0 : row.unreadable ? t("card.unreadable") : t("card.readonly"),
										onChange: (next) => {
											props.onToggle(row, next);
										}
									})
								]
							})
						]
					}),
					row.cwd !== "" || row.kind === "file" && row.path !== void 0 ? (0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-meta"),
						children: [row.cwd !== "" ? (0, react_jsx_runtime.jsxs)("span", {
							title: row.cwd,
							children: [
								t("card.cwd"),
								": ",
								(0, react_jsx_runtime.jsx)("code", { children: row.cwd })
							]
						}) : null, row.kind === "file" && row.path !== void 0 ? (0, react_jsx_runtime.jsxs)("span", {
							title: row.path,
							children: [
								t("card.path"),
								": ",
								(0, react_jsx_runtime.jsx)("code", { children: row.path })
							]
						}) : null]
					}) : null,
					status.detail !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-detail"),
						children: status.detail
					}) : null,
					registrationNote !== void 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-inline-note"),
						"data-tone": row.registration?.state === "conflict" ? "error" : void 0,
						children: registrationNote
					}) : null,
					row.shadowed.length > 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-inline-note"),
						children: t("card.shadowed", { scopes: row.shadowed.map((scope) => scopeLabel$1(scope, t)).join(", ") })
					}) : null,
					row.conflict ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-inline-note"),
						"data-tone": "error",
						children: t("registration.conflict")
					}) : null,
					row.kind === "entry" ? (0, react_jsx_runtime.jsx)("p", {
						className: cx("dsh-mcp-note"),
						children: t("card.entryHint")
					}) : null,
					row.kind === "connector" ? (0, react_jsx_runtime.jsx)("p", {
						className: cx("dsh-mcp-note"),
						children: row.connector?.editable === true ? t("card.connectorHint") : t("card.connectorReadonly")
					}) : null,
					oauth ? props.renderAccount === void 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-inline-note"),
						"data-tone": "warning",
						children: t("card.accountsUnavailable")
					}) : (0, react_jsx_runtime.jsxs)("details", {
						className: cx("dsh-mcp-account"),
						open: needsAuthorization,
						children: [(0, react_jsx_runtime.jsx)("summary", { children: t("card.account") }), (0, react_jsx_runtime.jsx)("div", {
							className: cx("dsh-mcp-account-body"),
							children: props.renderAccount(row.name, "section")
						})]
					}) : null,
					(0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-actions"),
						children: [
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineRegular, { size: 14 }),
								disabled: busy || row.unreadable,
								onClick: () => {
									props.onRestart(row);
								},
								children: t("action.restart")
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlayOutlineRegular, { size: 14 }),
								disabled: busy || row.unreadable,
								onClick: () => {
									props.onProbe(row);
								},
								children: t("action.probe")
							}),
							(0, react_jsx_runtime.jsxs)("span", {
								className: cx("dsh-mcp-actions-end"),
								children: [
									!row.unreadable ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "ghost",
										size: "sm",
										icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCopyOutlineRegular, { size: 14 }),
										disabled: busy,
										onClick: () => {
											props.onCopy(row);
										},
										children: t("copyJson")
									}) : null,
									canEdit ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "ghost",
										size: "sm",
										icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconEditOutlineRegular, { size: 14 }),
										disabled: busy,
										onClick: () => {
											props.onEdit(row);
										},
										children: t("edit")
									}) : null,
									canRemove ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "ghost",
										size: "sm",
										className: cx("dsh-mcp-danger"),
										icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconTrashOutlineRegular, { size: 14 }),
										disabled: busy,
										onClick: () => {
											props.onDelete(row);
										},
										children: t("delete")
									}) : null
								]
							})
						]
					}),
					row.tools.length > 0 ? (0, react_jsx_runtime.jsxs)("details", {
						className: cx("dsh-mcp-tools"),
						children: [(0, react_jsx_runtime.jsxs)("summary", { children: [
							t("card.tools"),
							" · ",
							t("card.toolCount", { count: row.tools.length })
						] }), (0, react_jsx_runtime.jsxs)("div", {
							className: cx("dsh-mcp-tools-body"),
							children: [
								row.toolLoading === "on-demand" ? (0, react_jsx_runtime.jsx)("p", {
									className: cx("dsh-mcp-note"),
									children: t("card.onDemand")
								}) : null,
								row.tools.length > 6 ? (0, react_jsx_runtime.jsx)("div", {
									className: cx("dsh-mcp-tools-search"),
									children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										type: "search",
										value: toolFilter,
										placeholder: t("tool.search"),
										"aria-label": t("tool.search"),
										onChange: (event) => {
											setToolFilter(event.target.value);
										}
									})
								}) : null,
								(0, react_jsx_runtime.jsx)("div", {
									className: cx("dsh-mcp-tool-list"),
									children: tools.map((tool) => (0, react_jsx_runtime.jsxs)("div", {
										className: cx("dsh-mcp-tool"),
										children: [(0, react_jsx_runtime.jsxs)("div", {
											className: cx("dsh-mcp-tool-main"),
											children: [(0, react_jsx_runtime.jsx)("div", {
												className: cx("dsh-mcp-tool-name"),
												children: tool.name
											}), tool.description !== "" ? (0, react_jsx_runtime.jsx)("div", {
												className: cx("dsh-mcp-tool-desc"),
												children: tool.description
											}) : null]
										}), (0, react_jsx_runtime.jsx)("div", {
											className: cx("dsh-mcp-tool-toggle"),
											children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
												checked: tool.enabled,
												disabled: busy,
												label: t(tool.enabled ? "tool.disable" : "tool.enable"),
												onChange: (next) => {
													props.onToolToggle(row, tool.name, next);
												}
											})
										})]
									}, tool.name))
								})
							]
						})]
					}) : (0, react_jsx_runtime.jsxs)("details", {
						className: cx("dsh-mcp-tools"),
						children: [(0, react_jsx_runtime.jsx)("summary", { children: t("card.tools") }), (0, react_jsx_runtime.jsxs)("div", {
							className: cx("dsh-mcp-tools-body"),
							children: [(0, react_jsx_runtime.jsx)("p", {
								className: cx("dsh-mcp-note"),
								children: t("card.noTools")
							}), row.toolLoading === "on-demand" ? (0, react_jsx_runtime.jsx)("p", {
								className: cx("dsh-mcp-note"),
								children: t("card.onDemand")
							}) : null]
						})]
					})
				]
			});
		}
		function scopeLabel$1(scope, t) {
			switch (scope) {
				case "project": return t("scope.project");
				case "profile": return t("scope.profile");
				case "user": return t("scope.user");
				default: return t("scope.connector");
			}
		}
		function registrationText(row, t) {
			const registration = row.registration;
			if (registration === void 0) return void 0;
			switch (registration.state) {
				case "missing-env": return t("registration.missingEnv", { names: (registration.missing ?? []).join(", ") });
				case "invalid": return t("registration.invalid", { error: registration.error ?? "" });
				case "conflict": return t("registration.conflict");
				case "error": return t("registration.error", { error: registration.error ?? "" });
				default: return;
			}
		}
		//#endregion
		//#region lib/types/client/ServerEditor.js
		/**
		* The create/edit page for one MCP server, unified with the official
		* `ServerDetail` layout: back navigation, optional failure and OAuth account
		* header, single-column form, four-column key/value rows, inline validation
		* list, and bottom footer with delete, connection test, cancel, and save.
		*/
		function probeText(probe, t) {
			switch (probe.status) {
				case "running": return t("editor.probing");
				case "passed": return t("editor.probePassed", { count: probe.toolCount });
				case "failed": return t("editor.probeFailed", { message: probe.message });
			}
		}
		function ServerEditor(props) {
			const { t, row } = props;
			const [draft, setDraft] = (0, react.useState)(props.draft);
			const [submitted, setSubmitted] = (0, react.useState)(false);
			const [issues, setIssues] = (0, react.useState)([]);
			const [confirmingStdio, setConfirmingStdio] = (0, react.useState)(false);
			const [stdioAck, setStdioAck] = (0, react.useState)(false);
			const [probeState, setProbeState] = (0, react.useState)(void 0);
			const editing = row !== void 0;
			const isConnector = draft.target === "connector";
			const showSecretToggle = draft.target !== "entry";
			const auth = effectiveAuth(draft);
			const hasProfileFile = props.hasProfileFile ?? false;
			const changed = (0, react.useMemo)(() => JSON.stringify(draft) !== JSON.stringify(props.draft), [draft, props.draft]);
			const patch = (fields) => {
				setDraft((current) => {
					const next = {
						...current,
						...fields
					};
					if (submitted) setIssues(validateDraft(next, props.takenNames ?? []));
					return next;
				});
			};
			const targetOptions = (0, react.useMemo)(() => [
				{
					value: "connector",
					label: t("editor.targetConnector"),
					disabled: !props.connectorWritable,
					title: props.connectorWritable ? void 0 : t("editor.noConnectorWrite")
				},
				{
					value: "entry",
					label: t("editor.targetEntry"),
					disabled: !props.entryWritable,
					title: props.entryWritable ? void 0 : t("editor.noEntryWrite")
				},
				{
					value: "project",
					label: t("editor.targetProject"),
					disabled: !props.hasWorkspace || !props.hasProjectSelection,
					title: props.hasWorkspace ? void 0 : t("editor.noWorkspace")
				},
				{
					value: "profile",
					label: t("editor.targetProfile"),
					disabled: !hasProfileFile,
					title: hasProfileFile ? void 0 : t("editor.noProfileFile")
				},
				{
					value: "user",
					label: t("editor.targetUser")
				}
			], [
				props.connectorWritable,
				props.entryWritable,
				props.hasWorkspace,
				props.hasProjectSelection,
				hasProfileFile,
				t
			]);
			const submit = () => {
				setSubmitted(true);
				const found = validateDraft(draft, props.takenNames ?? []);
				setIssues(found);
				if (found.length > 0) return;
				if (isConnector && draft.transport === "stdio" && (row === void 0 || row.enabled)) {
					setStdioAck(false);
					setConfirmingStdio(true);
					return;
				}
				props.onSave(draft);
			};
			const runProbe = () => {
				if (row === void 0 || props.onProbe === void 0) return;
				setProbeState({ status: "running" });
				props.onProbe(row).then((result) => {
					if (result.ok) setProbeState({
						status: "passed",
						toolCount: result.toolCount
					});
					else setProbeState({
						status: "failed",
						message: result.message
					});
				});
			};
			const problemsRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const list = problemsRef.current;
				if (!submitted || issues.length === 0 || list === null || typeof list.scrollIntoView !== "function") return;
				list.scrollIntoView({ block: "nearest" });
			}, [submitted, issues]);
			const nameInvalid = submitted && (issues.includes("name") || issues.includes("nameTaken") || issues.includes("nameOAuth"));
			const showAccount = editing && row.oauth !== void 0 && row.enabled;
			const canProbe = editing && row.enabled && !row.unreadable && props.onProbe !== void 0;
			const probeSummary = probeState === void 0 ? void 0 : probeText(probeState, t);
			return (0, react_jsx_runtime.jsxs)("div", {
				className: cx("dsh-mcp-detail"),
				"data-mcp-editor-page": editing ? row.name : "",
				children: [
					(0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: cx("dsh-mcp-crumb"),
						"aria-label": t("editor.backToList", { title: t("title") }),
						onClick: props.onClose,
						children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronLeftOutlineMedium, { size: 14 }), (0, react_jsx_runtime.jsx)("span", { children: t("title") })]
					}),
					(0, react_jsx_runtime.jsx)("h3", {
						className: cx("dsh-mcp-detail-title"),
						children: editing ? t("editor.edit", { name: row.name }) : t("editor.new")
					}),
					editing && row.rowError !== void 0 ? (0, react_jsx_runtime.jsx)("p", {
						className: cx("dsh-mcp-failure"),
						children: t("card.failed", { message: row.rowError })
					}) : null,
					showAccount ? props.renderAccount === void 0 ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-inline-note"),
						"data-tone": "warning",
						children: t("card.accountsUnavailable")
					}) : props.renderAccount(row.name, "section") : null,
					(0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-editor"),
						children: [
							(0, react_jsx_runtime.jsxs)("label", {
								className: cx("dsh-mcp-field"),
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.target")
									}),
									(0, react_jsx_runtime.jsx)("select", {
										className: cx("dsh-mcp-target"),
										value: draft.target,
										disabled: props.busy || editing && draft.target === "entry" && !props.entryWritable,
										onChange: (event) => {
											patch({ target: event.target.value });
										},
										children: targetOptions.map((option) => (0, react_jsx_runtime.jsx)("option", {
											value: option.value,
											disabled: option.disabled,
											title: option.title,
											children: option.label
										}, option.value))
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-hint"),
										children: isConnector ? t("editor.targetHintConnector") : draft.target === "entry" ? t("editor.targetHintEntry") : t("editor.targetHintFile")
									}),
									!props.hasWorkspace ? (0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-hint"),
										children: t("editor.noWorkspace")
									}) : !props.hasProjectSelection ? (0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-hint"),
										children: t("editor.noProject")
									}) : null,
									!props.entryWritable ? (0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-hint"),
										children: t("editor.noEntryWrite")
									}) : null
								]
							}),
							(0, react_jsx_runtime.jsxs)("label", {
								className: cx("dsh-mcp-field"),
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.name")
									}),
									(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										className: cx(nameInvalid && "dsh-mcp-input-invalid"),
										value: draft.name,
										placeholder: "codebase-memory",
										spellCheck: false,
										disabled: props.busy || editing && isConnector,
										"aria-invalid": nameInvalid,
										onChange: (event) => {
											patch({ name: event.target.value });
										}
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-hint"),
										children: editing && isConnector ? t("editor.connectorRenameHint") : t("editor.nameHint")
									})
								]
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								className: cx("dsh-mcp-field"),
								children: [(0, react_jsx_runtime.jsx)("span", {
									className: cx("dsh-mcp-field-label"),
									children: t("editor.transport")
								}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
									id: "dsh-mcp-transport",
									className: cx("dsh-mcp-segments"),
									label: t("editor.transport"),
									value: draft.transport,
									options: [{
										value: "stdio",
										label: t("editor.stdio")
									}, {
										value: "streamable-http",
										label: t("editor.remote")
									}],
									onChange: (transport) => {
										patch({ transport });
									},
									disabled: props.busy
								})]
							}),
							draft.transport === "stdio" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								(0, react_jsx_runtime.jsxs)("label", {
									className: cx("dsh-mcp-field"),
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.command")
									}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										className: cx(submitted && issues.includes("command") && "dsh-mcp-input-invalid"),
										value: draft.command,
										placeholder: "npx",
										spellCheck: false,
										disabled: props.busy,
										"aria-invalid": submitted && issues.includes("command"),
										onChange: (event) => {
											patch({ command: event.target.value });
										}
									})]
								}),
								(0, react_jsx_runtime.jsxs)("fieldset", {
									className: cx("dsh-mcp-rows"),
									children: [
										(0, react_jsx_runtime.jsx)("legend", {
											className: cx("dsh-mcp-field-label"),
											children: t("editor.args")
										}),
										draft.args.map((arg, index) => (0, react_jsx_runtime.jsxs)("div", {
											className: cx("dsh-mcp-row"),
											children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
												className: cx("dsh-mcp-row-input"),
												value: arg,
												spellCheck: false,
												disabled: props.busy,
												"aria-label": `${t("editor.args")} ${String(index + 1)}`,
												onChange: (event) => {
													const args = [...draft.args];
													args[index] = event.target.value;
													patch({ args });
												}
											}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
												variant: "ghost",
												size: "sm",
												className: cx("dsh-mcp-row-remove"),
												icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCloseOutlineRegular, { size: 13 }),
												"aria-label": t("editor.removeArg"),
												disabled: props.busy,
												onClick: () => {
													patch({ args: draft.args.filter((_, position) => position !== index) });
												}
											})]
										}, index)),
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "ghost",
											size: "sm",
											className: cx("dsh-mcp-add-row"),
											icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlusOutlineRegular, { size: 13 }),
											disabled: props.busy,
											onClick: () => {
												patch({ args: [...draft.args, ""] });
											},
											children: t("editor.addArg")
										})
									]
								}),
								(0, react_jsx_runtime.jsx)(MapRows, {
									label: t("editor.env"),
									addLabel: t("editor.addEnv"),
									rows: draft.env,
									busy: props.busy,
									showSecret: showSecretToggle,
									isConnector,
									t,
									onChange: (env) => {
										patch({ env });
									}
								}),
								(0, react_jsx_runtime.jsxs)("label", {
									className: cx("dsh-mcp-field"),
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.cwd")
									}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										value: draft.cwd,
										placeholder: "/home/user/project",
										spellCheck: false,
										disabled: props.busy,
										onChange: (event) => {
											patch({ cwd: event.target.value });
										}
									})]
								})
							] }) : (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								(0, react_jsx_runtime.jsxs)("label", {
									className: cx("dsh-mcp-field"),
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.url")
									}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										className: cx(submitted && issues.includes("url") && "dsh-mcp-input-invalid"),
										value: draft.url,
										placeholder: "https://",
										spellCheck: false,
										disabled: props.busy,
										"aria-invalid": submitted && issues.includes("url"),
										onChange: (event) => {
											patch({ url: event.target.value });
										}
									})]
								}),
								(0, react_jsx_runtime.jsxs)("div", {
									className: cx("dsh-mcp-field"),
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.auth")
									}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
										id: "dsh-mcp-auth",
										className: cx("dsh-mcp-segments"),
										label: t("editor.auth"),
										value: auth,
										options: [
											{
												value: "none",
												label: t("editor.authNone")
											},
											{
												value: "token",
												label: t("editor.authToken")
											},
											{
												value: "oauth",
												label: t("editor.authOAuth")
											}
										],
										onChange: (nextAuth) => {
											patch({
												auth: nextAuth,
												oauthEnabled: nextAuth === "oauth"
											});
										},
										disabled: props.busy
									})]
								}),
								auth === "token" ? (0, react_jsx_runtime.jsxs)("label", {
									className: cx("dsh-mcp-field"),
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-field-label"),
										children: t("editor.token")
									}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
										className: cx(submitted && issues.includes("token") && "dsh-mcp-input-invalid"),
										type: "password",
										value: draft.token,
										placeholder: draft.tokenRef !== void 0 ? t("editor.storedSecret") : void 0,
										spellCheck: false,
										disabled: props.busy,
										"aria-invalid": submitted && issues.includes("token"),
										onChange: (event) => {
											patch({ token: event.target.value });
										}
									})]
								}) : null,
								auth === "oauth" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									!isConnector ? (0, react_jsx_runtime.jsxs)("label", {
										className: cx("dsh-mcp-field"),
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: cx("dsh-mcp-field-label"),
											children: t("editor.credentialKey")
										}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
											className: cx(submitted && issues.includes("oauthKey") && "dsh-mcp-input-invalid"),
											value: draft.oauthCredentialKey,
											placeholder: "mcp-client/example",
											spellCheck: false,
											disabled: props.busy,
											"aria-invalid": submitted && issues.includes("oauthKey"),
											onChange: (event) => {
												patch({ oauthCredentialKey: event.target.value });
											}
										})]
									}) : null,
									(0, react_jsx_runtime.jsxs)("label", {
										className: cx("dsh-mcp-field"),
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: cx("dsh-mcp-field-label"),
											children: t("editor.clientId")
										}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
											value: draft.oauthClientId,
											spellCheck: false,
											disabled: props.busy,
											onChange: (event) => {
												patch({ oauthClientId: event.target.value });
											}
										})]
									}),
									(0, react_jsx_runtime.jsxs)("label", {
										className: cx("dsh-mcp-field"),
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: cx("dsh-mcp-field-label"),
											children: t("editor.scope")
										}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
											value: draft.oauthScope,
											spellCheck: false,
											disabled: props.busy,
											onChange: (event) => {
												patch({ oauthScope: event.target.value });
											}
										})]
									})
								] }) : null,
								(0, react_jsx_runtime.jsx)(MapRows, {
									label: t("editor.headers"),
									addLabel: t("editor.addHeader"),
									rows: draft.headers,
									busy: props.busy,
									showSecret: showSecretToggle,
									isConnector,
									t,
									onChange: (headers) => {
										patch({ headers });
									}
								})
							] }),
							isConnector ? null : (0, react_jsx_runtime.jsxs)("details", {
								className: cx("dsh-mcp-advanced"),
								children: [(0, react_jsx_runtime.jsx)("summary", { children: t("editor.advanced") }), (0, react_jsx_runtime.jsxs)("div", {
									className: cx("dsh-mcp-advanced-body"),
									children: [
										(0, react_jsx_runtime.jsxs)("div", {
											className: cx("dsh-mcp-grid"),
											children: [
												(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.startupTimeout")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.startupTimeoutMs,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ startupTimeoutMs: event.target.value });
														}
													})]
												}),
												(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.closeTimeout")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.closeTimeoutMs,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ closeTimeoutMs: event.target.value });
														}
													})]
												}),
												(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.toolCallTimeout")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.toolCallTimeoutMs,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ toolCallTimeoutMs: event.target.value });
														}
													})]
												}),
												draft.transport === "streamable-http" && auth === "oauth" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.requestTimeout")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.oauthRequestTimeout,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ oauthRequestTimeout: event.target.value });
														}
													})]
												}), (0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.authorizationTimeout")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.oauthAuthorizationTimeout,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ oauthAuthorizationTimeout: event.target.value });
														}
													})]
												})] }) : null
											]
										}),
										(0, react_jsx_runtime.jsxs)("div", {
											className: cx("dsh-mcp-field"),
											children: [
												(0, react_jsx_runtime.jsx)("span", {
													className: cx("dsh-mcp-field-label"),
													children: t("editor.toolLoading")
												}),
												(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
													id: "dsh-mcp-tool-loading",
													className: cx("dsh-mcp-segments"),
													label: t("editor.toolLoading"),
													value: draft.toolLoading,
													options: [{
														value: "eager",
														label: t("editor.eager")
													}, {
														value: "on-demand",
														label: t("editor.onDemand")
													}],
													onChange: (toolLoading) => {
														patch({ toolLoading });
													},
													disabled: props.busy
												}),
												draft.toolLoading === "on-demand" ? (0, react_jsx_runtime.jsx)("span", {
													className: cx("dsh-mcp-field-hint"),
													children: t("editor.onDemandHint")
												}) : null
											]
										}),
										(0, react_jsx_runtime.jsx)("div", {
											className: cx("dsh-mcp-field"),
											children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Checkbox, {
												checked: draft.reconnectEnabled,
												label: t("editor.reconnectEnabled"),
												disabled: props.busy,
												onChange: (reconnectEnabled) => {
													patch({ reconnectEnabled });
												}
											})
										}),
										draft.reconnectEnabled ? (0, react_jsx_runtime.jsxs)("div", {
											className: cx("dsh-mcp-grid"),
											children: [
												(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.initialDelay")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.reconnectInitial,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ reconnectInitial: event.target.value });
														}
													})]
												}),
												(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.maxDelay")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.reconnectMax,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ reconnectMax: event.target.value });
														}
													})]
												}),
												(0, react_jsx_runtime.jsxs)("label", {
													className: cx("dsh-mcp-field"),
													children: [(0, react_jsx_runtime.jsx)("span", {
														className: cx("dsh-mcp-field-label"),
														children: t("editor.maxAttempts")
													}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
														value: draft.reconnectAttempts,
														inputMode: "numeric",
														disabled: props.busy,
														onChange: (event) => {
															patch({ reconnectAttempts: event.target.value });
														}
													})]
												})
											]
										}) : null
									]
								})]
							}),
							submitted && issues.length > 0 ? (0, react_jsx_runtime.jsx)("ul", {
								ref: problemsRef,
								className: cx("dsh-mcp-problems"),
								role: "alert",
								children: issues.map((issue) => (0, react_jsx_runtime.jsx)("li", { children: t(issueKey(issue)) }, issue))
							}) : null
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-detail-footer"),
						children: [editing && props.onDelete !== void 0 ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "outline",
							className: cx("dsh-mcp-danger"),
							icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconTrashOutlineRegular, { size: 14 }),
							disabled: props.busy,
							onClick: () => {
								props.onDelete?.(row);
							},
							children: t("delete")
						}) : null, (0, react_jsx_runtime.jsxs)("div", {
							className: cx("dsh-mcp-detail-footer-end"),
							children: [
								probeSummary !== void 0 ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
									label: probeSummary,
									side: "top",
									delayMs: 200,
									maxWidth: 320,
									portal: true,
									onlyWhenClipped: true,
									openOnClick: true,
									children: (0, react_jsx_runtime.jsx)("span", {
										className: cx("dsh-mcp-probe-inline"),
										"data-tone": probeState?.status === "failed" ? "error" : void 0,
										children: probeSummary
									})
								}) : null,
								canProbe ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "outline",
									disabled: props.busy || changed || probeState?.status === "running",
									onClick: runProbe,
									children: t("editor.probe")
								}) : null,
								(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "outline",
									onClick: props.onClose,
									disabled: props.busy,
									children: t("cancel")
								}),
								(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "primary",
									onClick: submit,
									disabled: props.busy,
									children: props.busy ? t("saving") : t("save")
								})
							]
						})]
					}),
					(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.RiskConfirmation, {
						open: confirmingStdio,
						title: t("stdio.title"),
						description: t("stdio.body", { command: draft.command.trim() }),
						acknowledgeLabel: t("stdio.acknowledge"),
						cancelLabel: t("cancel"),
						closeLabel: t("close"),
						confirmLabel: t("stdio.confirm"),
						acknowledged: stdioAck,
						disabled: props.busy,
						onAcknowledgedChange: setStdioAck,
						onCancel: () => {
							setConfirmingStdio(false);
						},
						onConfirm: () => {
							setConfirmingStdio(false);
							props.onSave(draft);
						}
					})
				]
			});
		}
		function MapRows(props) {
			const { t } = props;
			return (0, react_jsx_runtime.jsxs)("fieldset", {
				className: cx("dsh-mcp-rows"),
				children: [
					(0, react_jsx_runtime.jsx)("legend", {
						className: cx("dsh-mcp-field-label"),
						children: props.label
					}),
					props.rows.map((row, index) => (0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-map-row"),
						"data-no-secret": !props.showSecret ? "true" : void 0,
						children: [
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
								className: cx("dsh-mcp-row-key"),
								value: row.key,
								placeholder: t("editor.keyPlaceholder"),
								spellCheck: false,
								title: row.key,
								disabled: props.busy,
								"aria-label": `${props.label} ${t("editor.keyPlaceholder")} ${String(index + 1)}`,
								onChange: (event) => {
									const rows = props.rows.map((entry, position) => position === index ? {
										...entry,
										key: event.target.value
									} : entry);
									props.onChange(rows);
								}
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
								className: cx("dsh-mcp-row-value"),
								type: props.isConnector && row.secret ? "password" : "text",
								value: row.value,
								placeholder: row.configured ? props.isConnector ? t("editor.storedSecret") : t("editor.secretKept") : t("editor.valuePlaceholder"),
								spellCheck: false,
								disabled: props.busy,
								"aria-label": `${props.label} ${t("editor.valuePlaceholder")} ${String(index + 1)}`,
								onChange: (event) => {
									const rows = props.rows.map((entry, position) => position === index ? {
										...entry,
										value: event.target.value
									} : entry);
									props.onChange(rows);
								}
							}),
							props.showSecret ? (0, react_jsx_runtime.jsx)("span", {
								className: cx("dsh-mcp-row-flag"),
								children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Checkbox, {
									checked: row.secret,
									label: t("editor.secret"),
									disabled: props.busy,
									onChange: (secret) => {
										const rows = props.rows.map((entry, position) => position === index ? props.isConnector ? {
											key: entry.key,
											value: "",
											secret,
											configured: false
										} : {
											...entry,
											secret
										} : entry);
										props.onChange(rows);
									}
								})
							}) : null,
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "ghost",
								size: "sm",
								className: cx("dsh-mcp-row-remove"),
								icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCloseOutlineRegular, { size: 13 }),
								"aria-label": t("editor.removeRow"),
								disabled: props.busy,
								onClick: () => {
									props.onChange(props.rows.filter((_, position) => position !== index));
								}
							})
						]
					}, index)),
					props.showSecret && props.rows.some((row) => row.configured) ? (0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-field-hint"),
						children: t("editor.secretHint")
					}) : null,
					(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
						variant: "ghost",
						size: "sm",
						className: cx("dsh-mcp-add-row"),
						icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlusOutlineRegular, { size: 13 }),
						disabled: props.busy,
						onClick: () => {
							props.onChange([...props.rows, {
								key: "",
								value: "",
								secret: false,
								configured: false
							}]);
						},
						children: props.addLabel
					})
				]
			});
		}
		//#endregion
		//#region lib/types/client/ProbeDialog.js
		/** The probe dialog: one throwaway connection that reports what the server advertises. */
		function ProbeDialog(props) {
			const { t, name } = props;
			const [state, setState] = (0, react.useState)({ phase: "running" });
			const runId = (0, react.useRef)(0);
			const run = () => {
				const current = ++runId.current;
				setState({ phase: "running" });
				props.run(name).then((outcome) => {
					if (runId.current !== current) return;
					setState(outcome.ok ? {
						phase: "result",
						result: outcome.result
					} : {
						phase: "rpc-failure",
						message: outcome.message
					});
				}, (error) => {
					if (runId.current !== current) return;
					setState({
						phase: "rpc-failure",
						message: error instanceof Error ? error.message : String(error)
					});
				});
			};
			(0, react.useEffect)(() => {
				run();
				return () => {
					runId.current += 1;
				};
			}, [name]);
			return (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Modal, {
				open: true,
				onClose: props.onClose,
				title: t("probe.title", { name }),
				closeLabel: t("close"),
				footer: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
					variant: "primary",
					onClick: props.onClose,
					children: t("probe.done")
				}),
				children: (0, react_jsx_runtime.jsxs)("div", {
					className: cx("dsh-mcp-probe"),
					children: [
						state.phase === "running" ? (0, react_jsx_runtime.jsx)("p", { children: t("probe.running") }) : null,
						state.phase === "result" && state.result.ok ? (0, react_jsx_runtime.jsx)(ProbeSuccess, {
							result: state.result,
							t
						}) : null,
						state.phase === "result" && !state.result.ok ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							(0, react_jsx_runtime.jsxs)("div", {
								className: cx("dsh-mcp-status"),
								"data-tone": "error",
								children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: "error",
									size: 8
								}), t("probe.failure")]
							}),
							(0, react_jsx_runtime.jsxs)("dl", {
								className: cx("dsh-mcp-kv"),
								children: [
									(0, react_jsx_runtime.jsx)("dt", { children: t("probe.stage") }),
									(0, react_jsx_runtime.jsx)("dd", { children: state.result.stage === "connect" ? t("probe.stageConnect") : t("probe.stageList") }),
									(0, react_jsx_runtime.jsx)("dt", { children: t("probe.duration") }),
									(0, react_jsx_runtime.jsxs)("dd", { children: [state.result.durationMs, " ms"] })
								]
							}),
							(0, react_jsx_runtime.jsx)("p", {
								className: cx("dsh-mcp-detail"),
								children: state.result.message
							}),
							(0, react_jsx_runtime.jsx)("p", {
								className: cx("dsh-mcp-note"),
								children: state.result.closeConfirmed ? t("probe.closeConfirmed") : t("probe.cleanupError", { error: state.result.cleanupError ?? "" })
							})
						] }) : null,
						state.phase === "rpc-failure" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsxs)("div", {
							className: cx("dsh-mcp-status"),
							"data-tone": "error",
							children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
								state: "error",
								size: 8
							}), t("probe.failure")]
						}), (0, react_jsx_runtime.jsx)("p", {
							className: cx("dsh-mcp-detail"),
							children: state.message
						})] }) : null,
						(0, react_jsx_runtime.jsx)("div", { children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "outline",
							size: "sm",
							onClick: run,
							children: t("probe.again")
						}) })
					]
				})
			});
		}
		function ProbeSuccess(props) {
			const { result, t } = props;
			return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				(0, react_jsx_runtime.jsxs)("div", {
					className: cx("dsh-mcp-status"),
					"data-tone": "done",
					children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
						state: "done",
						size: 8
					}), t("probe.success")]
				}),
				(0, react_jsx_runtime.jsxs)("dl", {
					className: cx("dsh-mcp-kv"),
					children: [
						result.serverInfo !== void 0 ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)("dt", { children: t("probe.server") }), (0, react_jsx_runtime.jsxs)("dd", { children: [
							result.serverInfo.name,
							" ",
							result.serverInfo.version
						] })] }) : null,
						(0, react_jsx_runtime.jsx)("dt", { children: t("probe.duration") }),
						(0, react_jsx_runtime.jsxs)("dd", { children: [result.durationMs, " ms"] }),
						(0, react_jsx_runtime.jsx)("dt", { children: t("probe.tools") }),
						(0, react_jsx_runtime.jsx)("dd", { children: result.toolNames.length === 0 ? t("probe.empty") : String(result.toolNames.length) })
					]
				}),
				result.truncated ? (0, react_jsx_runtime.jsx)("p", {
					className: cx("dsh-mcp-note"),
					children: t("probe.truncated")
				}) : null,
				(0, react_jsx_runtime.jsx)("div", {
					className: cx("dsh-mcp-probe-list"),
					children: result.toolNames.map((tool) => (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-probe-item"),
						children: tool
					}, tool))
				}),
				(0, react_jsx_runtime.jsx)("p", {
					className: cx("dsh-mcp-note"),
					children: result.closeConfirmed ? t("probe.closeConfirmed") : result.cleanupError === void 0 ? null : t("probe.cleanupError", { error: result.cleanupError })
				})
			] });
		}
		//#endregion
		//#region lib/types/client/ImportServersDialog.js
		/**
		* Import MCP servers dialog, aligned with `@deepseek-ai/dsh-client-ui-connectors`:
		* invokes the official `connectors` Remote (`scanImports` / `importServers`) and
		* renders the same 4-source Pill switcher, project grouping, conflict/blocked
		* tags with Tooltip, local-command RiskConfirmation, and per-item outcomes.
		*/
		const SOURCES_ID = "dsh-mcp-import-source";
		function folderOf(path) {
			return path.split(/[\\/]/).filter((part) => part !== "").at(-1) ?? path;
		}
		function groupsOf(servers) {
			const groups = /* @__PURE__ */ new Map();
			for (const item of servers) groups.set(item.project, [...groups.get(item.project) ?? [], item]);
			return [...groups];
		}
		function nameKey(item) {
			return credentialRef(item.name, "");
		}
		function defaultPicks(items) {
			const names = /* @__PURE__ */ new Set();
			const picked = /* @__PURE__ */ new Set();
			for (const item of items) {
				if (item.blocked !== void 0 || item.project !== void 0 || item.disabled || names.has(nameKey(item))) continue;
				names.add(nameKey(item));
				picked.add(item.id);
			}
			return picked;
		}
		function serversOf(sources) {
			return sources.flatMap((source) => source.state === "read" ? source.servers : []);
		}
		function blockReason(block, t) {
			if (block.kind === "draft") {
				const map = {
					"name-invalid": "editor.invalid.name",
					"name-taken": "editor.invalid.nameTaken",
					"name-oauth": "editor.invalid.nameOAuth",
					"command-missing": "editor.invalid.command",
					"url-invalid": "editor.invalid.url",
					"token-missing": "editor.invalid.token",
					"row-key-missing": "editor.invalid.envKey",
					"row-key-duplicate": "editor.invalid.rowDuplicate",
					"row-key-reserved": "editor.invalid.rowReserved",
					"row-secret-missing": "editor.invalid.credential",
					"authorization-header": "editor.invalid.authorizationHeader"
				};
				return [t("import.blocked.draft"), ...block.problems.map((problem) => t(map[problem] ?? "editor.invalid.name"))].join("\n");
			}
			const key = `import.blocked.${block.kind}`;
			return "detail" in block ? t(key, { detail: block.detail }) : t(key);
		}
		function tagsOf(item, clash, t) {
			if (item.blocked !== void 0) return [{
				key: "blocked",
				text: t(item.blocked.kind === "name-taken" ? "import.tag.nameTaken" : "import.tag.blocked"),
				hint: blockReason(item.blocked, t)
			}];
			return [...item.disabled ? [{
				key: "disabled",
				text: t("import.tag.disabled"),
				hint: t("import.disabled")
			}] : [], ...clash ? [{
				key: "same-name",
				text: t("import.tag.sameName"),
				hint: t("import.sameName")
			}] : []];
		}
		function outcomeOf(result, t) {
			switch (result.status) {
				case "imported": return {
					mark: "done",
					text: t("import.outcome.imported")
				};
				case "failed": return {
					mark: "error",
					text: t("import.outcome.failed", { message: result.message })
				};
				case "skipped": return {
					mark: "idle",
					text: t("import.outcome.skipped")
				};
			}
		}
		function ImportServersDialog({ t, scan, onImport, onClose }) {
			const [state, setState] = (0, react.useState)({ phase: "scanning" });
			const [scanSeq, setScanSeq] = (0, react.useState)(0);
			const [choice, setChoice] = (0, react.useState)(void 0);
			const [chosen, setChosen] = (0, react.useState)(void 0);
			const pickedId = (0, react.useId)();
			const outcomesId = (0, react.useId)();
			const runScan = (0, react.useCallback)((stale = false) => {
				setState({ phase: "scanning" });
				scan().then((sources) => {
					setScanSeq((prev) => {
						const next = prev + 1;
						setState({
							phase: "preview",
							scan: next,
							sources,
							importing: false,
							stale
						});
						return next;
					});
				}, (error) => {
					setState({
						phase: "failed",
						message: error instanceof Error ? error.message : String(error)
					});
				});
			}, [scan]);
			(0, react.useEffect)(() => {
				runScan(false);
			}, [runScan]);
			const safeClose = (0, react.useCallback)(() => {
				if (state.phase === "preview" && state.importing) return;
				onClose();
			}, [onClose, state]);
			const executeImport = (0, react.useCallback)((picks) => {
				if (state.phase !== "preview" || state.importing) return;
				const currentSources = state.sources;
				setState({
					...state,
					importing: true
				});
				onImport(picks).then((results) => {
					if (results.every((result) => result.status === "imported")) {
						onClose();
						return;
					}
					if (results.length > 0 && results.every((result) => result.status === "skipped")) {
						runScan(true);
						return;
					}
					setState({
						phase: "done",
						sources: currentSources,
						results
					});
				}, (error) => {
					setState({
						phase: "preview",
						scan: scanSeq,
						sources: currentSources,
						importing: false,
						stale: false,
						failure: error instanceof Error ? error.message : String(error)
					});
				});
			}, [
				onClose,
				onImport,
				runScan,
				scanSeq,
				state
			]);
			const frame = (body, buttons, description = "") => (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Modal, {
				open: true,
				title: t("import.action"),
				closeLabel: t("close"),
				description,
				onClose: safeClose,
				className: cx("dsh-mcp-import-dialog"),
				contentClassName: cx("dsh-mcp-dialog-body"),
				footer: (0, react_jsx_runtime.jsx)("div", {
					className: cx("dsh-mcp-import-buttons"),
					children: buttons
				}),
				children: body
			});
			const closeBtn = (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
				variant: "outline",
				onClick: safeClose,
				children: t("close")
			});
			if (state.phase === "scanning") return frame((0, react_jsx_runtime.jsxs)("p", {
				className: cx("dsh-mcp-import-status"),
				role: "status",
				children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, { state: "ongoing" }), t("import.scanning")]
			}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
				variant: "outline",
				onClick: safeClose,
				children: t("cancel")
			}));
			if (state.phase === "failed") return frame((0, react_jsx_runtime.jsxs)("p", {
				className: cx("dsh-mcp-import-notice"),
				role: "alert",
				children: [t("import.scanFailed", { message: state.message }), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => {
						runScan(false);
					},
					children: t("retry")
				})]
			}), closeBtn);
			if (state.phase === "done") {
				const items = serversOf(state.sources);
				const byId = new Map(state.results.map((result) => [result.id, result]));
				return frame((0, react_jsx_runtime.jsx)("ul", {
					id: outcomesId,
					className: cx("dsh-mcp-import-list"),
					children: items.map((item) => {
						const result = byId.get(item.id);
						if (result === void 0) return null;
						const { mark, text } = outcomeOf(result, t);
						return (0, react_jsx_runtime.jsxs)("li", {
							className: cx("dsh-mcp-import-result"),
							children: [(0, react_jsx_runtime.jsx)("span", {
								className: cx("dsh-mcp-import-result-mark"),
								children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, { state: mark })
							}), (0, react_jsx_runtime.jsxs)("div", {
								className: cx("dsh-mcp-import-result-text"),
								children: [(0, react_jsx_runtime.jsx)("span", {
									className: cx("dsh-mcp-import-result-name"),
									children: item.name
								}), (0, react_jsx_runtime.jsx)("span", {
									className: cx("dsh-mcp-import-result-outcome"),
									children: text
								})]
							})]
						}, item.id);
					})
				}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
					variant: "primary",
					"aria-describedby": outcomesId,
					onClick: safeClose,
					children: t("import.done")
				}));
			}
			const items = serversOf(state.sources);
			const importable = items.filter((item) => item.blocked === void 0);
			const names = importable.map(nameKey);
			const clashes = new Set(names.filter((name, index) => names.indexOf(name) !== index));
			const current = choice?.scan === state.scan ? choice : {
				scan: state.scan,
				picked: defaultPicks(items),
				risk: void 0
			};
			const picks = importable.filter((item) => current.picked.has(item.id));
			const commands = picks.flatMap((item) => item.command === void 0 ? [] : [item.command]);
			const holder = state.sources.find((source) => source.state === "read" && source.servers.length > 0);
			const shown = chosen ?? (holder ?? state.sources[0])?.kind;
			if (shown === void 0) return frame((0, react_jsx_runtime.jsx)("p", {
				className: cx("dsh-mcp-import-empty"),
				children: t("import.file.empty")
			}), closeBtn);
			const toggleItem = (item, checked) => {
				const nextPicked = new Set(current.picked);
				if (checked) {
					for (const other of importable) if (nameKey(other) === nameKey(item)) nextPicked.delete(other.id);
					nextPicked.add(item.id);
				} else nextPicked.delete(item.id);
				setChoice({
					...current,
					picked: nextPicked
				});
			};
			const startImport = () => {
				const payload = picks.map(({ id, digest }) => ({
					id,
					digest
				}));
				if (commands.length === 0) executeImport(payload);
				else setChoice({
					...current,
					risk: false
				});
			};
			const offered = importable.length > 0;
			return frame((0, react_jsx_runtime.jsxs)("div", {
				className: cx("dsh-mcp-import-preview"),
				children: [
					state.stale ? (0, react_jsx_runtime.jsx)("p", {
						className: cx("dsh-mcp-import-notice"),
						role: "alert",
						children: t("import.stale")
					}) : null,
					state.failure !== void 0 ? (0, react_jsx_runtime.jsx)("p", {
						className: cx("dsh-mcp-import-notice"),
						role: "alert",
						children: t("import.refused", { message: state.failure })
					}) : null,
					(0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-import-sources"),
						role: "group",
						"aria-label": t("import.sources"),
						children: state.sources.map(({ kind }) => (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Pill, {
							id: `${SOURCES_ID}-${kind}`,
							active: kind === shown,
							"aria-pressed": kind === shown,
							"aria-controls": `${SOURCES_ID}-${kind}-panel`,
							disabled: state.importing,
							onClick: () => {
								setChosen(kind);
							},
							children: t(`import.source.${kind}`)
						}, kind))
					}),
					(0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-import-panels"),
						children: state.sources.map((source) => {
							const hidden = source.kind !== shown;
							return (0, react_jsx_runtime.jsx)("div", {
								id: `${SOURCES_ID}-${source.kind}-panel`,
								role: "group",
								"aria-labelledby": `${SOURCES_ID}-${source.kind}`,
								className: cx("dsh-mcp-import-panel"),
								"aria-hidden": hidden ? true : void 0,
								hidden,
								children: source.state !== "read" ? (0, react_jsx_runtime.jsx)("p", {
									className: cx("dsh-mcp-import-empty"),
									children: t(source.state === "missing" ? "import.file.missing" : `import.file.${source.reason}`, { path: source.path })
								}) : source.servers.length === 0 ? (0, react_jsx_runtime.jsx)("p", {
									className: cx("dsh-mcp-import-empty"),
									children: t(source.held > 0 ? "import.file.held" : "import.file.empty")
								}) : groupsOf(source.servers).map(([project, groupItems]) => {
									const rows = groupItems.map((item) => {
										const tags = tagsOf(item, clashes.has(nameKey(item)), t);
										return (0, react_jsx_runtime.jsxs)("li", {
											className: cx("dsh-mcp-import-item"),
											children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Checkbox, {
												className: cx("dsh-mcp-import-pick"),
												label: item.name,
												checked: current.picked.has(item.id),
												disabled: state.importing || item.blocked !== void 0,
												onChange: (checked) => {
													toggleItem(item, checked);
												}
											}), tags.length > 0 ? (0, react_jsx_runtime.jsx)("span", {
												className: cx("dsh-mcp-import-tags"),
												children: tags.map((tag) => (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
													label: tag.hint,
													side: "top",
													maxWidth: 280,
													portal: true,
													openOnClick: true,
													children: (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: cx("dsh-mcp-import-hint"),
														children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
															tone: "neutral",
															children: tag.text
														})
													})
												}, tag.key))
											}) : null]
										}, item.id);
									});
									if (project === void 0) return (0, react_jsx_runtime.jsx)("ul", {
										className: cx("dsh-mcp-import-list"),
										children: rows
									}, "user");
									const title = t("import.project", { project: folderOf(project) });
									return (0, react_jsx_runtime.jsxs)("section", {
										className: cx("dsh-mcp-import-group"),
										"aria-label": title,
										children: [(0, react_jsx_runtime.jsx)("h3", {
											className: cx("dsh-mcp-import-group-title"),
											children: title
										}), (0, react_jsx_runtime.jsx)("ul", {
											className: cx("dsh-mcp-import-list"),
											children: rows
										})]
									}, `project:${project}`);
								})
							}, source.kind);
						})
					}),
					(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.RiskConfirmation, {
						open: current.risk !== void 0,
						title: t(commands.length === 1 ? "stdio.title" : "import.riskTitle"),
						description: t("import.risk", { commands: commands.join(t("import.riskSeparator")) }),
						acknowledgeLabel: t(commands.length === 1 ? "stdio.acknowledge" : "import.acknowledge"),
						cancelLabel: t("cancel"),
						closeLabel: t("close"),
						confirmLabel: t("import.confirm"),
						acknowledged: current.risk === true,
						onAcknowledgedChange: (risk) => {
							setChoice({
								...current,
								risk
							});
						},
						onCancel: () => {
							setChoice({
								...current,
								risk: void 0
							});
						},
						onConfirm: () => {
							setChoice({
								...current,
								risk: void 0
							});
							executeImport(picks.map(({ id, digest }) => ({
								id,
								digest
							})));
						}
					})
				]
			}), offered ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)("span", {
				id: pickedId,
				className: cx("dsh-mcp-import-picked"),
				children: t("import.picked", { count: String(picks.length) })
			}), (0, react_jsx_runtime.jsxs)("span", {
				className: cx("dsh-mcp-import-actions"),
				children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
					variant: "outline",
					disabled: state.importing,
					onClick: safeClose,
					children: t("cancel")
				}), (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
					variant: "primary",
					"aria-busy": state.importing,
					"aria-describedby": pickedId,
					disabled: state.importing || picks.length === 0,
					onClick: startImport,
					children: [state.importing ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, { state: "ongoing" }) : null, state.importing ? t("import.importing") : t("import.confirm")]
				})]
			})] }) : closeBtn, offered ? t("import.intro") : "");
		}
		//#endregion
		//#region lib/types/client/McpSection.js
		/** Settings → MCP: one page over the official entries and every file scope. */
		function McpSection(props) {
			const { t } = props;
			const store = props.store;
			const state = (0, react.useSyncExternalStore)(store.state.subscribe, store.state.getSnapshot);
			const [search, setSearch] = (0, react.useState)("");
			const [source, setSource] = (0, react.useState)("all");
			const [status, setStatus] = (0, react.useState)("all");
			const [editor, setEditor] = (0, react.useState)(void 0);
			const [importing, setImporting] = (0, react.useState)(false);
			const [probe, setProbe] = (0, react.useState)(void 0);
			const [deleting, setDeleting] = (0, react.useState)(void 0);
			const [acknowledged, setAcknowledged] = (0, react.useState)(false);
			const [enablingStdio, setEnablingStdio] = (0, react.useState)(void 0);
			const [stdioAck, setStdioAck] = (0, react.useState)(false);
			const entryServers = state.upstream.value?.servers ?? {};
			const disabledTools = state.own.value?.disabledTools ?? {};
			const entryWritable = state.upstream.status === "ready" && state.upstream.writable;
			const connectors = state.connectors.servers ?? [];
			const connectorWritable = state.connectors.available;
			const all = (0, react.useMemo)(() => buildSummaries(state.snapshot, state.managed, entryServers, connectors, disabledTools, entryWritable), [
				state.snapshot,
				state.managed,
				entryServers,
				connectors,
				disabledTools,
				entryWritable
			]);
			const rows = (0, react.useMemo)(() => filterSummaries(all, search, source, status), [
				all,
				search,
				source,
				status
			]);
			const counts = (0, react.useMemo)(() => countStatuses(all.map((row) => row.runtime)), [all]);
			const workspaces = state.snapshot?.workspaces ?? [];
			const sources = state.snapshot?.sources ?? [];
			const profileFileExists = sources.some((source) => source.scope === "profile" && source.exists);
			const busy = state.busy;
			const deleteOpen = deleting !== void 0;
			/**
			* The official account surface is the only authorization path this panel
			* offers. A shell that composes no `connector.account` factory leaves it
			* undefined, and every card then says the surface is unavailable instead of
			* rendering an empty section.
			*/
			const renderAccount = typeof props.renderFactorySlot === "function" ? (name, presentation) => props.renderFactorySlot("connector.account", {
				account: `mcp:${name}`,
				presentation
			}) : void 0;
			/**
			* Where a new server goes.
			*
			* A server belongs to the official Connectors tab first: the row the panel
			* writes there is the row that page lists. The legacy entry form and the file
			* scopes are fallbacks for a shell that composes no official service, and the
			* profile `mcp.json` is not created at all.
			*/
			const defaultTarget = () => {
				if (connectorWritable) return "connector";
				if (entryWritable) return "entry";
				if (profileFileExists) return "profile";
				if (workspaces.length > 0 && state.projectPath !== void 0) return "project";
				return "user";
			};
			const beginDelete = (row) => {
				setAcknowledged(false);
				setDeleting(row);
			};
			const confirmDelete = () => {
				if (deleting === void 0) return;
				const target = deleting;
				store.removeServer(target);
				setDeleting(void 0);
				setAcknowledged(false);
				if (editor?.row?.kind === target.kind && editor.row.name === target.name) setEditor(void 0);
			};
			const probeFromEditor = async (target) => {
				try {
					const outcome = await store.probe(target.name);
					if (!outcome.ok) return {
						ok: false,
						message: outcome.message
					};
					if (outcome.result.ok) return {
						ok: true,
						toolCount: outcome.result.toolNames.length
					};
					return {
						ok: false,
						message: outcome.result.message
					};
				} catch (error) {
					return {
						ok: false,
						message: error instanceof Error ? error.message : String(error)
					};
				}
			};
			const saveEditor = (draft) => {
				const current = editor;
				if (current === void 0) return;
				const original = current.row;
				(draft.target === "connector" ? store.saveConnector(connectorFromDraft(draft), original?.connector?.id) : draft.target === "entry" ? store.saveEntry(draft.name, entryFromDraft(draft)) : store.upsertServer({
					scope: scopeOf(draft.target),
					server: patchFromDraft(draft)
				})).then((accepted) => {
					if (!accepted) return;
					if (original !== void 0 && original.name !== draft.name) {
						if (original.kind === "entry") store.removeEntry(original.name);
						else store.removeServer(original);
					}
					setEditor(void 0);
				});
			};
			const toggleServer = (target, enabled) => {
				if (enabled && target.transport === "stdio") {
					setStdioAck(false);
					setEnablingStdio(target);
					return;
				}
				store.setEnabled(target, enabled);
			};
			const openEditor = (row) => {
				setEditor({
					...row === void 0 ? {} : { row },
					draft: createDraft(row, defaultTarget())
				});
			};
			const notices = (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				state.streamFailed ? (0, react_jsx_runtime.jsx)("div", {
					className: cx("dsh-mcp-banner"),
					"data-tone": "warning",
					role: "status",
					children: (0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-banner-text"),
						children: t("error.stream")
					})
				}) : null,
				state.pollFailed ? (0, react_jsx_runtime.jsx)("div", {
					className: cx("dsh-mcp-banner"),
					"data-tone": "warning",
					role: "status",
					children: (0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-banner-text"),
						children: t("error.snapshot", { message: state.error ?? "" })
					})
				}) : null,
				state.connectorsFailed ? (0, react_jsx_runtime.jsx)("div", {
					className: cx("dsh-mcp-banner"),
					"data-tone": "warning",
					role: "status",
					children: (0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-banner-text"),
						children: t("error.connectors")
					})
				}) : null,
				state.upstream.status === "unavailable" ? (0, react_jsx_runtime.jsx)("div", {
					className: cx("dsh-mcp-banner"),
					"data-tone": "warning",
					children: (0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-banner-text"),
						children: t("error.upstream")
					})
				}) : null,
				state.notice !== void 0 ? (0, react_jsx_runtime.jsxs)("div", {
					className: cx("dsh-mcp-banner"),
					"data-tone": state.notice.tone === "error" ? "error" : "success",
					role: state.notice.tone === "error" ? "alert" : "status",
					children: [(0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-banner-text"),
						children: state.notice.text
					}), (0, react_jsx_runtime.jsx)("span", {
						className: cx("dsh-mcp-banner-close"),
						children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => {
								store.clearNotice();
							},
							children: t("close")
						})
					})]
				}) : null
			] });
			const deleteConfirmation = (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.RiskConfirmation, {
				open: deleteOpen,
				title: t("confirm.deleteTitle"),
				description: deleting === void 0 ? "" : t("confirm.deleteDescription", { name: deleting.name }),
				acknowledgeLabel: t("confirm.acknowledge"),
				cancelLabel: t("confirm.cancel"),
				closeLabel: t("close"),
				confirmLabel: t("confirm.delete"),
				acknowledged,
				disabled: busy,
				onAcknowledgedChange: setAcknowledged,
				onCancel: () => {
					setDeleting(void 0);
				},
				onConfirm: confirmDelete
			});
			if (editor !== void 0) {
				const editedRow = editor.row;
				const canRemoveEdited = editedRow !== void 0 && (editedRow.connector === void 0 ? editedRow.writable : !editedRow.connector.inherited);
				return (0, react_jsx_runtime.jsxs)("section", {
					className: cx("dsh-mcp"),
					"aria-label": editedRow === void 0 ? t("editor.new") : t("editor.edit", { name: editedRow.name }),
					children: [
						(0, react_jsx_runtime.jsx)("style", { children: PANEL_CSS }),
						notices,
						(0, react_jsx_runtime.jsx)(ServerEditor, {
							row: editedRow,
							draft: editor.draft,
							busy,
							entryWritable,
							connectorWritable,
							hasWorkspace: workspaces.length > 0,
							hasProjectSelection: state.projectPath !== void 0,
							hasProfileFile: profileFileExists,
							takenNames: all.filter((item) => item !== editedRow).map((item) => item.name),
							renderAccount,
							onProbe: probeFromEditor,
							onDelete: canRemoveEdited ? beginDelete : void 0,
							t,
							onClose: () => {
								setEditor(void 0);
							},
							onSave: saveEditor
						}, `${editedRow?.kind ?? "new"}:${editedRow?.name ?? "new"}`),
						deleteConfirmation
					]
				});
			}
			return (0, react_jsx_runtime.jsxs)("section", {
				className: cx("dsh-mcp"),
				"aria-labelledby": "dsh-mcp-title",
				children: [
					(0, react_jsx_runtime.jsx)("style", { children: PANEL_CSS }),
					(0, react_jsx_runtime.jsxs)("header", {
						className: cx("dsh-mcp-hero"),
						children: [(0, react_jsx_runtime.jsxs)("div", { children: [(0, react_jsx_runtime.jsx)("h2", {
							id: "dsh-mcp-title",
							children: t("title")
						}), (0, react_jsx_runtime.jsx)("p", { children: t("subtitle") })] }), (0, react_jsx_runtime.jsxs)("div", {
							className: cx("dsh-mcp-hero-actions"),
							children: [
								(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "outline",
									size: "sm",
									className: cx("dsh-mcp-action-btn"),
									icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineRegular, { size: 14 }),
									disabled: busy,
									onClick: () => {
										store.refresh();
									},
									children: busy ? t("refreshing") : t("refresh")
								}),
								connectorWritable ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "outline",
									size: "sm",
									className: cx("dsh-mcp-action-btn"),
									disabled: busy,
									onClick: () => {
										setImporting(true);
									},
									children: t("import.action")
								}) : null,
								(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "primary",
									size: "sm",
									className: cx("dsh-mcp-action-btn"),
									icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlusOutlineRegular, { size: 14 }),
									onClick: () => {
										openEditor(void 0);
									},
									children: t("add")
								})
							]
						})]
					}),
					notices,
					(0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-toolbar"),
						children: [
							(0, react_jsx_runtime.jsx)("div", {
								className: cx("dsh-mcp-search"),
								children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Input, {
									type: "search",
									value: search,
									placeholder: t("filter.searchPlaceholder"),
									"aria-label": t("filter.search"),
									onChange: (event) => {
										setSearch(event.target.value);
									}
								})
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
								id: "dsh-mcp-source",
								label: t("filter.source"),
								value: source,
								options: [
									{
										value: "all",
										label: t("filter.all")
									},
									{
										value: "connector",
										label: t("source.connector")
									},
									{
										value: "entry",
										label: t("source.entry")
									},
									{
										value: "file",
										label: t("source.file")
									}
								],
								onChange: (next) => {
									setSource(next);
								}
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.SegmentedControl, {
								id: "dsh-mcp-status",
								label: t("filter.status"),
								value: status,
								options: [
									{
										value: "all",
										label: t("filter.all")
									},
									{
										value: "connected",
										label: t("status.connected")
									},
									{
										value: "busy",
										label: t("status.connecting")
									},
									{
										value: "attention",
										label: t("filter.attention")
									},
									{
										value: "disabled",
										label: t("status.disabled")
									}
								],
								onChange: (next) => {
									setStatus(next);
								}
							}),
							workspaces.length > 0 ? (0, react_jsx_runtime.jsxs)("label", {
								className: cx("dsh-mcp-project"),
								children: [(0, react_jsx_runtime.jsx)("span", { children: t("scope.project") }), (0, react_jsx_runtime.jsxs)("select", {
									value: state.projectPath ?? "",
									disabled: busy,
									onChange: (event) => {
										store.selectProject(event.target.value === "" ? void 0 : event.target.value);
									},
									children: [(0, react_jsx_runtime.jsx)("option", {
										value: "",
										children: t("none")
									}), workspaces.map((workspace) => (0, react_jsx_runtime.jsx)("option", {
										value: workspace.path,
										children: workspace.title ?? workspace.path
									}, workspace.path))]
								})]
							}) : null
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-summary"),
						children: [
							(0, react_jsx_runtime.jsxs)("span", {
								className: cx("dsh-mcp-summary-chip"),
								children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: counts.connected > 0 ? "done" : "idle",
									size: 8
								}), t("summary.connected", { count: counts.connected })]
							}),
							(0, react_jsx_runtime.jsxs)("span", {
								className: cx("dsh-mcp-summary-chip"),
								children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: counts.busy > 0 ? "ongoing" : "idle",
									size: 8
								}), t("summary.busy", { count: counts.busy })]
							}),
							(0, react_jsx_runtime.jsxs)("span", {
								className: cx("dsh-mcp-summary-chip"),
								children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: counts.attention > 0 ? "warning" : "idle",
									size: 8
								}), t("summary.attention", { count: counts.attention })]
							}),
							(0, react_jsx_runtime.jsxs)("span", {
								className: cx("dsh-mcp-summary-chip"),
								children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
									state: "idle",
									size: 8
								}), t("summary.disabled", { count: counts.disabled })]
							}),
							(0, react_jsx_runtime.jsx)("span", {
								className: cx("dsh-mcp-summary-total"),
								children: t("count", { count: counts.total })
							})
						]
					}),
					state.status === "error" ? (0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-empty"),
						children: [(0, react_jsx_runtime.jsx)("strong", { children: t("error.snapshot", { message: state.error ?? "" }) }), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "outline",
							onClick: () => {
								store.refresh();
							},
							children: t("retry")
						})]
					}) : null,
					state.status === "loading" ? (0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-loading"),
						children: t("loading.servers")
					}) : null,
					state.status === "ready" && rows.length === 0 ? (0, react_jsx_runtime.jsxs)("div", {
						className: cx("dsh-mcp-empty"),
						children: [
							(0, react_jsx_runtime.jsx)("strong", { children: t("empty.title") }),
							(0, react_jsx_runtime.jsx)("span", { children: all.length === 0 ? t("empty.description") : t("filter.search") }),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "primary",
								size: "sm",
								icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlusOutlineRegular, { size: 14 }),
								onClick: () => {
									openEditor(void 0);
								},
								children: all.length === 0 ? t("empty.action") : t("add")
							})
						]
					}) : null,
					(0, react_jsx_runtime.jsx)("div", {
						className: cx("dsh-mcp-list"),
						children: rows.map((row) => (0, react_jsx_runtime.jsx)(ServerCard, {
							row,
							t,
							busy,
							onToggle: toggleServer,
							onEdit: (target) => {
								openEditor(target);
							},
							onDelete: beginDelete,
							onRestart: (target) => {
								store.restart(target.name);
							},
							onProbe: (target) => {
								setProbe(target.name);
							},
							renderAccount,
							onToolToggle: (target, tool, enabled) => {
								store.setToolEnabled(target.name, tool, enabled);
							},
							onCopy: (target) => {
								copyText(rowToJson(target)).then((copied) => {
									store.notify(t(copied ? "notice.copied" : "notice.copyFailed"), copied ? "success" : "error");
								});
							}
						}, `${row.kind}:${row.name}`))
					}),
					sources.length > 0 ? (0, react_jsx_runtime.jsxs)("details", {
						className: cx("dsh-mcp-sources"),
						children: [(0, react_jsx_runtime.jsx)("summary", { children: t("sources.title") }), (0, react_jsx_runtime.jsxs)("div", {
							className: cx("dsh-mcp-sources-body"),
							children: [
								(0, react_jsx_runtime.jsx)("p", {
									className: cx("dsh-mcp-note"),
									children: t("sources.hint")
								}),
								!profileFileExists ? (0, react_jsx_runtime.jsx)("p", {
									className: cx("dsh-mcp-note"),
									children: t("sources.profileLegacy")
								}) : null,
								sources.map((file) => (0, react_jsx_runtime.jsxs)("div", {
									className: cx("dsh-mcp-source-row"),
									children: [
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
											tone: file.compat ? "warning" : "outline",
											children: scopeLabel(file.scope, t)
										}),
										(0, react_jsx_runtime.jsx)("code", { children: file.path }),
										(0, react_jsx_runtime.jsxs)("span", {
											className: cx("dsh-mcp-tag-note"),
											children: [
												file.exists ? file.writable ? t("sources.writable") : t("sources.readonly") : t("sources.missing"),
												" · ",
												t("sources.count", { count: file.serverCount })
											]
										})
									]
								}, `${file.scope}:${file.path}`))
							]
						})]
					}) : null,
					(0, react_jsx_runtime.jsx)("p", {
						className: cx("dsh-mcp-note"),
						children: t("panel.toolsNote")
					}),
					importing ? (0, react_jsx_runtime.jsx)(ImportServersDialog, {
						t,
						scan: () => store.scanImports(),
						onImport: (picks) => store.importServers(picks),
						onClose: () => {
							setImporting(false);
						}
					}) : null,
					(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.RiskConfirmation, {
						open: enablingStdio !== void 0,
						title: t("stdio.title"),
						description: enablingStdio === void 0 ? "" : t("stdio.enableBody", { command: [enablingStdio.command, ...enablingStdio.args].filter(Boolean).join(" ") }),
						acknowledgeLabel: t("stdio.acknowledge"),
						cancelLabel: t("cancel"),
						closeLabel: t("close"),
						confirmLabel: t("stdio.enableConfirm"),
						acknowledged: stdioAck,
						disabled: busy,
						onAcknowledgedChange: setStdioAck,
						onCancel: () => {
							setEnablingStdio(void 0);
						},
						onConfirm: () => {
							if (enablingStdio === void 0) return;
							const target = enablingStdio;
							setEnablingStdio(void 0);
							setStdioAck(false);
							store.setEnabled(target, true);
						}
					}),
					probe !== void 0 ? (0, react_jsx_runtime.jsx)(ProbeDialog, {
						name: probe,
						t,
						onClose: () => {
							setProbe(void 0);
						},
						run: (name) => store.probe(name)
					}, probe) : null,
					deleteConfirmation
				]
			});
		}
		function scopeLabel(scope, t) {
			switch (scope) {
				case "project": return t("scope.project");
				case "profile": return t("scope.profile");
				case "user": return t("scope.user");
			}
		}
		//#endregion
		//#region lib/types/client/index.js
		/** Browser entry for Settings → MCP. */
		const NS = "settings.mcpManager";
		/**
		* `remote.mcpManager` carries the official live status stream, restart, and
		* probe. `configForms` carries the two official entry forms: the upstream
		* `mcp-manager` entry and this plugin's own entry. `connection` carries the
		* file-scope RPC and the Host-only OAuth operations.
		*/
		const inject = [
			"connection",
			"remote",
			"remote.mcpManager",
			"slots",
			"locale",
			"configForms"
		];
		function apply(ctx) {
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "dsh-mcp-manager: dictionaries");
			const store = createManagerStore(ctx, createManagerApi(ctx), createUpstreamForm(ctx.configForms.get(MCP_UPSTREAM_NAMESPACE)), createOwnForm(ctx.configForms.get(MCP_MANAGER_NAMESPACE)), t);
			ctx.effect(() => () => store.dispose(), "dsh-mcp-manager: store");
			const injected = () => ({ store });
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "mcp",
				order: 20,
				label: () => t("title"),
				locale: NS,
				inject: injected
			}, McpSection));
		}
		//#endregion
		exports.McpSection = McpSection;
		exports.NS = NS;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map