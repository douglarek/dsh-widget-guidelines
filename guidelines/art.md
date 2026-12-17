# Art and illustration module

Use SVG illustration when a metaphor, object, or scene makes the idea clearer than a diagram. The technical rules from the core guide still apply: one `680`-wide viewBox, safe area `x=40..640`, theme-safe tokens, flat fills, and no external assets.

## Composition

- One clear subject. Fill the canvas with it; avoid a lonely icon in a large empty frame.
- Give the subject the largest area and the strongest colour. Supporting shapes are smaller and quieter.
- Layer overlapping opaque shapes for depth. Use an overlap or cut-out rather than a drop shadow. Clip shapes with `<clipPath>` or `<mask>` when a shape must be cut out cleanly.
- Establish a simple ground line, container, or stage only when it helps the scene read; otherwise use the space.
- Leave 32–40px around the drawing and end the bottom at `H−20`.

## Shapes and colour

- Build from simple geometry and soft curves: `<rect rx>`, `<circle>`, `<ellipse>`, and `<path>` with cubic curves. An illustration is not a pile of tiny icons.
- Use the `c-*` node classes for objects that carry a label or behave like boxes. Fill drawn objects themselves with `var(--viz-series-N)`; labels stay on `--foreground` or `--muted-foreground`.
- Keep to two or three identities for the main subjects. Mixing all nine reads as noise. Backgrounds and connectors use surface, text, and border tokens.
- Flat fills only: no gradients, blur, glow, or drop shadows. Texture can be repeated lines, dots, or hatching in a border token.
- Use `fill-opacity` for depth or emphasis only when it does not reduce contrast below readable levels.
- Do not use literal colours for scenery or text. An exact colour the user requested may fill that named object only.

## Construction

- Place a description of the subject in `<title>` and a one-sentence takeaway in `<desc>`, then draw.
- Build main silhouettes first, then inner detail, then optional labels.
- For a physical part, keep a consistent light direction by using opaque overlapping shapes rather than shadows.
- Use `<g transform="rotate(…)">` for radial symmetry, `translate(…)` for repeated elements, and `<use href="#id">` for copies of a local symbol. IDs are scoped automatically.
- If adding text, keep it short. Use a `.th`/`.ts` class and make sure it does not sit on a busy part of the drawing.
- Use sparse dashed connectors with `.leader` for callouts; place the label in clean space.

## Watch out for

- No emoji, no raster images, no foreignObject, no `<image>`, no `<style>`, no scripts.
- No fake UI chrome, screenshots, or logos of third parties.
- Do not pack in detail you cannot make legible at 680px wide; simplify the metaphor.
- The host title and toolbar already name the card — the drawing itself does not need a title bar.
