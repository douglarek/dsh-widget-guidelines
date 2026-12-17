# Diagram module

Use this module for flows, architectures, sequences, containment, and “how does it work” explanations.

## Pick the right shape

| What the user needs | Draw |
|---|---|
| A sequence, process, or cause → effect | Horizontal flowchart: one direction, box → box → box |
| What lives inside what | Structural diagram: nested rounded containers |
| A mental model or physical metaphor | Illustrative diagram: a cross-section, stack, or simple spatial metaphor |
| Several states of one system | Small annotated stages or a numbered strip; avoid a ring of boxes |

## Flowchart

- Prefer left → right with a single direction. At `680` wide the safe row is `x=40..640`; four boxes of `126–136px` with `28–32px` gaps fit. Use fewer boxes rather than shrinking below `110px` wide.
- A single-line box is `44px` tall; a two-line box is `56px`; a three-line box is `72px`. Keep boxes of the same kind the same height.
- Centre the title at `box_top + 20` and the subtitle at `box_top + 39` (for a two-line box) with `text-anchor="middle"` and `dominant-baseline="central"`.
- Box width: `max(title_chars × 7.2, subtitle_chars × 6.2) + 24` (count CJK characters as about 12px wide). Round to a clean number.
- Leave `24–36px` for an arrow between boxes. End the line `4–6px` before the next box.
- Use one identity for all ordinary steps unless two kinds of steps carry different meanings. Do not add colour for decoration.
- Max 5–6 nodes. If the process loops, show it as a linear chain with one curved return arrow, or split into numbered stages; do not draw a ring of boxes.
- Optional step numbers: a `20px` circle at the box's top-left with `fill="var(--card)"`, `stroke="var(--border)"`, and an 11px text label.

### Two-line node pattern

```svg
<g class="c-teal">
  <rect x="40" y="62" width="176" height="56" rx="10" fill="var(--node-bg)" stroke="var(--node-border)" stroke-width="0.5"/>
  <text x="128" y="82" text-anchor="middle" dominant-baseline="central" class="th">Tokeniser</text>
  <text x="128" y="100" text-anchor="middle" dominant-baseline="central" class="ts">waveform → tokens</text>
</g>
```

Wire boxes with `<line class="arr" .../>` (the class supplies the neutral stroke and `#arrowhead`). To colour a connector, omit `.arr` and set `stroke="var(--viz-series-N)" fill="none" marker-end="url(#arrowhead)"`; add a text label so colour is not the only signal.

## Structural diagram

- Outermost container: a large rounded rect, `rx="20–24"`, one identity, `0.5px` stroke; pad its contents by `20px`.
- Inner regions: `rx="8–12"` rounded rects. Use a second identity only when that region means something different.
- At most two or three nesting levels. Label a region in its top-left corner with `.th` or `.ts`, not in the middle of other content.
- For a tiny data model, draw 2–4 entity cards with a field list inside, linked by neutral connectors. Do not attempt a full database diagram.

## Illustrative diagram

- Reduce the subject to its essential parts. Examples: a transformer as stacked slabs, a cache as a shelf of slots, a queue as a row of tickets, memory as a highlighted pipeline.
- Draw from left to right or bottom to top in the direction the process flows.
- Use the identities to encode meaning, not decoration. If colour encodes intensity, cool identities (teal, blue, purple) read as calm and warm identities (amber, coral, red) read as active.
- Keep labels outside the drawn object with `class="leader"` leader lines when the object is busy. Inside labels are fine when they fit with padding.
- Flat fills and simple strokes only. Use `<path>` curves, `<circle>`, and `<ellipse>` for organic forms; repeat lines or dots for texture.

## Final check

- Every arrowhead is covered by the single `arrowhead` marker in `<defs>`; every connector path has `fill="none"`.
- No text collides with a box edge; subtract at least `12px` horizontal padding.
- The bottom node ends at `H−20`, and the top content starts at `40`.
