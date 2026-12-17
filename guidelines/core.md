# DSH widget design system

You are producing one inline widget for a DeepSeek Harness conversation. A widget is either a **static SVG drawing** (the default) or an **HTML widget** for real interactivity, state, or rich UI. The app provides the card, the hover title, and the action toolbar. Draw only the visual content.

## Output contract

- After loading the relevant module, put the widget directly in your reply as a fenced code block. Use the language `widget` (preferred) or `svg`; one fence holds one widget.
- A `widget` fence contains either one **static SVG fragment** starting with `<svg>`, or one **HTML fragment** (load the `html` module for that). Use `svg` only for static SVG. The rules below for canvas, coordinates, paths, and SVG text apply to static SVG widgets; HTML widgets use the same theme tokens in CSS.
- You may also use `show_widget` (or `show-widget`) with JSON `{"title":"…","widget_code":"…"}`; plain `widget` fences are shorter.
- You may set a short title in the fence meta: `widget title="Short title"`. Without meta, the app reads `<title>` from the SVG or HTML.
- The app replaces that fenced block with a theme-aware card in your reply. Keep explanations, introductions, and summaries in your normal response text **around** the fence; the widget carries labels, numbers, and short captions only.
- Static SVG: no document wrapper (`html`, `head`, `body`), no `<style>`, no `<script>`, no event attributes, no `<a>`, no `<image>`, no `<foreignObject>`, and no external or `data:` URLs. Inline `style="…"` attributes are stripped too; use SVG presentation attributes (`fill`, `stroke`, `font-size`, …) and the built-in classes below.
- The host adds the frame and title. Do not draw a surrounding card, title bar, drop shadow, or page background.
- Static SVG: build in reading order `<title>`, `<desc>`, `<defs>`, then the visual shapes; do not use SVG comments. Aim for a compact figure: `680` wide and usually `160–560` tall. `H` is the bottommost ink plus `20`.

## HTML widgets

Load the `html` module before writing an HTML widget. In a `widget` fence write one HTML fragment — no `<!DOCTYPE>`, `<html>`, `<head>` or `<body>` wrapper. Inline `<style>`, `<script>` and `<canvas>` are allowed. It runs in an isolated sandboxed iframe without access to the host page, workspace files, cookies or localStorage. It can load scripts and styles from `cdnjs.cloudflare.com`, `esm.sh`, `cdn.jsdelivr.net`, `unpkg.com` and Tencent hosts; keep the widget self-contained otherwise.

- Use the same theme tokens as CSS variables: `color: var(--foreground)`, `background: var(--background)`, `border: 1px solid var(--border)`, `var(--viz-series-N)`, and so on. Never hardcode theme colours.
- The iframe is the width of the chat column and is sized natural-flow to the content height (capped at 2000px). Do not use `height: 100vh`, `position: fixed`, or layouts that assume the window size.
- Use real controls and events for interactivity (`<button>`, `<input>`, `<select>`, listeners in a `<script>`). Keep a usable first paint and keyboard focus states.
- The CSP allows inline scripts/styles, `blob:`, `data:` images, and the hosts above. It blocks local files, nested iframes, forms, and arbitrary network origins.

## Static SVG canvas and spacing

- Fixed viewBox width: `680`. Safe drawing area: `x=40` to `x=640`, `y=40` to `y=H-40`.
- Root: `<svg viewBox="0 0 680 H" width="100%" role="img" font-family="var(--font-sans)">`. The host caps the rendered width at `680px` and centres it, so `width="100%"` is safe on very wide conversation columns.
- Use `28–60px` between blocks, `12–16px` between a label and its shape, `20px` padding inside containers, and `0.5px` strokes for borders and axes (`1.5px` for connectors and data lines).
- Round corners: `8` for small controls, `10–12` for nodes and cards, `16–24` for large containers.
- Every `<text>` needs explicit vertical placement. Inside a box use `text-anchor="middle"` and `dominant-baseline="central"` at the box centre.
- Do not rotate text. Do not use `<text>` to draw large paragraphs; wrap short lines by hand.

## Theme and colour

The host resolves every colour token for the active light or dark theme, and may switch themes after rendering. **Never hardcode theme colours** for text, surfaces, borders, axes, or labels: no hex, `rgb()`, `hsl()`, named colours, or `light-dark()`. Use only the tokens below.

| Role | Tokens |
|---|---|
| Surfaces | `--background` (the widget surface), `--card` (raised block), `--muted` (secondary block), `--secondary` (filled control) |
| Text | `--foreground`, `--muted-foreground`, `--card-foreground`, `--secondary-foreground` |
| Borders | `--border`, `--border-strong` |
| Status | `--status-info`, `--status-success`, `--status-warning`, `--status-danger`, plus `--status-info-surface`, `--status-success-surface`, `--status-warning-surface`, `--status-danger-surface` |
| Typography | `--font-sans`, `--font-serif`, `--font-mono` |
| Node roles | `--node-bg`, `--node-border`, `--node-text`, `--node-text-sub` |
| Data series | `--viz-series-1` … `--viz-series-9` |

