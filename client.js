window.__ModuleLoader__.load({
  id: 'dsh-widget-guidelines',
  factory(require) {
    const React = require('react')
    const { useCallback, useEffect, useMemo, useRef, useState } = React
    const h = React.createElement

    const NS = 'widgetGuidelines'
    const SVG_NS = 'http://www.w3.org/2000/svg'

    const EN = {
      'widget.untitled': 'Visual',
      'widget.loading': 'Building visual…',
      'widget.actions': 'Visual actions',
      'widget.addToChat': 'Add to chat',
      'widget.download': 'Download',
      'widget.more': 'More actions',
      'widget.copyImage': 'Copy as image',
      'widget.saveImage': 'Save as image',
      'widget.copyCode': 'Copy code',
      'widget.viewCode': 'View code',
      'widget.hideCode': 'Hide code',
      'widget.codeLabel': 'Widget code',
      'widget.copiedText': 'Code copied',
      'widget.copiedImage': 'Image copied',
      'widget.downloadStarted': 'Download started',
      'widget.saved': 'Saved to {path}',
      'widget.addedToChat': 'Added to the message draft',
      'widget.addFailed': 'Could not add the image to the draft',
      'widget.unavailable': 'This action is unavailable in this window',
      'widget.noFileActions': 'File actions are unavailable',
      'widget.noConversation': 'The conversation is unavailable',
      'widget.working': 'Working…',
      'widget.invalid': 'This widget could not be rendered.',
      'widget.noCode': 'The widget source is no longer available in this session.',
      'widget.actionFailed': 'Action failed: {message}',
      'widget.captureTimeout': 'Image capture timed out',
      'widget.htmlError': 'Widget script error: {message}',
      'widget.referenceLabel': 'Widget · {title}',
      'widget.referenceFailed': 'Could not add the widget reference to the draft',
      'widget.guidelinesTitle': 'Visual design guidelines',
      'widget.guidelinesLoading': 'Loading guidelines…',
      'widget.guidelinesFailed': 'Could not load guidelines',
      'widget.noModules': 'No module selected',
    }

    const ZH = {
      'widget.untitled': '可视化',
      'widget.loading': '正在生成可视化…',
      'widget.actions': '可视化操作',
      'widget.addToChat': '添加到对话',
      'widget.download': '下载到本地',
      'widget.more': '更多操作',
      'widget.copyImage': '复制为图片',
      'widget.saveImage': '保存为图片',
      'widget.copyCode': '复制代码',
      'widget.viewCode': '查看代码',
      'widget.hideCode': '隐藏代码',
      'widget.codeLabel': '组件代码',
      'widget.copiedText': '已复制代码',
      'widget.copiedImage': '已复制图片',
      'widget.downloadStarted': '已开始下载',
      'widget.saved': '已保存到 {path}',
      'widget.addedToChat': '已添加到输入框',
      'widget.addFailed': '无法把图片添加到输入框',
      'widget.unavailable': '当前窗口不支持此操作',
      'widget.noFileActions': '文件操作服务不可用',
      'widget.noConversation': '当前会话不可用',
      'widget.working': '正在处理…',
      'widget.invalid': '此可视化无法渲染。',
      'widget.noCode': '当前会话中已找不到该组件的源码。',
      'widget.actionFailed': '操作失败：{message}',
      'widget.captureTimeout': '图片截取超时',
      'widget.htmlError': '组件脚本出错：{message}',
      'widget.referenceLabel': '可视化组件 · {title}',
      'widget.referenceFailed': '无法把组件引用添加到输入框',
      'widget.guidelinesTitle': '可视化设计指南',
      'widget.guidelinesLoading': '正在读取指南…',
      'widget.guidelinesFailed': '读取指南失败',
      'widget.noModules': '未选择模块',
    }

    const LIGHT_SERIES = ['#2563eb', '#0d9488', '#d95d3b', '#7c5cf0', '#c2479a', '#a16207', '#2f8a4b', '#c0392b', '#64748b']
    const DARK_SERIES = ['#7aa7ff', '#3fc8bd', '#ff8b6e', '#b39cff', '#f08ac4', '#e0b25c', '#6ecb86', '#ff7972', '#9aa3b2']

    const ALLOWED_TAGS = new Set([
      'svg', 'g', 'defs', 'title', 'desc', 'path', 'rect', 'circle', 'ellipse',
      'line', 'polyline', 'polygon', 'text', 'tspan', 'textpath', 'marker',
      'pattern', 'clippath', 'mask', 'lineargradient', 'radialgradient', 'stop',
      'use', 'symbol',
    ])

    const EXPORT_VARIABLES = [
      '--background', '--card', '--muted', '--secondary', '--foreground', '--muted-foreground',
      '--card-foreground', '--secondary-foreground', '--border', '--border-strong',
      '--status-info', '--status-success', '--status-warning', '--status-danger',
      '--status-info-surface', '--status-success-surface', '--status-warning-surface', '--status-danger-surface',
      '--node-bg', '--node-border', '--node-text', '--node-text-sub',
      '--font-sans', '--font-serif', '--font-mono',
      '--border-radius-md', '--border-radius-lg', '--border-radius-xl',
      '--viz-series-1', '--viz-series-2', '--viz-series-3', '--viz-series-4', '--viz-series-5',
      '--viz-series-6', '--viz-series-7', '--viz-series-8', '--viz-series-9',
      '--dsh-content-font-size', '--dsh-content-font-size-secondary',
      '--dsh-content-font-size-tertiary', '--dsh-code-font-size',
      '--color-background-primary', '--color-background-secondary', '--color-background-tertiary',
      '--color-text-primary', '--color-text-secondary', '--color-text-tertiary',
      '--color-border-primary', '--color-border-secondary', '--color-border-tertiary',
      '--border-radius-sm',
    ]
    const DSH_TOKENS_USED = [
      '--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-layer-3',
      '--dsw-alias-border-l1', '--dsw-alias-border-l2', '--dsw-alias-label-primary', '--dsw-alias-label-secondary',
      '--dsw-alias-brand-primary', '--dsw-alias-state-success-primary', '--dsw-alias-state-warn-primary',
      '--dsw-alias-state-error-primary', '--dsw-font-family', '--ds-font-family-code',
    ]

    const BASE_CSS = `
.dsh-wg {
  --background: var(--dsw-alias-bg-base);
  --card: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, var(--dsw-alias-bg-base));
  --muted: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-base));
  --secondary: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, var(--dsw-alias-bg-base));
  --foreground: var(--dsw-alias-label-primary);
  --muted-foreground: var(--dsw-alias-label-secondary);
  --card-foreground: var(--dsw-alias-label-primary);
  --secondary-foreground: var(--dsw-alias-label-primary);
  --border: var(--dsw-alias-border-l2);
  --border-strong: color-mix(in srgb, var(--dsw-alias-label-primary) 22%, var(--dsw-alias-bg-base));
  --color-background-primary: var(--background);
  --color-background-secondary: var(--card);
  --color-background-tertiary: var(--muted);
  --color-text-primary: var(--foreground);
  --color-text-secondary: var(--muted-foreground);
  --color-text-tertiary: var(--muted-foreground);
  --color-border-primary: var(--border-strong);
  --color-border-secondary: var(--border-strong);
  --color-border-tertiary: var(--border);
  --border-radius-sm: 6px;
  --status-info: var(--viz-series-1);
  --status-success: var(--dsw-alias-state-success-primary);
  --status-warning: var(--dsw-alias-state-warn-primary);
  --status-danger: var(--dsw-alias-state-error-primary);
  --status-info-surface: color-mix(in srgb, var(--status-info) 12%, var(--background));
  --status-success-surface: color-mix(in srgb, var(--status-success) 12%, var(--background));
  --status-warning-surface: color-mix(in srgb, var(--status-warning) 12%, var(--background));
  --status-danger-surface: color-mix(in srgb, var(--status-danger) 12%, var(--background));
  --font-sans: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif);
  --font-mono: var(--ds-font-family-code, "SF Mono", Menlo, Consolas, monospace);
  --font-serif: Georgia, "Songti SC", serif;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;
  --border-radius-xl: 16px;
  --node-bg: var(--card);
  --node-border: var(--border);
  --node-text: var(--foreground);
  --node-text-sub: var(--muted-foreground);
  margin: 6px 0;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  font-size: var(--dsh-content-font-size, 13px);
  line-height: 1.55;
  container-type: inline-size;
}
.dsh-wg-card {
  position: relative;
  border: 0.5px solid var(--border);
  border-radius: 12px;
  background: var(--background);
}
.dsh-wg-card[data-format="svg"] {
  max-width: 704px;
}
.dsh-wg-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 6px 4px 10px;
  min-height: 28px;
}
.dsh-wg-titlewrap {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1 1 auto;
  min-width: 0;
}
.dsh-wg-spark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--muted);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}
.dsh-wg-title {
  font-size: var(--dsh-content-font-size-secondary, 13px);
  font-weight: 500;
  line-height: 1.55;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.dsh-wg-tools {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 2px;
  border: 0.5px solid var(--border);
  border-radius: 8px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.12s ease;
}
.dsh-wg-card:hover > .dsh-wg-tools,
.dsh-wg-card:focus-within > .dsh-wg-tools {
  opacity: 1;
  pointer-events: auto;
}
@media (hover: none) {
  .dsh-wg-tools {
    opacity: 1;
    pointer-events: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-wg-tools {
    transition: none;
  }
}
.dsh-wg-title-tip {
  position: absolute;
  z-index: 8;
  max-width: 260px;
  padding: 5px 8px;
  border: 0.5px solid var(--border);
  border-radius: 6px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-content-font-size-secondary, 12px);
  font-weight: 500;
  line-height: 1.45;
  white-space: normal;
  overflow-wrap: anywhere;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
  transform: translate(14px, 16px);
  pointer-events: none;
}
.dsh-wg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 12px);
  line-height: 1;
  cursor: pointer;
}
.dsh-wg-btn-labeled {
  width: auto;
  padding: 0 7px;
}
.dsh-wg-btn:hover:not(:disabled) {
  background: var(--muted);
  color: var(--dsw-alias-label-primary);
}
.dsh-wg-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-wg-btn:disabled {
  opacity: 0.42;
  cursor: default;
}
.dsh-wg-btn[aria-expanded="true"] {
  background: var(--muted);
  color: var(--dsw-alias-label-primary);
}
@container (max-width: 460px) {
  .dsh-wg-btn-label { display: none; }
  .dsh-wg-btn-labeled { width: 26px; padding: 0; }
}
.dsh-wg-more {
  position: relative;
  display: inline-flex;
}
.dsh-wg-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  z-index: 30;
  min-width: 168px;
  padding: 4px;
  border: 0.5px solid var(--border);
  border-radius: 10px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
}
.dsh-wg-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: var(--dsh-content-font-size, 13px);
  line-height: 1.5;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.dsh-wg-menu-item:hover {
  background: var(--muted);
}
.dsh-wg-menu-item:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -1px;
}
.dsh-wg-menu-icon {
  display: inline-flex;
  color: var(--dsw-alias-label-secondary);
  flex: none;
}
.dsh-wg-progress {
  height: 2px;
  background: var(--muted);
  overflow: hidden;
}
.dsh-wg-progress::after {
  content: "";
  display: block;
  width: 30%;
  height: 100%;
  background: var(--dsw-alias-brand-primary);
  animation: dsh-wg-slide 1.2s ease-in-out infinite;
}
@keyframes dsh-wg-slide {
  from { transform: translateX(-100%); }
  to { transform: translateX(400%); }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-wg-progress::after { animation: none; width: 100%; opacity: 0.55; }
  .dsh-wg-spinner { animation: none !important; }
}
.dsh-wg-body {
  padding: 12px;
  overflow: hidden;
}
.dsh-wg-canvas {
  line-height: 0;
  border-radius: 6px;
  overflow-x: auto;
  overflow-y: hidden;
}
.dsh-wg-frame {
  display: block;
  width: 100%;
  border: 0;
  background: transparent;
}
.dsh-wg-loading {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 22px 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 12px);
}
.dsh-wg-spinner {
  display: inline-block;
  width: 13px;
  height: 13px;
  border: 1.5px solid var(--border);
  border-top-color: var(--dsw-alias-brand-primary);
  border-radius: 50%;
  animation: dsh-wg-spin 0.9s linear infinite;
  flex: none;
}
@keyframes dsh-wg-spin {
  to { transform: rotate(360deg); }
}
.dsh-wg-error {
  padding: 9px 4px 2px;
  color: var(--dsw-alias-state-error-primary);
  font-size: var(--dsh-content-font-size, 13px);
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dsh-wg-code {
  margin: 0 10px 10px;
  padding: 10px 12px;
  border: 0.5px solid var(--border);
  border-radius: 8px;
  background: var(--background);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, "SF Mono", Menlo, Consolas, monospace);
  font-size: var(--dsh-code-font-size, 12px);
  line-height: 1.55;
  white-space: pre;
  tab-size: 2;
  overflow: auto;
  max-height: 320px;
}
.dsh-wg-code:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsh-wg-notice {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin: 0 10px 10px;
  padding: 5px 9px;
  border-radius: 8px;
  background: var(--muted);
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 12px);
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.dsh-wg-notice[data-kind="error"] {
  color: var(--dsw-alias-state-error-primary);
}
.dsh-wg-notice[data-empty="true"] {
  height: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
.dsh-wg-guide-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-wg-guide-head:hover:not(:disabled) {
  background: var(--muted);
}
.dsh-wg-guide-head:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsh-wg-guide-head:disabled {
  cursor: default;
}
.dsh-wg-guide-title {
  font-size: var(--dsh-content-font-size-secondary, 13px);
  font-weight: 500;
  flex: none;
}
.dsh-wg-guide-modules {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--dsh-content-font-size-secondary, 12px);
  color: var(--dsw-alias-label-secondary);
}
.dsh-wg-guide-chevron {
  display: inline-flex;
  color: var(--dsw-alias-label-secondary);
  flex: none;
  transition: transform 0.15s ease;
}
.dsh-wg-guide-head[aria-expanded="true"] .dsh-wg-guide-chevron {
  transform: rotate(180deg);
}
@media (prefers-reduced-motion: reduce) {
  .dsh-wg-guide-chevron { transition: none; }
}
`

    function hashString(text) {
      let hash = 2166136261
      for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i)
        hash = Math.imul(hash, 16777619)
      }
      return (hash >>> 0).toString(36)
    }

    function widgetCss(scope) {
      const lines = [
        `.${scope} { font-family: var(--font-sans); }`,
        `.${scope} .dsh-wg-canvas > svg { display: block; width: 100%; height: auto; min-width: 560px; max-width: 680px; margin: 0 auto; }`,
        `.${scope} .t { font-size: 14px; fill: var(--node-text); }`,
        `.${scope} .ts { font-size: 12px; fill: var(--node-text-sub); }`,
        `.${scope} .th { font-size: 14px; font-weight: 500; fill: var(--node-text); }`,
        `.${scope} .box { fill: var(--card); stroke: var(--border); stroke-width: 0.5; }`,
        `.${scope} .arr { fill: none; stroke: var(--muted-foreground); stroke-width: 1.5; marker-end: url(#${scope}-arrowhead); }`,
        `.${scope} .leader { fill: none; stroke: var(--border-strong); stroke-width: 0.5; stroke-dasharray: 3 3; }`,
      ]
      const identities = ['blue', 'teal', 'coral', 'purple', 'pink', 'amber', 'green', 'red', 'gray']
      for (let i = 0; i < identities.length; i++) {
        const series = `var(--viz-series-${i + 1})`
        lines.push(`.${scope} .c-${identities[i]} { --node-bg: color-mix(in srgb, ${series} 12%, var(--background)); --node-border: color-mix(in srgb, ${series} 40%, var(--background)); --node-text: var(--foreground); --node-text-sub: var(--muted-foreground); }`)
      }
      return lines.join('\n')
    }

    function contentText(content) {
      if (!Array.isArray(content)) return ''
      const parts = []
      for (const block of content) {
        if (block && block.type === 'text' && typeof block.text === 'string' && block.text !== '') parts.push(block.text)
      }
      return parts.join('\n')
    }

    function errorMessage(error) {
      const message = error && error.message ? String(error.message) : String(error)
      return message.length > 220 ? `${message.slice(0, 217)}…` : message
    }

    function splitModulesString(text) {
      const value = String(text ?? '').trim()
      if (value === '') return []
      if (value.startsWith('[')) {
        try {
          const parsed = JSON.parse(value)
          if (Array.isArray(parsed)) return parsed.filter(item => typeof item === 'string').map(item => item.trim()).filter(Boolean)
        } catch {}
      }
      return value.split(/[\s,]+/).map(item => item.trim()).filter(Boolean)
    }

    function readModulesArg(block) {
      try {
        const value = block && block.args && typeof block.args.value === 'function' ? block.args.value('modules') : undefined
        if (Array.isArray(value)) return value.filter(item => typeof item === 'string').map(item => item.trim()).filter(Boolean)
        if (typeof value === 'string') return splitModulesString(value)
        const text = block && block.args && typeof block.args.text === 'function' ? block.args.text('modules') : undefined
        if (typeof text === 'string') return splitModulesString(text)
        const raw = (block && block.call && block.call.argsRaw) || (block && block.argsRaw)
        if (typeof raw === 'string' && raw !== '') {
          const parsed = JSON.parse(raw)
          const modules = parsed && parsed.modules
          if (Array.isArray(modules)) return modules.filter(item => typeof item === 'string')
          if (typeof modules === 'string') return splitModulesString(modules)
        }
      } catch {}
      return []
    }

    function readStringArg(block, key) {
      try {
        if (block && block.args && typeof block.args.text === 'function') {
          const value = block.args.text(key)
          if (typeof value === 'string') return value
        }
        const raw = (block && block.call && block.call.argsRaw) || (block && block.argsRaw)
        if (typeof raw === 'string' && raw !== '') {
          const parsed = JSON.parse(raw)
          if (parsed && typeof parsed[key] === 'string') return parsed[key]
        }
      } catch {}
      return ''
    }

    function seemsExternalUrl(value) {
      for (const match of value.matchAll(/url\s*\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
        if (!match[2].trim().startsWith('#')) return true
      }
      return false
    }

    function attrIsSafe(name, value) {
      const lower = name.toLowerCase()
      if (lower.startsWith('on')) return false
      if (lower === 'src' || lower === 'srcdoc' || lower === 'style') return false
      if (lower === 'xml:base' || lower === 'base') return false
      if (lower === 'href' || lower === 'xlink:href' || lower.endsWith(':href')) return value.trim().startsWith('#')
      if (/javascript:|vbscript:|data:/i.test(value)) return false
      if (seemsExternalUrl(value)) return false
      return true
    }

    function cleanElement(node) {
      const tag = node.localName
      if (!tag || !ALLOWED_TAGS.has(tag.toLowerCase())) return null
      const out = document.createElementNS(SVG_NS, tag)
      for (const attr of Array.from(node.attributes)) {
        const lower = attr.name.toLowerCase()
        if (lower === 'xmlns' || lower.startsWith('xmlns:')) continue
        if (attr.prefix === 'xlink') {
          if (attr.localName === 'href') {
            const value = attr.value.trim()
            if (value.startsWith('#') && value.length > 1) out.setAttribute('href', value)
          }
          continue
        }
        if (lower === 'href' || lower === 'xlink:href' || lower.endsWith(':href')) {
          const value = attr.value.trim()
          if (value.startsWith('#') && value.length > 1) out.setAttribute('href', value)
          continue
        }
        if (!attrIsSafe(attr.name, attr.value)) continue
        try {
          out.setAttribute(attr.name, attr.value)
        } catch {}
      }
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === 3 || child.nodeType === 4) {
          out.appendChild(document.createTextNode(child.nodeValue || ''))
        } else if (child.nodeType === 1) {
          const cleaned = cleanElement(child)
          if (cleaned !== null) out.appendChild(cleaned)
        }
      }
      return out
    }

    function sanitizeSvg(raw, prefix) {
      if (typeof raw !== 'string' || raw.trim() === '') return { ok: false }
      let sourceRoot = null
      try {
        const parser = new DOMParser()
        const xml = parser.parseFromString(raw, 'image/svg+xml')
        if (xml && xml.documentElement && xml.documentElement.localName.toLowerCase() === 'svg'
          && xml.getElementsByTagName('parsererror').length === 0) {
          sourceRoot = xml.documentElement
        }
        if (sourceRoot === null) {
          const html = parser.parseFromString(raw, 'text/html')
          sourceRoot = html.querySelector('svg')
        }
      } catch {
        return { ok: false }
      }
      if (sourceRoot === null) return { ok: false }

      let root
      try {
        root = cleanElement(sourceRoot)
      } catch {
        return { ok: false }
      }
      if (root === null) return { ok: false }

      if (!root.getAttribute('viewBox')) root.setAttribute('viewBox', '0 0 680 420')

      const nodes = [root, ...root.querySelectorAll('*')]
      const ids = new Map()
      const used = new Set()
      for (const element of nodes) {
        if (!element.hasAttribute('id')) continue
        const oldId = element.getAttribute('id') || ''
        if (oldId === '') {
          element.removeAttribute('id')
          continue
        }
        const safe = oldId.replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'id'
        let next = `${prefix}-${safe}`
        let count = 2
        while (used.has(next)) {
          next = `${prefix}-${safe}-${count}`
          count += 1
        }
        used.add(next)
        ids.set(oldId, next)
        element.setAttribute('id', next)
      }

      const rewriteUrl = (value) => value.replace(
        /url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g,
        (whole, _quote, id) => (ids.has(id) ? `url(#${ids.get(id)})` : whole),
      )

      for (const element of nodes) {
        for (const attr of Array.from(element.attributes)) {
          if (attr.name === 'id') continue
          let value = attr.value
          if (attr.name === 'href' || attr.name === 'xlink:href') {
            if (value.startsWith('#') && ids.has(value.slice(1))) element.setAttribute('href', `#${ids.get(value.slice(1))}`)
            continue
          }
          if (attr.name === 'aria-labelledby' || attr.name === 'aria-describedby' || attr.name === 'aria-controls' || attr.name === 'aria-owns') {
            const mapped = value.split(/\s+/).map(id => ids.get(id) ?? id).join(' ')
            if (mapped !== value) element.setAttribute(attr.name, mapped)
            continue
          }
          if (value.includes('url(') || value.includes('#')) {
            const mapped = rewriteUrl(value)
            if (mapped !== value) element.setAttribute(attr.name, mapped)
          }
        }
      }

      let html
      try {
        html = new XMLSerializer().serializeToString(root)
      } catch {
        return { ok: false }
      }
      const hasVisual = root.querySelector('path, rect, circle, ellipse, line, polyline, polygon, text, use') !== null
      return { ok: true, html, hasVisual }
    }

    function exportVarsCss(wrapperEl) {
      const computed = getComputedStyle(wrapperEl)
      const parts = []
      for (const name of [...EXPORT_VARIABLES, ...DSH_TOKENS_USED]) {
        const value = computed.getPropertyValue(name).trim()
        if (value !== '') parts.push(`${name}:${value}`)
      }
      return parts.join(';')
    }

    function widgetThemeVars(wrapperEl) {
      const vars = {}
      if (!wrapperEl) return vars
      const computed = getComputedStyle(wrapperEl)
      for (const name of [...EXPORT_VARIABLES, ...DSH_TOKENS_USED]) {
        const value = computed.getPropertyValue(name).trim()
        if (value !== '') vars[name] = value
      }
      return vars
    }

    function standaloneSvg(svgEl, wrapperEl, scope) {
      const clone = svgEl.cloneNode(true)
      const numbers = (clone.getAttribute('viewBox') || '0 0 680 420').trim().split(/[\s,]+/).map(Number)
      let width = 680
      let height = 420
      if (numbers.length === 4 && numbers.every(Number.isFinite) && numbers[2] > 0 && numbers[3] > 0) {
        width = numbers[2]
        height = numbers[3]
      }
      clone.setAttribute('width', String(width))
      clone.setAttribute('height', String(height))
      clone.classList.add(scope)
      const accessibleTitle = (wrapperEl.getAttribute('aria-label') || '').trim()
      if (accessibleTitle !== '' && clone.querySelector('title') === null) {
        const titleElement = document.createElementNS(SVG_NS, 'title')
        titleElement.textContent = accessibleTitle
        clone.insertBefore(titleElement, clone.firstChild)
      }
      const style = document.createElementNS(SVG_NS, 'style')
      style.textContent = `.${scope}{${exportVarsCss(wrapperEl)}}\n${widgetCss(scope)}`
      let reference = null
      for (const child of Array.from(clone.children)) {
        const local = child.localName.toLowerCase()
        if (local === 'title' || local === 'desc') reference = child
        else break
      }
      if (reference === null) clone.insertBefore(style, clone.firstChild)
      else clone.insertBefore(style, reference.nextSibling)
      return { markup: new XMLSerializer().serializeToString(clone), width, height }
    }

    function standaloneHtml(code, wrapperEl, scope, title) {
      const safeTitle = String(title ?? 'Widget').replace(/[&<>"]/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
      })[ch])
      const pageCss = [
        `:root{${exportVarsCss(wrapperEl)}}`,
        'html,body{margin:0;padding:0;}',
        'body{background:var(--background);color:var(--foreground);font-family:var(--font-sans);font-size:13px;line-height:1.55;}',
        '*,*::before,*::after{box-sizing:border-box;}',
        'img,svg,canvas{max-width:100%;}',
        '#root{width:100%;display:flow-root;}',
        widgetCss(scope),
      ].join('\n')
      return '<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n'
        + '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        + `<title>${safeTitle}</title>\n`
        + `<style>\n${pageCss}\n</style>\n</head>\n<body>\n`
        + `<div id="root" class="${scope}">\n${code}\n</div>\n`
        + '</body>\n</html>'
    }

    function dataUrlToBlob(dataUrl) {
      const text = String(dataUrl || '')
      const comma = text.indexOf(',')
      if (comma < 0) throw new Error('invalid data URL')
      const header = text.slice(5, comma)
      const mime = header.split(';')[0] || 'image/png'
      const body = text.slice(comma + 1)
      if (header.includes(';base64')) {
        const binary = atob(body)
        const bytes = new Uint8Array(binary.length)
        for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index)
        return new Blob([bytes], { type: mime })
      }
      return new Blob([decodeURIComponent(body)], { type: mime })
    }

    async function renderPng(svgEl, wrapperEl, scope) {
      const sheet = standaloneSvg(svgEl, wrapperEl, scope)
      const blob = new Blob([sheet.markup], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      try {
        const image = new Image()
        image.src = url
        await new Promise((resolve, reject) => {
          image.onload = resolve
          image.onerror = () => reject(new Error('image decode failed'))
        })
        const scale = Math.min(2, 2400 / sheet.width, 4000 / sheet.height)
        const width = Math.max(1, Math.round(sheet.width * scale))
        const height = Math.max(1, Math.round(sheet.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const context = canvas.getContext('2d')
        if (context === null) throw new Error('canvas unavailable')
        const background = getComputedStyle(wrapperEl).backgroundColor
        if (background && background !== 'rgba(0, 0, 0, 0)' && background !== 'transparent') {
          context.fillStyle = background
          context.fillRect(0, 0, width, height)
        }
        context.drawImage(image, 0, 0, width, height)
        const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
        if (png === null) throw new Error('image export failed')
        return png
      } finally {
        URL.revokeObjectURL(url)
      }
    }

    const HTML_SANDBOX_HOSTS = [
      'https://cdnjs.cloudflare.com',
      'https://esm.sh',
      'https://cdn.jsdelivr.net',
      'https://unpkg.com',
      'https://*.tencent.com',
      'https://*.myqcloud.com',
    ]

    function htmlSandboxBootstrap() {
      'use strict'
      var root = document.getElementById('root')
      var lastHeight = 0
      var pendingResize = false
      var isDark = false

      function reportHeight() {
        if (!root) return
        var height = Math.ceil(root.getBoundingClientRect().height)
        if (!isFinite(height)) return
        height = Math.min(Math.max(height, 20), 2000)
        if (height !== lastHeight) {
          lastHeight = height
          parent.postMessage({ type: 'dshwg:resize', height: height }, '*')
        }
      }

      function scheduleReport() {
        if (pendingResize) return
        pendingResize = true
        var run = function () {
          pendingResize = false
          reportHeight()
        }
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run)
        else setTimeout(run, 16)
      }

      if (root && typeof ResizeObserver !== 'undefined') {
        try { new ResizeObserver(scheduleReport).observe(root) } catch (_error) {}
      }
      window.addEventListener('load', scheduleReport)
      window.addEventListener('resize', scheduleReport)

      function applyTheme(data) {
        var variables = data && data.vars && typeof data.vars === 'object' ? data.vars : {}
        var style = document.documentElement.style
        Object.keys(variables).forEach(function (name) {
          if (name.indexOf('--') === 0) style.setProperty(name, String(variables[name]))
        })
        isDark = !!(data && data.dark)
        if (isDark) document.documentElement.classList.add('dark')
        else document.documentElement.classList.remove('dark')
      }

      function runScripts() {
        if (!root) return
        var scripts = Array.prototype.slice.call(root.querySelectorAll('script'))
        scripts.forEach(function (old) {
          if (!old.parentNode) return
          var type = String(old.getAttribute('type') || '').trim().toLowerCase()
          if (type !== '' && type !== 'text/javascript' && type !== 'application/javascript' && type !== 'module') return
          var node = document.createElement('script')
          for (var i = 0; i < old.attributes.length; i++) {
            var attribute = old.attributes[i]
            var name = attribute.name.toLowerCase()
            if (name === 'async' || name === 'defer') continue
            node.setAttribute(attribute.name, attribute.value)
          }
          if (type === 'module') node.type = 'module'
          node.async = false
          if (!old.getAttribute('src')) node.text = old.textContent || ''
          old.parentNode.replaceChild(node, old)
        })
      }

      function reportError(error) {
        try {
          var message = error && error.message ? error.message : String(error)
          parent.postMessage({ type: 'dshwg:error', message: message.slice(0, 500) }, '*')
        } catch (_error) {}
      }

      function applyContent(data, executeScripts) {
        if (!root) return
        root.className = typeof data.scope === 'string' ? data.scope : ''
        var style = document.getElementById('dshwg-widget-css')
        if (!style) {
          style = document.createElement('style')
          style.id = 'dshwg-widget-css'
          document.head.appendChild(style)
        }
        style.textContent = data.css || ''
        root.innerHTML = data.html || ''
        if (executeScripts) {
          try { runScripts() } catch (error) { reportError(error) }
        }
        scheduleReport()
        setTimeout(scheduleReport, 120)
        setTimeout(scheduleReport, 600)
      }

      window.sendMessage = function (text) {
        if (typeof text !== 'string') return
        var value = text.trim()
        if (value === '') return
        parent.postMessage({ type: 'dshwg:send-message', text: value.slice(0, 500) }, '*')
      }

      window.openLink = function (url) {
        if (typeof url !== 'string' || url === '') return
        parent.postMessage({ type: 'dshwg:link', href: url }, '*')
      }

      document.addEventListener('click', function (event) {
        var target = event.target && event.target.closest ? event.target.closest('a[href]') : null
        if (!target) return
        var href = target.getAttribute('href') || ''
        if (href === '' || href.charAt(0) === '#') return
        event.preventDefault()
        event.stopPropagation()
        window.openLink(target.href || href)
      }, true)

      function capture(requestId) {
        try {
          if (!root) { parent.postMessage({ type: 'dshwg:capture-result', requestId: requestId, error: 'No root element' }, '*'); return }
          var rootRect = root.getBoundingClientRect()
          var width = Math.max(Math.ceil(rootRect.width), 320)
          var height = Math.ceil(rootRect.height)
          if (height <= 0) {
            parent.postMessage({ type: 'dshwg:capture-result', requestId: requestId, error: 'Nothing to capture' }, '*')
            return
          }
          if (height > 8000) {
            parent.postMessage({ type: 'dshwg:capture-result', requestId: requestId, error: 'The widget is too tall to capture' }, '*')
            return
          }

          var cssText = ''
          for (var sheetIndex = 0; sheetIndex < document.styleSheets.length; sheetIndex++) {
            try {
              var sheet = document.styleSheets[sheetIndex]
              for (var ruleIndex = 0; ruleIndex < sheet.cssRules.length; ruleIndex++) {
                cssText += sheet.cssRules[ruleIndex].cssText + '\n'
              }
            } catch (_crossOriginStyle) {}
          }

          var clone = root.cloneNode(true)
          var originalCanvases = root.querySelectorAll('canvas')
          var clonedCanvases = clone.querySelectorAll('canvas')
          var overlays = []
          for (var index = 0; index < originalCanvases.length; index++) {
            try {
              var originalCanvas = originalCanvases[index]
              var clonedCanvas = clonedCanvases[index]
              if (!originalCanvas || !clonedCanvas || !clonedCanvas.parentNode) continue
              var canvasRect = originalCanvas.getBoundingClientRect()
              overlays.push({
                dataUrl: originalCanvas.toDataURL('image/png'),
                x: canvasRect.left - rootRect.left,
                y: canvasRect.top - rootRect.top,
                w: canvasRect.width,
                h: canvasRect.height,
              })
              var placeholder = document.createElement('div')
              placeholder.style.width = originalCanvas.offsetWidth + 'px'
              placeholder.style.height = originalCanvas.offsetHeight + 'px'
              placeholder.style.display = 'block'
              clonedCanvas.parentNode.replaceChild(placeholder, clonedCanvas)
            } catch (_canvasError) {}
          }

          var scripts = clone.querySelectorAll('script')
          for (var scriptIndex = scripts.length - 1; scriptIndex >= 0; scriptIndex--) {
            if (scripts[scriptIndex].parentNode) scripts[scriptIndex].parentNode.removeChild(scripts[scriptIndex])
          }

          var serialized = new XMLSerializer().serializeToString(clone)
          var svgNamespace = 'http://www.w3.org/2000/svg'
          var xhtmlNamespace = 'http://www.w3.org/1999/xhtml'
          var rootStyle = document.documentElement.getAttribute('style') || ''
          var rootClass = document.documentElement.classList.contains('dark') ? ' class="dark"' : ''
          var svgData = '<svg xmlns="' + svgNamespace + '" width="' + width + '" height="' + height + '">' +
            '<foreignObject x="0" y="0" width="100%" height="100%">' +
            '<html xmlns="' + xhtmlNamespace + '"' + rootClass + ' style="' + rootStyle.replace(/"/g, '&quot;') + '">' +
            '<head><style>' + cssText.split('</style>').join('</st' + 'yle>') + '</style></head>' +
            '<body style="margin:0;padding:0;overflow:hidden;">' + serialized + '</body>' +
            '</html></foreignObject></svg>'

          var image = new Image()
          image.onload = function () {
            try {
              var padding = 24
              var scale = height > 4000 ? 1 : 2
              var totalWidth = width + padding * 2
              var totalHeight = height + padding * 2
              var canvas = document.createElement('canvas')
              canvas.width = totalWidth * scale
              canvas.height = totalHeight * scale
              var context = canvas.getContext('2d')
              context.scale(scale, scale)
              var background = getComputedStyle(document.documentElement).getPropertyValue('--background').trim()
              context.fillStyle = background || (isDark ? '#1e1e1e' : '#ffffff')
              context.fillRect(0, 0, totalWidth, totalHeight)
              context.drawImage(image, padding, padding, width, height)
              var remaining = overlays.length
              var finish = function () {
                parent.postMessage({
                  type: 'dshwg:capture-result',
                  requestId: requestId,
                  dataUrl: canvas.toDataURL('image/png'),
                  width: totalWidth,
                  height: totalHeight,
                }, '*')
              }
              if (remaining === 0) finish()
              else overlays.forEach(function (overlay) {
                var overlayImage = new Image()
                overlayImage.onload = function () {
                  try { context.drawImage(overlayImage, overlay.x + padding, overlay.y + padding, overlay.w, overlay.h) } catch (_error) {}
                  remaining -= 1
                  if (remaining === 0) finish()
                }
                overlayImage.onerror = function () {
                  remaining -= 1
                  if (remaining === 0) finish()
                }
                overlayImage.src = overlay.dataUrl
              })
            } catch (error) {
              parent.postMessage({ type: 'dshwg:capture-result', requestId: requestId, error: String(error && error.message || error) }, '*')
            }
          }
          image.onerror = function () {
            parent.postMessage({ type: 'dshwg:capture-result', requestId: requestId, error: 'The HTML snapshot could not be drawn' }, '*')
          }
          image.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
        } catch (error) {
          parent.postMessage({ type: 'dshwg:capture-result', requestId: requestId, error: String(error && error.message || error) }, '*')
        }
      }

      window.addEventListener('message', function (event) {
        if (event.source !== window.parent) return
        var data = event.data
        if (!data || typeof data.type !== 'string') return
        if (data.type === 'dshwg:render' || data.type === 'dshwg:finalize') applyContent(data, true)
        else if (data.type === 'dshwg:update') applyContent(data, false)
        else if (data.type === 'dshwg:theme') applyTheme(data)
        else if (data.type === 'dshwg:capture') capture(data.requestId)
        else if (data.type === 'dshwg:ping') parent.postMessage({ type: 'dshwg:ready' }, '*')
      })

      window.addEventListener('error', function (event) {
        reportError(event.error || event.message)
      })

      if (!root || typeof ResizeObserver === 'undefined') {
        window.setInterval(function () { scheduleReport() }, 500)
      }
      parent.postMessage({ type: 'dshwg:ready' }, '*')
    }

    function htmlSandboxDocument() {
      var hosts = HTML_SANDBOX_HOSTS.join(' ')
      var csp = [
        "default-src 'none'",
        "script-src 'unsafe-inline' 'unsafe-eval' blob: " + hosts,
        "style-src 'unsafe-inline' " + hosts,
        'img-src data: blob: ' + hosts,
        'font-src data: ' + hosts,
        'connect-src ' + hosts,
        'worker-src blob:',
      ].join('; ')
      return '<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n'
        + '<meta name="color-scheme" content="light dark">\n'
        + '<meta http-equiv="Content-Security-Policy" content="' + csp + '">\n'
        + '<style>\n'
        + 'html, body { margin: 0; padding: 0; }\n'
        + 'body { background: transparent; color: var(--foreground, #111827); '
        + 'font-family: var(--font-sans, system-ui, sans-serif); '
        + 'font-size: var(--dsh-content-font-size, 13px); line-height: 1.55; }\n'
        + '#root { width: 100%; display: flow-root; }\n'
        + '*, *::before, *::after { box-sizing: border-box; }\n'
        + 'img, svg, canvas { max-width: 100%; }\n'
        + '</style>\n</head>\n<body>\n<div id="root"></div>\n'
        + '<script>(' + htmlSandboxBootstrap.toString() + ')()</scr' + 'ipt>\n'
        + '</body>\n</html>'
    }

    function widgetFileName(title, extension) {
      const base = String(title ?? '').trim()
        .replace(/[\u0000-\u001f\\/:*?"<>|]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 60)
        .replace(/ /g, '-')
      return `${base || 'widget'}${extension}`
    }

    async function writeClipboardText(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text)
          return
        } catch {}
      }
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.top = '-9999px'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      let ok = false
      try {
        ok = document.execCommand('copy')
      } finally {
        area.remove()
      }
      if (!ok) throw new Error('clipboard unavailable')
    }

    function Icon({ size = 14, children }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, children)
    }

    const iconSpark = h(Icon, { size: 15 },
      h('rect', { x: 2.2, y: 3.2, width: 11.6, height: 9.6, rx: 2.2, key: 'r' }),
      h('path', { d: 'M4.6 9.8 6.7 7.6l1.9 1.5 2.7-2.9', key: 'p' }),
      h('circle', { cx: 11.4, cy: 5.2, r: 0.8, fill: 'currentColor', stroke: 'none', key: 'c' }),
    )
    const iconAdd = h(Icon, null,
      h('path', { d: 'M8 5.1v5.8M5.1 8h5.8', key: 'p' }),
      h('rect', { x: 2.2, y: 2.2, width: 11.6, height: 11.6, rx: 2.6, key: 'r' }),
    )
    const iconDownload = h(Icon, null,
      h('path', { d: 'M8 2.3v8.2M5 7.7 8 10.7l3-3M2.8 13.4h10.4', key: 'p' }),
    )
    const iconMore = h(Icon, null,
      h('circle', { cx: 3.2, cy: 8, r: 1.1, fill: 'currentColor', stroke: 'none', key: 'a' }),
      h('circle', { cx: 8, cy: 8, r: 1.1, fill: 'currentColor', stroke: 'none', key: 'b' }),
      h('circle', { cx: 12.8, cy: 8, r: 1.1, fill: 'currentColor', stroke: 'none', key: 'c' }),
    )
    const iconCopyImage = h(Icon, null,
      h('rect', { x: 5.2, y: 4.8, width: 7.8, height: 8, rx: 1.5, key: 'r' }),
      h('path', { d: 'M3.1 10.8V5.1a2 2 0 0 1 2-2h5.1', key: 'p' }),
      h('path', { d: 'm6.7 10.4 1.6-1.7 1.3 1.1 1.7-1.7', key: 'm' }),
    )
    const iconSaveImage = h(Icon, null,
      h('rect', { x: 2.2, y: 2.6, width: 11.6, height: 8.7, rx: 1.8, key: 'r' }),
      h('path', { d: 'm4.5 9 1.7-1.7 1.4 1.2 2-2.1', key: 'm' }),
      h('path', { d: 'M8 11.4v3M6.1 12.7 8 14.5l1.9-1.8', key: 'p' }),
    )
    const iconCopyCode = h(Icon, null,
      h('rect', { x: 5.1, y: 5.1, width: 7.9, height: 8.1, rx: 1.5, key: 'r' }),
      h('path', { d: 'M3 10.7V4.1a2 2 0 0 1 2-2h5.2', key: 'p' }),
    )
    const iconViewCode = h(Icon, null,
      h('path', { d: 'M5.2 4.1 2 8l3.2 3.9M10.8 4.1 14 8l-3.2 3.9M9.1 3.2 7 12.8', key: 'p' }),
    )
    const iconChevron = h(Icon, null,
      h('path', { d: 'm4.2 6.1 3.8 3.8 3.8-3.8', key: 'p' }),
    )
    const iconBook = h(Icon, null,
      h('path', { d: 'M2.7 3.3h4.1c.7 0 1.2.5 1.2 1.2v8.2c0-.7-.5-1.2-1.2-1.2H2.7V3.3ZM13.3 3.3H9.2c-.7 0-1.2.5-1.2 1.2v8.2c0-.7.5-1.2 1.2-1.2h4.1V3.3Z', key: 'p' }),
    )

    function GuidelinesView({ phase, block, t }) {
      const [open, setOpen] = useState(false)
      const result = phase === 'result'
      const isError = result && block.isError === true
      const text = contentText(block && block.content).trim()
      const modules = readModulesArg(block)
      const summary = !result
        ? t('widget.guidelinesLoading')
        : isError
          ? t('widget.guidelinesFailed')
          : modules.length > 0 ? modules.join(' · ') : t('widget.noModules')
      const canOpen = !isError && text !== ''
      const handleToggle = useCallback(() => {
        if (canOpen) setOpen(value => !value)
      }, [canOpen])
      return h('div', {
        className: 'dsh-wg dsh-wg-card',
        'data-tool': 'widget_guidelines',
      },
      h('style', null, BASE_CSS),
      h('button', {
        type: 'button',
        className: 'dsh-wg-guide-head',
        'aria-expanded': open && canOpen,
        disabled: !canOpen,
        onClick: handleToggle,
      },
        h('span', { className: 'dsh-wg-spark', 'aria-hidden': 'true' }, iconBook),
        h('span', { className: 'dsh-wg-guide-title' }, t('widget.guidelinesTitle')),
        h('span', { className: 'dsh-wg-guide-modules' }, summary),
        h('span', { className: 'dsh-wg-guide-chevron', 'aria-hidden': 'true' }, iconChevron),
      ),
      open && canOpen
        ? h('pre', { className: 'dsh-wg-code', tabIndex: 0, 'aria-label': t('widget.guidelinesTitle') }, text)
        : null,
      isError
        ? h('div', { className: 'dsh-wg-body' },
          h('div', { className: 'dsh-wg-error', role: 'alert' }, text || t('widget.invalid')))
        : null)
    }

    function ShowWidgetView(props) {
      const { phase, block, callId, t, useTheme, sessionId, inputActions, hostCtx } = props
      const colorScheme = useTheme(snapshot => (
        snapshot && snapshot.active && snapshot.active.colorScheme === 'dark'
      ) ? 'dark' : 'light')
      const palette = colorScheme === 'dark' ? DARK_SERIES : LIGHT_SERIES
      const seriesStyle = useMemo(() => {
        const style = {}
        for (let i = 0; i < palette.length; i++) style[`--viz-series-${i + 1}`] = palette[i]
        return style
      }, [palette])

      const scope = useMemo(() => `dshwg-${hashString(String(callId ?? 'widget'))}`, [callId])
      const title = readStringArg(block, 'title').trim() || t('widget.untitled')
      const code = readStringArg(block, 'widget_code')
      const codeText = code.trim()
      const isSvgWidget = useMemo(() => looksLikeSvg(code), [code])
      const bucket = phase === 'preparing' ? Math.floor(code.length / 160) : phase === 'start' ? -2 : -1
      const sanitized = useMemo(
        () => isSvgWidget ? sanitizeSvg(code, scope) : { ok: false, hasVisual: false, html: '' },
        [isSvgWidget, scope, phase, bucket],
      )
      const svgDisplay = useMemo(() => {
        if (!isSvgWidget || sanitized.ok !== true) return { html: '', title: '' }
        try {
          const doc = new DOMParser().parseFromString(sanitized.html, 'image/svg+xml')
          const root = doc.documentElement
          const titleNode = root.querySelector('title')
          const svgTitle = titleNode && titleNode.textContent ? titleNode.textContent.trim() : ''
          for (const node of Array.from(root.querySelectorAll('title'))) node.remove()
          if (title !== '') root.setAttribute('aria-label', title)
          return { html: new XMLSerializer().serializeToString(root), title: svgTitle }
        } catch {
          return { html: sanitized.html, title: '' }
        }
      }, [sanitized, title])

      const isResult = phase === 'result'
      const isError = isResult && block.isError === true
      const errorText = useMemo(() => (isError ? contentText(block.content).trim() : ''), [isError, block])
      const ready = isResult && !isError && codeText !== ''
        && (isSvgWidget ? sanitized.ok === true && sanitized.hasVisual === true : true)
      const loadingMessages = Array.isArray(block.loading_messages)
        ? block.loading_messages.filter(item => typeof item === 'string' && item.trim() !== '')
        : []
      const loadingKey = loadingMessages.join('\n')

      const [showCode, setShowCode] = useState(false)
      const [menuOpen, setMenuOpen] = useState(false)
      const [notice, setNotice] = useState(null)
      const [busyAction, setBusyAction] = useState(null)
      const busyRef = useRef(false)
      const cardRef = useRef(null)
      const canvasRef = useRef(null)
      const menuWrapRef = useRef(null)
      const menuRef = useRef(null)
      const menuTriggerRef = useRef(null)
      const pending = busyAction !== null
      const [titleTip, setTitleTip] = useState(null)
      const titleTimerRef = useRef(null)
      const titlePointRef = useRef(null)
      const [frameReady, setFrameReady] = useState(false)
      const [frameHeight, setFrameHeight] = useState(160)
      const [loadingIndex, setLoadingIndex] = useState(0)
      const iframeRef = useRef(null)
      const captureRequestsRef = useRef(new Map())
      const sandboxDoc = useMemo(() => htmlSandboxDocument(), [])

      const hideTitleTip = useCallback(() => {
        if (titleTimerRef.current !== null) {
          clearTimeout(titleTimerRef.current)
          titleTimerRef.current = null
        }
        titlePointRef.current = null
        setTitleTip(null)
      }, [])

      const readPointerPoint = useCallback((event) => {
        const card = cardRef.current
        if (card === null) return null
        const rect = card.getBoundingClientRect()
        const point = { x: event.clientX - rect.left, y: event.clientY - rect.top }
        titlePointRef.current = point
        return point
      }, [])

      const onCanvasPointerEnter = useCallback((event) => {
        if (!ready || showCode) return
        if (readPointerPoint(event) === null) return
        if (titleTimerRef.current !== null) clearTimeout(titleTimerRef.current)
        titleTimerRef.current = setTimeout(() => {
          titleTimerRef.current = null
          const point = titlePointRef.current
          if (point !== null) setTitleTip(point)
        }, 2000)
      }, [ready, showCode, readPointerPoint])

      const onCanvasPointerMove = useCallback((event) => {
        const point = readPointerPoint(event)
        setTitleTip(current => current === null ? current : point)
      }, [readPointerPoint])

      useEffect(() => {
        if (showCode || !ready) hideTitleTip()
      }, [showCode, ready, hideTitleTip])

      useEffect(() => () => {
        if (titleTimerRef.current !== null) clearTimeout(titleTimerRef.current)
      }, [])

      useEffect(() => {
        if (isResult || loadingMessages.length <= 1) return undefined
        const timer = setInterval(() => {
          setLoadingIndex(index => (index + 1) % loadingMessages.length)
        }, 1400)
        return () => clearInterval(timer)
      }, [isResult, loadingKey])

      useEffect(() => {
        if (isSvgWidget) return
        setFrameReady(false)
        setFrameHeight(160)
      }, [isSvgWidget, showCode])

      useEffect(() => {
        if (isSvgWidget || showCode || frameReady) return undefined
        const ping = () => {
          const frame = iframeRef.current
          if (frame && frame.contentWindow) frame.contentWindow.postMessage({ type: 'dshwg:ping' }, '*')
        }
        ping()
        const timer = setInterval(ping, 250)
        return () => clearInterval(timer)
      }, [isSvgWidget, showCode, frameReady])

      useEffect(() => {
        if (isSvgWidget) return undefined
        const onMessage = (event) => {
          const frame = iframeRef.current
          if (frame === null || event.source !== frame.contentWindow) return
          const data = event.data
          if (!data || typeof data.type !== 'string') return
          if (data.type === 'dshwg:ready') {
            setFrameReady(true)
            return
          }
          if (data.type === 'dshwg:resize') {
            const height = Number(data.height)
            if (Number.isFinite(height)) setFrameHeight(Math.min(Math.max(Math.ceil(height), 20), 2000))
            return
          }
          if (data.type === 'dshwg:error') {
            setNotice({ kind: 'error', text: t('widget.htmlError', { message: String(data.message || '').slice(0, 220) }) })
            return
          }
          if (data.type === 'dshwg:link') {
            const href = typeof data.href === 'string' ? data.href.trim() : ''
            if (href === '') return
            try {
              const url = new URL(href)
              if (url.protocol !== 'http:' && url.protocol !== 'https:' && url.protocol !== 'mailto:') return
              const sidebar = hostCtx && typeof hostCtx.get === 'function' ? hostCtx.get('sidebarRight') : undefined
              if (sidebar && typeof sidebar.openTab === 'function') {
                try {
                  sidebar.openTab('browser', { params: { url: href } })
                  return
                } catch {}
              }
              window.open(href, '_blank', 'noopener,noreferrer')
            } catch {}
            return
          }
          if (data.type === 'dshwg:send-message') {
            const text = typeof data.text === 'string' ? data.text.trim() : ''
            if (text === '') return
            try {
              if (!inputActions || typeof inputActions.setDraft !== 'function' || typeof inputActions.submit !== 'function') {
                throw new Error(t('widget.unavailable'))
              }
              inputActions.setDraft(text)
              inputActions.submit()
            } catch (error) {
              setNotice({ kind: 'error', text: t('widget.actionFailed', { message: errorMessage(error) }) })
            }
            return
          }
          if (data.type === 'dshwg:capture-result') {
            const pending = captureRequestsRef.current.get(data.requestId)
            if (pending === undefined) return
            clearTimeout(pending.timer)
            captureRequestsRef.current.delete(data.requestId)
            if (data.error) pending.reject(new Error(String(data.error)))
            else pending.resolve(data)
          }
        }
        window.addEventListener('message', onMessage)
        return () => window.removeEventListener('message', onMessage)
      }, [hostCtx, inputActions, isSvgWidget, t])

      useEffect(() => {
        if (isSvgWidget || !frameReady) return undefined
        const frame = iframeRef.current
        const win = frame && frame.contentWindow
        if (!win) return undefined
        win.postMessage({
          type: 'dshwg:theme',
          vars: widgetThemeVars(cardRef.current),
          dark: colorScheme === 'dark',
        }, '*')
        const css = widgetCss(scope)
        if (!isResult) {
          win.postMessage({
            type: 'dshwg:update',
            html: sanitizeHtmlForStreaming(codeText),
            css,
            scope,
          }, '*')
          return undefined
        }
        const html = sanitizeHtmlForIframe(codeText)
        if (html === '') return undefined
        const controller = new AbortController()
        let cancelled = false
        inlineLocalImages(html, sessionId, hostCtx, controller.signal).then(finalHtml => {
          if (cancelled) return
          win.postMessage({ type: 'dshwg:finalize', html: finalHtml, css, scope }, '*')
        }).catch(() => {
          if (cancelled) return
          win.postMessage({ type: 'dshwg:finalize', html, css, scope }, '*')
        })
        return () => {
          cancelled = true
          controller.abort()
        }
      }, [hostCtx, isSvgWidget, frameReady, isResult, codeText, scope, sessionId])

      useEffect(() => {
        if (isSvgWidget || !frameReady) return
        const frame = iframeRef.current
        const win = frame && frame.contentWindow
        if (!win) return
        win.postMessage({
          type: 'dshwg:theme',
          vars: widgetThemeVars(cardRef.current),
          dark: colorScheme === 'dark',
        }, '*')
      }, [isSvgWidget, frameReady, colorScheme])

      useEffect(() => {
        if (notice === null) return undefined
        const timer = setTimeout(() => setNotice(null), notice.kind === 'error' ? 6000 : 4000)
        return () => clearTimeout(timer)
      }, [notice])

      useEffect(() => {
        if (!menuOpen) return undefined
        const onPointerDown = (event) => {
          const wrap = menuWrapRef.current
          if (wrap !== null && !wrap.contains(event.target)) setMenuOpen(false)
        }
        document.addEventListener('pointerdown', onPointerDown, true)
        const frame = requestAnimationFrame(() => {
          const first = menuRef.current && menuRef.current.querySelector('[role^="menuitem"]')
          if (first && typeof first.focus === 'function') first.focus()
        })
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true)
          cancelAnimationFrame(frame)
        }
      }, [menuOpen])

      const closeMenu = useCallback((refocus) => {
        setMenuOpen(false)
        if (refocus && menuTriggerRef.current) menuTriggerRef.current.focus()
      }, [])

      const onMenuKeyDown = useCallback((event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          closeMenu(true)
          return
        }
        if (event.key === 'Tab') {
          setMenuOpen(false)
          return
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') return
        const menu = menuRef.current
        if (menu === null) return
        event.preventDefault()
        const items = Array.from(menu.querySelectorAll('[role^="menuitem"]'))
        if (items.length === 0) return
        if (event.key === 'Home') {
          items[0].focus()
          return
        }
        if (event.key === 'End') {
          items[items.length - 1].focus()
          return
        }
        const current = items.indexOf(document.activeElement)
        const delta = event.key === 'ArrowDown' ? 1 : -1
        const next = current < 0
          ? (delta > 0 ? 0 : items.length - 1)
          : (current + delta + items.length) % items.length
        items[next].focus()
      }, [closeMenu])

      const runBusy = useCallback(async (name, operation) => {
        if (busyRef.current) return
        busyRef.current = true
        setBusyAction(name)
        setNotice(null)
        try {
          await operation()
        } catch (error) {
          setNotice({ kind: 'error', text: t('widget.actionFailed', { message: errorMessage(error) }) })
        } finally {
          busyRef.current = false
          setBusyAction(null)
        }
      }, [t])

      const getFileActions = () => {
        const service = hostCtx && typeof hostCtx.get === 'function' ? hostCtx.get('fileActions') : undefined
        if (service === undefined || service === null) throw new Error(t('widget.noFileActions'))
        return service
      }

      const getSvgElement = () => {
        const element = canvasRef.current && canvasRef.current.querySelector('svg')
        if (!element) throw new Error(t('widget.invalid'))
        return element
      }

      const requestHtmlCapture = useCallback(() => new Promise((resolve, reject) => {
        const frame = iframeRef.current
        if (!frame || !frame.contentWindow) {
          reject(new Error(t('widget.invalid')))
          return
        }
        const requestId = `capture-${Date.now()}-${Math.random().toString(36).slice(2)}`
        const timer = setTimeout(() => {
          captureRequestsRef.current.delete(requestId)
          reject(new Error(t('widget.captureTimeout')))
        }, 20000)
        captureRequestsRef.current.set(requestId, { resolve, reject, timer })
        frame.contentWindow.postMessage({ type: 'dshwg:capture', requestId }, '*')
      }), [t])

      const captureHtmlPng = useCallback(async () => {
        const result = await requestHtmlCapture()
        return dataUrlToBlob(result.dataUrl)
      }, [requestHtmlCapture])

      const reportSave = useCallback((result) => {
        if (result === undefined || result === null || result.status === 'cancelled') return
        if (result.status === 'saved') {
          setNotice({ kind: 'ok', text: t('widget.saved', { path: result.path || '' }) })
        } else {
          setNotice({ kind: 'ok', text: t('widget.downloadStarted') })
        }
      }, [t])

      const copyCode = useCallback(() => runBusy('copy-code', async () => {
        await writeClipboardText(codeText)
        setNotice({ kind: 'ok', text: t('widget.copiedText') })
      }), [codeText, runBusy, t])

      const downloadWidget = useCallback(() => runBusy('download-widget', async () => {
        const fileActions = getFileActions()
        if (!isSvgWidget) {
          const blob = new Blob([standaloneHtml(code, cardRef.current, scope, title)], { type: 'text/html;charset=utf-8' })
          const url = URL.createObjectURL(blob)
          try {
            const result = await fileActions.save({
              url,
              read: async () => blob,
              name: widgetFileName(title, '.html'),
              mediaType: 'text/html',
            }, 'download')
            reportSave(result)
          } finally {
            URL.revokeObjectURL(url)
          }
          return
        }
        const svgElement = getSvgElement()
        const sheet = standaloneSvg(svgElement, cardRef.current, scope)
        const blob = new Blob([sheet.markup], { type: 'image/svg+xml;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        try {
          const result = await fileActions.save({
            url,
            read: async () => blob,
            name: widgetFileName(title, '.svg'),
            mediaType: 'image/svg+xml',
          }, 'download')
          reportSave(result)
        } finally {
          URL.revokeObjectURL(url)
        }
      }), [code, isSvgWidget, reportSave, runBusy, scope, title, t])

      const copyImage = useCallback(() => runBusy('copy-image', async () => {
        const fileActions = getFileActions()
        const png = isSvgWidget
          ? await renderPng(getSvgElement(), cardRef.current, scope)
          : await captureHtmlPng()
        const url = URL.createObjectURL(png)
        try {
          await fileActions.copyImage({
            url,
            read: async () => png,
            name: widgetFileName(title, '.png'),
            mediaType: 'image/png',
          })
          setNotice({ kind: 'ok', text: t('widget.copiedImage') })
        } finally {
          URL.revokeObjectURL(url)
        }
      }), [captureHtmlPng, isSvgWidget, runBusy, scope, title, t])

      const saveImage = useCallback(() => runBusy('save-image', async () => {
        const fileActions = getFileActions()
        const png = isSvgWidget
          ? await renderPng(getSvgElement(), cardRef.current, scope)
          : await captureHtmlPng()
        const url = URL.createObjectURL(png)
        try {
          const mode = fileActions.canSaveAs === true ? 'saveAs' : 'download'
          const result = await fileActions.save({
            url,
            read: async () => png,
            name: widgetFileName(title, '.png'),
            mediaType: 'image/png',
          }, mode)
          reportSave(result)
        } finally {
          URL.revokeObjectURL(url)
        }
      }), [captureHtmlPng, isSvgWidget, reportSave, runBusy, scope, title, t])

      const addToChat = useCallback(() => runBusy('add-to-chat', async () => {
        const conversation = hostCtx && typeof hostCtx.get === 'function' ? hostCtx.get('conversation') : undefined
        if (!conversation) throw new Error(t('widget.noConversation'))
        let input
        try {
          const sessions = hostCtx.get('sessions')
          const binding = sessions && typeof sessions.binding === 'function' ? sessions.binding(sessionId) : undefined
          if (binding && conversation.input && typeof conversation.input.for === 'function') {
            input = conversation.input.for(binding.ctx)
          }
        } catch {}
        if (!input || typeof input.addReferences !== 'function') {
          throw new Error(t('widget.referenceFailed'))
        }
        if (typeof input.canInsertReferences === 'function' && !input.canInsertReferences()) {
          throw new Error(t('widget.referenceFailed'))
        }
        const backticks = (codeText.match(/`+/g) || []).reduce((longest, run) => Math.max(longest, run.length), 0)
        const fence = '`'.repeat(Math.max(3, backticks + 1))
        const label = t('widget.referenceLabel', { title })
        const referenceText = [
          label,
          '',
          `${fence}text`,
          codeText,
          fence,
        ].join('\n')
        const added = input.addReferences([{
          source: 'reference',
          ref: referenceText,
          label,
          clipboardText: referenceText,
        }])
        if (!added) throw new Error(t('widget.referenceFailed'))
        if (typeof input.focus === 'function') input.focus()
        setNotice({ kind: 'ok', text: t('widget.addedToChat') })
      }), [codeText, hostCtx, runBusy, sessionId, t, title])

      const selectMenuItem = (action) => {
        closeMenu(true)
        action()
      }

      const menuItem = (label, icon, action, extra) => h('button', {
        type: 'button',
        role: extra && extra.checkbox ? 'menuitemcheckbox' : 'menuitem',
        ...(extra && extra.checkbox ? { 'aria-checked': extra.checked } : {}),
        className: 'dsh-wg-menu-item',
        disabled: pending,
        onClick: () => selectMenuItem(action),
      }, h('span', { className: 'dsh-wg-menu-icon', 'aria-hidden': 'true' }, icon), h('span', null, label))

      const toolbar = ready ? h('div', {
        className: 'dsh-wg-tools',
        role: 'group',
        'aria-label': t('widget.actions'),
        onPointerEnter: hideTitleTip,
      },
        h('button', {
          type: 'button',
          className: 'dsh-wg-btn dsh-wg-btn-labeled',
          'aria-label': t('widget.addToChat'),
          title: t('widget.addToChat'),
          disabled: pending,
          onClick: addToChat,
        }, iconAdd, h('span', { className: 'dsh-wg-btn-label' }, t('widget.addToChat'))),
        h('button', {
          type: 'button',
          className: 'dsh-wg-btn',
          'aria-label': t('widget.download'),
          title: t('widget.download'),
          disabled: pending,
          onClick: downloadWidget,
        }, iconDownload),
        h('div', {
          className: 'dsh-wg-more',
          ref: menuWrapRef,
          onBlur: (event) => {
            const wrap = menuWrapRef.current
            if (wrap !== null && !wrap.contains(event.relatedTarget)) setMenuOpen(false)
          },
        },
          h('button', {
            type: 'button',
            ref: menuTriggerRef,
            className: 'dsh-wg-btn',
            'aria-label': t('widget.more'),
            title: t('widget.more'),
            'aria-haspopup': 'menu',
            'aria-expanded': menuOpen,
            disabled: pending,
            onClick: () => setMenuOpen(value => !value),
          }, iconMore),
          menuOpen ? h('div', {
            ref: menuRef,
            className: 'dsh-wg-menu',
            role: 'menu',
            'aria-label': t('widget.more'),
            onKeyDown: onMenuKeyDown,
          },
            menuItem(t('widget.copyImage'), iconCopyImage, copyImage),
            menuItem(t('widget.saveImage'), iconSaveImage, saveImage),
            menuItem(t('widget.copyCode'), iconCopyCode, copyCode),
            menuItem(t(showCode ? 'widget.hideCode' : 'widget.viewCode'), iconViewCode,
              () => setShowCode(value => !value), { checkbox: true, checked: showCode })
          ) : null
        )
      ) : null

      const loadingLabel = loadingMessages.length > 0
        ? loadingMessages[loadingIndex % loadingMessages.length]
        : t('widget.loading')
      const loadingBody = h('div', { className: 'dsh-wg-loading', role: 'status' },
        h('span', { className: 'dsh-wg-spinner', 'aria-hidden': 'true' }),
        h('span', null, loadingLabel))

      let body
      if (isError) {
        body = h('div', { className: 'dsh-wg-error', role: 'alert' }, errorText || t('widget.invalid'))
      } else if (isSvgWidget) {
        if (sanitized.ok === true && sanitized.hasVisual === true) {
          body = h('div', {
            ref: canvasRef,
            className: 'dsh-wg-canvas',
            onPointerEnter: onCanvasPointerEnter,
            onPointerMove: onCanvasPointerMove,
            onPointerLeave: hideTitleTip,
            dangerouslySetInnerHTML: { __html: svgDisplay.html },
          })
        } else if (!isResult) {
          body = loadingBody
        } else {
          body = h('div', { className: 'dsh-wg-error' },
            codeText === '' ? t('widget.noCode') : t('widget.invalid'))
        }
      } else if (!isResult && (codeText === '' || looksLikeSvgPrefix(codeText))) {
        body = loadingBody
      } else if (isResult && codeText === '') {
        body = h('div', { className: 'dsh-wg-error' }, t('widget.noCode'))
      } else {
        body = h('iframe', {
          ref: iframeRef,
          className: 'dsh-wg-frame',
          sandbox: 'allow-scripts',
          srcDoc: sandboxDoc,
          style: { height: `${frameHeight}px` },
          'aria-label': title,
        })
      }

      const showingCode = ready && showCode

      return h('article', {
        ref: cardRef,
        className: `dsh-wg dsh-wg-card ${scope}`,
        style: seriesStyle,
        'data-tool': 'widget',
        'data-phase': phase,
        'data-format': isSvgWidget ? 'svg' : 'html',
        'aria-label': title,
        'aria-busy': (!isResult || pending) ? 'true' : undefined,
      },
      h('style', null, BASE_CSS),
      h('style', null, widgetCss(scope)),
      toolbar,
      isResult ? null : h('div', { className: 'dsh-wg-progress', 'aria-hidden': 'true' }),
      h('div', { className: 'dsh-wg-body' },
        showingCode
          ? h('pre', { className: 'dsh-wg-code', tabIndex: 0, 'aria-label': t('widget.codeLabel') }, codeText)
          : body),
      titleTip === null ? null : h('div', {
        className: 'dsh-wg-title-tip',
        role: 'tooltip',
        'aria-hidden': 'true',
        style: { left: `${titleTip.x}px`, top: `${titleTip.y}px` },
      }, svgDisplay.title || title),
      h('div', {
        className: 'dsh-wg-notice',
        role: 'status',
        'aria-live': 'polite',
        'aria-atomic': 'true',
        'data-kind': pending ? 'busy' : notice === null ? undefined : notice.kind,
        'data-empty': !pending && notice === null ? 'true' : undefined,
      }, pending
        ? h(React.Fragment, null,
          h('span', { className: 'dsh-wg-spinner', 'aria-hidden': 'true' }),
          h('span', null, t('widget.working')))
        : notice === null ? '' : notice.text))
    }

    function fenceTitle(meta, code) {
      if (typeof meta === 'string') {
        const match = meta.match(/(?:^|\s)title\s*=\s*(?:"([^"]*)"|'([^']*)'|(\S+))/i)
        if (match) {
          const title = (match[1] || match[2] || match[3] || '').trim()
          if (title !== '') return title
        }
      }
      if (typeof code === 'string' && code !== '') {
        try {
          const doc = new DOMParser().parseFromString(code, 'image/svg+xml')
          const title = doc.querySelector('title')
          const text = title && title.textContent ? title.textContent.trim() : ''
          if (text !== '') return text
        } catch {}
        try {
          const doc = new DOMParser().parseFromString(code, 'text/html')
          const title = doc.querySelector('title')
          const text = title && title.textContent ? title.textContent.trim() : ''
          if (text !== '') return text
        } catch {}
      }
      return ''
    }

    function looksLikeSvg(code) {
      return /^(?:<\?xml[\s\S]*?\?>\s*)?<svg[\s>]/i.test(String(code ?? '').trim())
    }

    function looksLikeSvgPrefix(code) {
      return /^(?:<\?xml[\s\S]*?\?>\s*)?<(?:s|sv|svg)?$/i.test(String(code ?? '').trim())
    }

    const HTML_FORBIDDEN_TAGS = ['iframe', 'object', 'embed', 'meta', 'link', 'base', 'form']

    function sanitizeHtmlForIframe(html) {
      let text = String(html ?? '')
      for (const tag of HTML_FORBIDDEN_TAGS) {
        text = text.replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, 'gi'), '')
        text = text.replace(new RegExp(`<${tag}\\b[^>]*\\/?>`, 'gi'), '')
      }
      return text
        .replace(/\b(href|action)\s*=\s*["'](javascript|data):[^"']*/gi, (_match, name) => `${name}=""`)
        .replace(/\bsrc\s*=\s*["']javascript:[^"']*/gi, 'src=""')
    }

    function sanitizeHtmlForStreaming(html) {
      let text = sanitizeHtmlForIframe(html)
      text = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      text = text.replace(/<script\b[^>]*\/>/gi, '')
      const scriptStart = text.search(/<script\b/i)
      if (scriptStart >= 0) text = text.slice(0, scriptStart)
      text = text.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      text = text.replace(/\b(href|action)\s*=\s*["'](?:javascript|data):[^"']*/gi, (_match, name) => `${name}=""`)
      text = text.replace(/\bsrc\s*=\s*["']javascript:[^'"]*/gi, 'src=""')
      return text
    }

    function localImagePath(value) {
      const source = String(value ?? '').trim()
      if (source === '' || /^(?:data:|blob:|https?:|#)/i.test(source)) return ''
      if (/^file:/i.test(source)) {
        try {
          const url = new URL(source)
          if (url.protocol !== 'file:') return ''
          return decodeURIComponent(url.pathname)
        } catch {
          return ''
        }
      }
      if (/^[a-z][a-z0-9+.-]*:/i.test(source)) return ''
      const path = source.split(/[?#]/)[0]
      return /\.(?:png|jpe?g|gif|webp|avif|bmp|ico|svg)$/i.test(path) ? path : ''
    }

    function imageMimeForPath(path) {
      const lower = String(path).toLowerCase()
      if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg'
      if (lower.endsWith('.gif')) return 'image/gif'
      if (lower.endsWith('.webp')) return 'image/webp'
      if (lower.endsWith('.avif')) return 'image/avif'
      if (lower.endsWith('.svg')) return 'image/svg+xml'
      if (lower.endsWith('.ico')) return 'image/x-icon'
      if (lower.endsWith('.bmp')) return 'image/bmp'
      return 'image/png'
    }

    function bytesToBase64(bytes) {
      let binary = ''
      const chunk = 0x8000
      for (let index = 0; index < bytes.length; index += chunk) {
        binary += String.fromCharCode.apply(null, bytes.subarray(index, index + chunk))
      }
      return btoa(binary)
    }

    async function inlineLocalImages(html, sessionId, hostCtx, signal) {
      const remote = hostCtx && (hostCtx.remote || (typeof hostCtx.get === 'function' ? hostCtx.get('remote') : undefined))
      const workspaceFiles = remote && remote.workspaceFiles
      if (!workspaceFiles || typeof workspaceFiles.readBytes !== 'function') return html

      const pattern = /(<(?:img|image)\b[^>]*?\s(?:src|href)\s*=\s*)(["'])(.*?)\2/gi
      const found = new Map()
      let match
      while ((match = pattern.exec(html)) !== null) {
        const path = localImagePath(match[3])
        if (path !== '') found.set(match[3], path)
      }
      if (found.size === 0) return html

      const replacements = new Map()
      for (const [raw, path] of found) {
        try {
          const response = await workspaceFiles.readBytes(sessionId, path, {}, signal)
          if (!response || response.ok !== true || !response.value || !response.value.data) continue
          const bytes = new Uint8Array(response.value.data)
          if (bytes.length === 0 || bytes.length > 8 * 1024 * 1024) continue
          replacements.set(raw, `data:${imageMimeForPath(path)};base64,${bytesToBase64(bytes)}`)
        } catch {}
      }
      if (replacements.size === 0) return html
      pattern.lastIndex = 0
      return html.replace(pattern, (whole, prefix, quote, raw) => {
        const resolved = replacements.get(raw)
        return resolved === undefined ? whole : `${prefix}${quote}${resolved}${quote}`
      })
    }

    function parseFencePayload(lang, meta, code) {
      const jsonFence = lang === 'show_widget' || lang === 'show-widget'
      if (jsonFence) {
        try {
          const parsed = JSON.parse(code)
          if (parsed && typeof parsed.widget_code === 'string') {
            const title = (typeof parsed.title === 'string' ? parsed.title.trim() : '') || fenceTitle(meta, parsed.widget_code)
            const loadingMessages = Array.isArray(parsed.loading_messages)
              ? parsed.loading_messages.filter(item => typeof item === 'string' && item.trim() !== '').slice(0, 12)
              : []
            return { code: parsed.widget_code, title, loadingMessages }
          }
        } catch {}
        return null
      }
      const text = typeof code === 'string' ? code : ''
      return { code: text, title: fenceTitle(meta, text), loadingMessages: [] }
    }

    function createWidgetFenceLayer(ctx) {
      return function WidgetFenceLayer(props) {
        const { code, streaming, meta, children, t, lang } = props
        const fenceLang = String(lang ?? '').toLowerCase()
        const rawId = React.useId()
        const payload = useMemo(
          () => parseFencePayload(fenceLang, meta, code),
          [fenceLang, meta, code],
        )
        const callId = useMemo(() => `fence-${hashString(String(rawId))}`, [rawId])
        if (payload === null) return children
        const block = {
          args: {
            text(key) {
              if (key === 'title') return payload.title
              if (key === 'widget_code') return payload.code
              return undefined
            },
            value() { return undefined },
          },
          content: [],
          isError: false,
          callId,
          loading_messages: payload.loadingMessages,
        }
        return h(ShowWidgetView, {
          ...props,
          phase: streaming ? 'preparing' : 'result',
          block,
          callId,
          t,
          hostCtx: ctx,
        })
      }
    }

    const plugin = {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en: EN, zh: ZH }), 'widget-guidelines: locale')
        const Guidelines = props => h(GuidelinesView, props)
        const WidgetFenceLayer = createWidgetFenceLayer(ctx)
        ctx.slots.inject('tool.call.toolview', () => ctx.slots.register({
          name: 'tool.call.toolview',
          key: 'widget_guidelines',
          locale: NS,
        }, Guidelines))
        ctx.slots.inject('conversation.chat.markdown.fence', function* () {
          for (const key of ['widget', 'svg', 'show_widget', 'show-widget', 'visualizer_widget']) {
            yield ctx.slots.register({
              name: 'conversation.chat.markdown.fence',
              key,
              id: 'dsh-widget-guidelines/fence',
              locale: NS,
            }, WidgetFenceLayer)
          }
        })
      },
    }

    // Opt-in test surface for a local DOM smoke test; production never sets it.
    if (typeof globalThis !== 'undefined' && globalThis.__DSH_WIDGET_TEST__ === true) {
      plugin.__test = {
        sanitizeSvg, widgetCss, standaloneSvg, standaloneHtml, renderPng, fenceTitle,
        looksLikeSvg, looksLikeSvgPrefix, parseFencePayload, htmlSandboxDocument, dataUrlToBlob,
        sanitizeHtmlForIframe, sanitizeHtmlForStreaming, inlineLocalImages,
      }
    }
    return plugin
  },
})
