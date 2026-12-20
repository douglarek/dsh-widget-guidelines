# dsh-widget-guidelines

DeepSeek Harness（DSH）的 WorkBuddy 风格可视化组件插件：把 schema 驱动的 `widget_guidelines` 设计规范和回复内的 SVG / HTML widget 渲染一起带进对话。

## 预览

SVG 自行车原理图，由客户端在回复原位渲染为卡片；卡片可切换到源码视图，并通过菜单复制、下载或隐藏代码：

| 内联渲染 | 源码视图 |
|---|---|
| ![对话内联渲染的自行车原理图：车架标注与四步传动流程](docs/widget-bicycle.png) | ![自行车原理图的源码视图与卡片操作菜单](docs/widget-bicycle-code.png) |

交互式 HTML 组件，拖动滑块可实时调整正弦波的振幅、频率与相位，画布曲线和公式同步更新：

| 初始状态 | 拖动滑块 |
|---|---|
| ![交互式正弦波 HTML widget：默认参数下的卡片、画布曲线、滑块与操作栏](docs/widget-interactive.png) | ![同一交互式 HTML widget 调整振幅、频率与相位后的画布与公式](docs/widget-interactive-adjusted.png) |

## 功能

- **`widget_guidelines` 工具**：按需返回设计规范，模块可选 `diagram`、`mockup`、`interactive`、`chart`、`art`、`html`。通用规则（设计 token、SVG 画布、HTML 沙箱、无障碍）每次都会返回，模块内容只加载请求的部分。
- **回复内渲染**：模型按指南把 SVG 或 HTML 放进标注为 `widget` 或 `svg` 的 Markdown 围栏代码块；Client 用 `conversation.chat.markdown.fence` 层在回复原位把它替换成卡片，不占用「思考过程 / 工具过程」区。也支持 `show_widget` / `show-widget` 的 JSON 形式（`{"title":"…","widget_code":"…"}`）。可用围栏的 info string 加 `title="…"`，否则用 SVG/HTML 的 `<title>`。
- **SVG 限宽居中**：静态 SVG 按 `680` 的设计宽度渲染，宽屏会话里不会无限放大；卡片最大宽度为 `704px`，窄屏下保留横向滚动以维持最小可读宽度。
- **HTML 沙箱组件**：`widget` 围栏里也可以放一个 HTML 片段（HTML + CSS + JS）。它在 `sandbox="allow-scripts"` 的 iframe 里运行，带 CSP；渲染前会剔除 `iframe` / `form` / `meta` / `link` 等元素和危险 URL。支持主题变量、自动高度、`<canvas>`、脚本和允许清单里的 CDN 库。
- **流式预览**：回复还在生成时，SVG 会增量渲染；HTML 会通过 `dshwg:update` 发无脚本的中间版本，消息结束后再 `dshwg:finalize` 跑脚本。`show_widget` JSON 的 `loading_messages` 会轮播显示。
- **宿主桥接**：HTML 里可以 `window.sendMessage(text)`（最多 500 字）提交消息、`window.openLink(url)` 打开链接（`<a>` 点击自动接管）；`<img>` 的 workspace 本地图片路径会先读成 data URL。添加对话现在插入的是带源码的引用 chip，不再只是 PNG 附件。
- **SVG 安全清洗**：静态 SVG 走 DOM 白名单，只留下静态 SVG 元素，丢掉脚本、`<style>` / 内联 `style`、事件属性、外链、`<image>`、`<foreignObject>` 和危险 URL；并按 widget 作用域化 id。主题切换时随 DSH 的 CSS 变量自动换色。
- **卡片操作**：鼠标悬停（或键盘聚焦）时，右上角浮出「添加到对话」「下载到本地」和省略号菜单；菜单含「复制为图片」「保存为图片」「复制代码」「查看代码」。平时只显示图本身。
- **标题提示**：鼠标在图上停留 2 秒后，在指针旁显示 SVG 的 `<title>`；只要指针还在图内就继续显示并跟着指针移动，移到右上角工具栏或离开图就消失。为避免浏览器原生 `<title>` 提示抢先出现，页面 DOM 里会移除 `<title>`，导出 SVG 时再补回。
- **可见的指南调用**：`widget_guidelines` 的 tool call 折叠为一行安静的「可视化设计指南」摘要，展开可看模型读到的规范。

## License

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)