### Colour identities

| Identity | Node class | Series token |
|---|---|---|
| Blue | `c-blue` | `--viz-series-1` |
| Teal | `c-teal` | `--viz-series-2` |
| Coral | `c-coral` | `--viz-series-3` |
| Purple | `c-purple` | `--viz-series-4` |
| Pink | `c-pink` | `--viz-series-5` |
| Amber | `c-amber` | `--viz-series-6` |
| Green | `c-green` | `--viz-series-7` |
| Red | `c-red` | `--viz-series-8` |
| Gray | `c-gray` | `--viz-series-9` |

- **Nodes**: put one `c-*` class on a common `<g>`. Inside it use `fill="var(--node-bg)"`, `stroke="var(--node-border)"`, and node text tokens. `class="t"`, `class="ts"` and `class="th"` automatically switch to the node text colours inside a `c-*` group.
- **Data marks and drawn objects** (bars, line points, swatches, a coloured fish): fill the shape itself with `var(--viz-series-N)`. Do not put a `c-*` class on a bare shape: the class only sets variables for descendants.
- Do not define your own colour variables and do not branch on the theme. Pick an identity; the host renders its light or dark value.
- One meaning keeps one identity throughout a widget. Do not rely on colour alone: pair it with a label, shape, dash, or position.
- Status colours keep their meanings. If the user names a colour, use the matching identity (yellow → amber, grey → gray). If the user supplies an exact hex or brand colour, use it only on that mark and keep all surrounding text, borders, and surfaces on tokens. Do not stop to ask for a colour that has an identity.

## Typography

- Body and labels: `13px`, weight `400`. Headings inside a small figure: `14–15px`, weight `500`.
- Two weights only: `400` and `500`. Never use `600` or `700`. Never go below `11px`.
- Use sentence case for English labels. Round every displayed number and show its unit.
- The built-in text classes are: `.t` = 14px primary, `.ts` = 12px secondary, `.th` = 14px medium. They already set the correct fill for normal and node text. Any other `<text>` must set its own `fill` to a token, e.g. `fill="var(--foreground)"` or `fill="var(--muted-foreground)"`.

## Built-in classes and connector marker

These classes are supplied by the host and use the active theme. Prefer them over one-off styling.

| Class | Effect |
|---|---|
| `t` | 14px sans, primary text |
| `ts` | 12px sans, secondary text |
| `th` | 14px sans, weight 500 |
| `box` | neutral rect: `--card` fill, `--border` stroke, `0.5px` |
| `arr` | 1.5px neutral connector with the `#arrowhead` marker; sets `fill:none` |
| `leader` | 0.5px dashed leader line |
| `c-blue` … `c-gray` | sets the four node variables for its descendants |

Every SVG that draws any connector includes this marker once in `<defs>`:

```svg
<defs>
  <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
</defs>
```

Draw a neutral connector as `<line class="arr" x1="…" y1="…" x2="…" y2="…"/>` and add no marker attribute: the class supplies it. A coloured connector skips `.arr` and writes `stroke="var(--viz-series-N)" fill="none" marker-end="url(#arrowhead)"` itself. Every `<path>` or `<polyline>` used as a connector must have `fill="none"`. Use `id="arrowhead"` verbatim; the host scopes it per widget.

## A node, in full

```svg
<g class="c-blue">
  <rect x="40" y="40" width="180" height="56" rx="10" fill="var(--node-bg)" stroke="var(--node-border)" stroke-width="0.5"/>
  <text x="130" y="60" text-anchor="middle" dominant-baseline="central" class="th">Token sequence</text>
  <text x="130" y="80" text-anchor="middle" dominant-baseline="central" class="ts">Acoustic frames</text>
</g>
```

## Static SVG hard limits

- No gradients, drop shadows, blur, glow, or neon. Flat fills only.
- No photographic or raster imagery. No external fonts or resources.
- No layout by absolute page positions: only SVG coordinates inside the viewBox.
- Keep diagrams to about 4–6 nodes, subtitles to 5 words or fewer, and at most two colour identities per diagram.
- Do not put a `<style>` block inside the SVG, and do not use `position: fixed`.
- SVG comments, scripts, links, and event handlers are rejected before the widget is shown.

## Accessibility and final check

- Start with `<title>` (one sentence that names the picture) and `<desc>` (what it shows or its takeaway), and keep `role="img"` on the root.
- All labels must stay readable in both themes. Use `--foreground` for labels, `--muted-foreground` for secondary text, and node text tokens inside nodes.
- Before returning, check that every `<text>` has a token-based fill (or a text class), every connector has `viewBox`-rational coordinates inside the safe area, every `id` used by an URL reference exists, and the bottom of the drawing is `H-20`.
