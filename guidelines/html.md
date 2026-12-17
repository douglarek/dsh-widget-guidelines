# Html module

Use an HTML widget when the user needs **real interactivity**: state, controls, tabs, filters, a calculator, drag/drop, animation, DOM or canvas drawing, or a layout that static SVG cannot express. For a static diagram, chart, mockup, or illustration, the SVG path is usually cleaner and smaller.

## Output

- Put one HTML fragment in a `widget` fence, or use `show_widget` JSON with `title` and `widget_code`.
- Do **not** include `<!DOCTYPE>`, `<html>`, `<head>` or `<body>`. The host inserts your fragment into the `#root` element of a sandboxed iframe. Include `<style>` and `<script>` inside the fragment when needed.
- One widget per fence. Keep labels and short text in the widget; put the explanation in your normal reply around it.
- You can set a title in the JSON payload or the fence meta: `widget title="Short title"`. Without one, a `<title>` in the fragment is used if present.
- In `show_widget` JSON you can also add `loading_messages`: a short array of rotating labels shown while the widget is still streaming.
- The host already provides the card and actions. Do not draw a page header, title bar, browser chrome, or outer frame.

## Theme tokens and type

Every token from the core colour and typography tables is available as a CSS custom property in the iframe:

- Surfaces: `--background`, `--card`, `--muted`, `--secondary`
- Text: `--foreground`, `--muted-foreground`, `--card-foreground`, `--secondary-foreground`
- Borders: `--border`, `--border-strong`
- Status: `--status-info/success/warning/danger` and the matching `-surface` tokens
- Series: `--viz-series-1` … `--viz-series-9`
- Node roles: `--node-bg`, `--node-border`, `--node-text`, `--node-text-sub` (also set by a `c-blue` … `c-gray` parent class)
- Fonts and radii: `--font-sans`, `--font-serif`, `--font-mono`, `--border-radius-md/lg/xl`

Use them in CSS: `background: var(--card)`, `color: var(--foreground)`, `border: 1px solid var(--border)`. **Never hardcode theme colours** (no hex, `rgb()`, `hsl()`, named colours, or `light-dark()`), and never branch on light/dark in JS. The host updates the variables when the DSH theme changes.

- Base body text: `13px`–`14px`, line-height `1.5`–`1.6`, weight `400`; headings `15px`–`16px` weight `500`.
- Two weights only: `400` and `500`. Do not go below `11px`.
- Use system fonts via `var(--font-sans)`; do not load remote fonts.
- Re-use the SVG classes only when the element is actually an SVG. For HTML text use normal CSS `color`; for HTML cards use `background`/`border`, not `fill`.

## Layout and height

- The iframe is about the width of the chat column. Build with normal flow, `width: 100%`, flex/grid, and `max-width: 100%` images.
- The host measures `#root` and resizes the iframe to its natural content height (20–2000px). Do **not** use `height: 100vh`, `window.innerHeight`, `position: fixed`, or a fixed outer height; let the document grow.
- Keep the composition compact: padding `12`–`20px`, gaps `8`–`16px`, corner radii `8`–`16px`.
- On narrow widths, let flex/grid wrap or use a local `overflow-x: auto` for a wide table. Do not rely on page-level scrolling.
- No page background; the widget sits on the host surface. Set backgrounds only on your own cards/blocks with token variables.

## Interactivity

- Use real controls: `<button type="button">`, `<input>`, `<select>`, `<label>`, `<output>`, and event listeners in an inline `<script>`.
- Keep a sensible static first paint — render the initial state in HTML, then enhance it with JS. Do not require a script to reveal the content.
- Wire keyboard accessibility and visible `:focus-visible` outlines; do not use clickable `<div>`s.
- State is local state in the iframe. Do not call `alert`, navigate the page, open windows, or rely on `localStorage`, cookies, or file inputs.
- Do not depend on a relative URL or a local file. Inline data is safest. Scripts, styles and images may load from `cdnjs.cloudflare.com`, `esm.sh`, `cdn.jsdelivr.net`, `unpkg.com` and Tencent hosts; no other network origins are allowed.
- `<iframe>`, nested frames, and form submissions are blocked. Do not try to reach the host page.
- Guard async work with try/catch and show a visible error state instead of leaving a blank control.

## Host bridge and local images

The sandbox exposes two helpers:

- `window.sendMessage(text)` — puts the text in the composer and submits it as a user message (trimmed, max 500 characters). Use it only for an explicit action such as a clear “继续” button.
- `window.openLink(url)` — opens an absolute `http:`, `https:` or `mailto:` link through the host. Normal `<a href="…">` clicks are intercepted automatically; use absolute URLs rather than relative ones.

An `<img src="…">` or `<image href="…">` pointing to a workspace-relative or absolute image file (`.png`, `.jpg`, `.gif`, `.webp`, `.svg`, …) is read through the host and inlined as a data URL before the widget renders. If the file is missing it stays unchanged. Keep image files small — up to about 8 MB per image.

During streaming the host sends partial HTML **without scripts**; scripts run once the reply settles. Do not rely on a script having run for the initial paint.

## A small counter widget

````markdown
```widget title="Priority counter"
<style>
  .counter { display:flex; align-items:center; gap:12px; padding:14px 16px; border:1px solid var(--border); border-radius:12px; background:var(--card); color:var(--foreground); font:14px var(--font-sans); }
  button { border:0; border-radius:8px; padding:6px 12px; background:var(--viz-series-2); color:var(--background); font:inherit; }
  output { min-width:2ch; font-weight:500; }
</style>
<div class="counter">
  <span>Saved ideas</span>
  <button type="button" id="minus" aria-label="Remove one">−</button>
  <output id="count">3</output>
  <button type="button" id="plus" aria-label="Add one">+</button>
</div>
<script>
  var count = 3
  var out = document.getElementById('count')
  function update() { out.textContent = String(count) }
  document.getElementById('plus').addEventListener('click', function () { count++; update() })
  document.getElementById('minus').addEventListener('click', function () { count = Math.max(0, count - 1); update() })
</script>
```
````

## Final check

- No wrapper document, no `<iframe>`, no hardcoded theme colours, no viewport-height layout.
- The initial DOM already shows a usable state; scripts enhance it.
- Button labels and `aria-label`s are present, focus outlines are visible, and the layout wraps at narrow widths.
- If a library is loaded from a CDN, it is only one that the host allows, and the widget still shows text if the library fails.
