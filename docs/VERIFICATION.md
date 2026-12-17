# 验证记录

日期：2026-12-17。运行中的 DSH：`0.3.0-rc.3`（Desktop，profile `desktop`）。

## 当前实现

- `conversation.chat.markdown.fence` 接管 `widget`、`svg`、`show_widget`、`show-widget`、`visualizer_widget` 五个 key；`show_widget` / `show-widget` 支持 JSON `{"title","widget_code"}`。
- 围栏体以 `<svg` 开头时走原来的静态 SVG 路径（白名单清洗、id 作用域化、悬停标题、PNG 导出）。其他内容走 HTML 路径。
- HTML 路径：在 `sandbox="allow-scripts"` 的 iframe 里用 `srcdoc` 外壳承载，外壳有 CSP；通过 postMessage 注入 widget_code、主题变量并接收高度与截图结果。`#root` 使用 scope class，随内容自动调高（20–2000px）。
- 卡片工具栏：悬停/键盘聚焦才显示；查看代码时隐藏图示只留代码；提示条 4s 后自动消失；HTML 的下载为 `.html`，复制/保存图片和「添加到对话」走 iframe 内的 DOM → SVG foreignObject → canvas 截图。

## 已确认

- `plugin_manager install_bundle` / `set_plugin(enabled: true)` 返回 `application: applied`、`warnings: []`。
- 重载后 `Slots.listSubTree('conversation.chat.markdown.fence')` 中 5 个 key 的 occupant 都是 `active: true`。
- `node --test`：9 个测试通过（模块解析、指南拼装、SVG 白名单校验）。
- Headless Chrome + React 18 + 真实 `client.js` 的 DOM 测试（CDP 驱动）通过：
  - SVG fence：streaming 时显示 fallback 代码块，结束后渲染卡片；标题 meta/`<title>` 回退；白名单清洗、id 作用域、查看/隐藏代码、菜单、键盘、悬停标题提示（2s 延迟、跟随、进工具栏隐藏）均通过。
  - HTML fence：脚本执行、事件监听、CSP meta、主题变量、scope class、高度自适应（消息→iframe style）、`data-format=html`、查看代码/切回、深色 theme 消息、PNG capture（data URL → blob）通过。
  - fence 注册：5 个 key 都注册；`looksLikeSvg`、`show_widget` JSON 解析、非法 JSON 回退通过。
  - 原有 SVG 下载、复制图片、保存图片、添加到对话流程在改 HTML 路径之前已用同一 headless harness 通过；HTML 改动没有改 SVG 的这些分支。

## 尚未实机确认

- 桌面会话处于锁定状态（`cua.getCapabilities().sessionLocked === true`），无法截图或操作窗口；真实页面外观、菜单在宿主滚动容器中的裁切、系统剪贴板写图、Desktop 原生保存对话框和 Web 下载未人工点验。
- 以上由 `application: applied`、实时槽位查询、会话日志和 headless Chrome 的 DOM 测试共同佐证，不替代最终视觉验收。

## 第二轮（对齐 WorkBuddy）

- 流式：围栏在 `streaming` 时进入 `preparing` phase，SVG 增量预览；HTML 通过 `dshwg:update` 发送无脚本中间稿，结束后 `dshwg:finalize` 执行脚本。`show_widget` JSON 的 `loading_messages` 支持轮换。
- 宿主桥接：HTML 可用 `window.sendMessage(text)`（≤500 字，写入草稿并提交）、`window.openLink(url)`，`<a>` 点击自动接管；本地 `img` 路径通过 `remote.workspaceFiles.readBytes` 读成 data URL。
- 「添加到对话」改为插入 `conversation.input.for(binding.ctx).addReferences(...)` 的引用 chip，携带组件标题和完整源码（fence 用 `text` 语言，避免被当成 widget 再渲染）；成功后聚焦输入框。
- HTML 预清洗：流式阶段去掉脚本、内联事件和危险 URL；最终稿去掉 iframe/object/embed/meta/link/base/form，清空 javascript:/data: 的 href/action/download src。
- 新增 WorkBuddy 风格的 `--color-*` 主题别名和 `--border-radius-sm`；主题变量同时注入 iframe。
- 测试：CDP + Chrome 的 html-test 覆盖本地图片、sendMessage/openLink 桥接、引用 chip、HTML 清洗、流式 preparing/update/finalize；fence-test 覆盖流式 SVG 预览；tooltip-test 回归通过。`node --test` 9 通过。
