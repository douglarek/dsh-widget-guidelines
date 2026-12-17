# Mockup module

Use this module for static UI mockups: screens, panels, cards, forms, dashboards, comparison layouts, and “what would this look like” questions. A mockup is drawn as SVG with no real inputs or scripts; for a working interface with real controls or state, load the `html` module and write an HTML widget instead.

## Look and feel

- Flat, quiet surfaces. `0.5px` borders (`--border`), `10–12px` corner radii, generous padding.
- Page/widget background is transparent: leave the host's `--background` visible. Draw one bounded panel only when the mockup is a contained object (a phone screen, modal, or card).
- Panels: `fill="var(--card)"`, `stroke="var(--border)"`, text in `--card-foreground`; inner blocks in `--muted`; secondary controls in `--secondary`.
- Never fake a browser window or an operating-system title bar unless the chrome itself is the subject. Do not draw macOS traffic lights for decoration.
- Do not put explanatory paragraphs in a fake paragraph block. Write real copy only where a real interface would show it.

## Building blocks

- **Button**: rounded rect (`rx="8"`, height `32–36px`) with a centred 13px label. Primary: `fill="var(--status-info)"`, text `fill="var(--background)"`; secondary: `fill="var(--secondary)"`, `stroke="var(--border)"`, text `var(--secondary-foreground)`.
- **Input**: rect with `rx="8"`, height `36px`, `fill="var(--card)"`, `stroke="var(--border)"`; placeholder text uses `--muted-foreground`.
- **Metric card**: a `--muted` rounded rect with a 12px label and a `24px`/500 number. Use two to four cards in a row with `12px` gaps.
- **Avatar / initials**: a circle with `fill="var(--status-info-surface)"` and a 13px/500 label in `var(--status-info)`.
- **Divider**: an SVG `<line>` with `stroke="var(--border)"` and `stroke-width="0.5"`.
- **Status chip**: a small rounded rect filled with the appropriate `--status-*-surface` and text in `--status-*`.

## Layout

- Draw the usable area at `x=40..640`. If you need an outer panel, place it at `x=40`, width `600`.
- Build rows from a consistent vertical rhythm: `8`, `12`, `16`, `24px`. Align all left edges to the same x; align baselines within a row.
- Prefer one column with 2–4 rows. For comparisons use two columns of about `288px` with a `24px` gutter; use three columns only for short labels or numbers.
- Every label must fit inside its shape. Estimate text width from the table in the core guide before writing coordinates; shorten copy rather than overflow.
- One primary action is enough per screen. Use the accent colour only for that action and for focused state.

## Useful patterns

1. **Comparison** — two cards side by side, each with a short heading, 2–3 bullets, and an optional feature badge. Put a badge in `--status-info-surface` with `--status-info` text.
2. **Data record** — one raised card with a 44px avatar, a name in 15px/500, a secondary role line, and a divider; then two or three metadata rows.
3. **Dashboard glance** — a 12–14px heading, 2–4 metric cards in a row, then one simple chart-like bar or sparkline.
4. **Form** — stacked labels and inputs, one primary button aligned right. Draw the cursor/focus as a 1.5px `--status-info` stroke on the active field. Mark required fields with a short text note, not a colour alone.

## Limits

- A static SVG mockup is an illustration, not a working interface. Do not add event handlers, `<input>/<form>`, `<foreignObject>`, or scripts. If the user needs genuinely interactive controls, use an HTML widget (`html` module) instead.
- Keep copy realistic but short: title `14–15px`/500, body `13px`/400, captions `11–12px`, numbers rounded.
- Do not use more than two identities in one mockup. Reuse `--status-info` for the single primary action and `--status-success`/`--status-warning`/`--status-danger` only for their real meaning.
