# Hanging Indent

An original editorial paragraph proof exposes continuation margin, hanging first-line offset and side independently. The sample applies real logical CSS padding and negative text-indent. The black guide identifies the first-line edge, the red guide identifies the subsequent line edge. A signed first offset below zero produces an explicit outside-edge warning. Margin is bounded 0–56 CSS pixels, hanging offset 0–32. The right-edge mode reverses the sample direction to demonstrate logical layout; it is not a claim of complete bidirectional text support.

The margin, hang and align attributes initialize state. value reads/replaces normalized state; result adds first, continuation, outside and edge. A composed, bubbling indent-change reports actual changed user input; programmatic writes remain silent. This is separate from optical margin punctuation because it affects the entire first line, rather than only hanging selected glyphs.

Labeled sliders and edge select have native keyboard behavior. Explicit signed offsets and warnings make the state understandable independently of guide colors. The bounded proof remains scrollable for narrow layouts. Tests cover exact signed offsets, both edge selections and bounds. The hosted browser verifies a negative first-line offset and changed direction. This is a CSS typography proof; text wrapping and visual glyph metrics vary by browser and font.

## Install locally

From the source root, `npm install ./kits/loud/hanging-indent`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-hanging-indent></rumble-hanging-indent>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
