# Chart module

Draw static charts directly as SVG, with simple geometry and real data — there is no Chart.js or D3 in a static SVG widget. If the user needs a live, interactive chart, use an HTML widget (load the `html` module) and a charting library. Never invent data: if the user has not supplied numbers, use clearly illustrative values or say that they are illustrative.

## Choose the chart

| Question | Chart |
|---|---|
| Change over time | Line chart (with dots for a few points) |
| Compare categories | Horizontal or vertical bars |
| Part of a whole | Donut, only with 2–5 parts |
| Relationship of two measures | Scatter |
| Pattern across a grid | Heatmap or small multiples |

One message per chart. Do not add a second y-axis.

## Layout

- Safe area `x=40..640`. Reserve about `44px` on the left for y labels and `32px` at the bottom for x labels.
- `x` baseline `y=H-44`; plot top `y=48`; plot right `x=636`.
- Axis lines: `stroke="var(--border)"` `stroke-width="0.5"`. Grid lines: same colour, optionally `stroke-dasharray="3 4"`.
- Tick labels: `font-size="11"` and `fill="var(--muted-foreground)"`. Y labels `text-anchor="end"` at `x=axis_left-8`; x labels `text-anchor="middle"`.
- Use 4–5 gridlines and “nice” round tick values. Bars always start at zero. For lines, a non-zero baseline is allowed only if you label the axis clearly.
- Chart heading: `class="th"` at `x=40 y=24`. If the surrounding message already states the title, omit it.
- Keep the plot readable at phone width: at most 6–8 categories. For more, aggregate or show a sparkline.

## Bars

```svg
<line x1="56" y1="232" x2="636" y2="232" stroke="var(--border)" stroke-width="0.5"/>
<rect x="72" y="124" width="44" height="108" rx="3" fill="var(--viz-series-1)"/>
<rect x="140" y="166" width="44" height="66" rx="3" fill="var(--viz-series-1)"/>
<text x="94" y="114" text-anchor="middle" font-size="12" fill="var(--foreground)">42</text>
<text x="94" y="250" text-anchor="middle" font-size="11" fill="var(--muted-foreground)">Q1</text>
```

- Bar width = `(plot_width / category_count) × 0.55`; keep at least `18px` between bars. All bars use the same width.
- A single series uses one identity. Colour bars by a second variable only when that variable carries meaning; then state it in a legend or directly.
- Put values directly above bars (12px, `--foreground`); skip them when the bars are dense.
- Round bar corners no more than `4px` (`rx="3"`). Avoid gradient fills.

## Line chart

- Use `<polyline fill="none" stroke="var(--viz-series-1)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="…"/>`.
- Mark data points with `<circle r="3">` in the same series colour, with a 1.5px `--background` ring when two series cross.
- At most three line series. Differentiate with solid/dashed strokes and direct end labels, not colour alone.
- Dashes: `stroke-dasharray="5 4"` for the second series. Do not use a colour for a third series without a label.

## Donut

- One ring, `r=64`, stroke-width `22`, centred in the plot. Circumference `C = 2πr`; draw each part as a `<circle>` with `fill="none"`, `cx`, `cy`, `r`, `stroke="var(--viz-series-N)"`, `stroke-width="22"`, and `stroke-dasharray="(part × C) (C − part × C)"` with a matching negative `stroke-dashoffset`.
- Start the first arc at 12 o’clock by rotating the group `-90` degrees around the centre.
- Put the total in the centre: 24px/500 number and a 12px muted caption.
- Maximum five parts. Use a legend row below with 10px squares in the matching series colour and 12px labels.

## Direct labels and legends

- Prefer labels at the end of a line or above a bar. When you need a legend, draw a row of `10×10` square swatches (`fill="var(--viz-series-N)"`) with 12px `--muted-foreground` labels.
- Never rely on colour alone: label series or use different markers/dashes.
- Use `--viz-series-1` through `--viz-series-9` only; do not invent a tenth. More than nine categories need grouping or a different chart.
- Numbers: round to a sensible precision; show units (`%`, `ms`, `GB`) in the axis title or labels. Write negative values like `−$5M`, not `$-5M`.

## Check before returning

- The axis, labels, and unit are present. No labels overlap bars or each other.
- Every data mark uses a token. Background and grid stay subordinate; the data has the strongest contrast.
- Plot height is deliberate and the chart ends at `H−20`.
