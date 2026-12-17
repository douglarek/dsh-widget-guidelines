# Interactive module

If the user needs a UI that actually responds to clicks or typing, keeps state, filters, tabs, drag/drop or animation, **use an HTML widget** instead (load the `html` module). The rest of this module is for **static SVG storyboards**: use it when the user asks how something works interactively or how a UI changes over time, and a static staged drawing is enough.

## Static SVG storyboard options

- **Stepper / tour**: draw all stages stacked vertically inside one SVG, each with a number bubble and a heading. Connect them with a vertical line. Show the current stage in the accent colour and the rest neutral.
- **Before → after**: two or three panels with arrows between them. Title each panel with its state (“Before”, “After”, or a step name).
- **State machine**: states as nodes and transitions as labelled arrows. Use at most five states.
- **Slider / control explainer**: draw the control at one or two example positions. Put the resulting value above the track and a short caption below it.
- **Interaction storyboard**: 2–3 small panels, each showing what the interface looks like at one moment. Keep the same layout in every panel so the difference is obvious.

## Rules

- In a static SVG widget, never add `onclick`, `onchange`, `<script>`, `<style>`, `<form>`, or an `<input>` to fake interactivity. If real controls are needed, switch to the `html` module and write an HTML widget.
- Make the sequence obvious with numbers, arrows, or left-to-right panels. Do not rely on colour alone to say which stage is active; change the label, size, or add a marker too.
- Position indicator: small circles (`● ○ ○`) may be drawn with circles and fills, not emoji.
- Keep each stage's text to 5 words or fewer. A short caption under each stage is fine.
- If the user explicitly needs controls that actually respond to clicks or typing, do not fake it with static SVG — load `html` and build the working HTML widget.

## A state strip

```svg
<g class="c-purple">
  <rect x="40" y="70" width="164" height="66" rx="12" fill="var(--node-bg)" stroke="var(--node-border)" stroke-width="0.5"/>
  <text x="122" y="93" text-anchor="middle" dominant-baseline="central" class="th">Queued</text>
  <text x="122" y="113" text-anchor="middle" dominant-baseline="central" class="ts">waiting for a slot</text>
</g>
<line class="arr" x1="210" y1="103" x2="246" y2="103"/>
```

Repeat the node for each state with enough space, align the rows, and set a different identity only for a state with a different meaning.
