# Dot Gain Curve

An original Rumble Press visual tone-transfer explorer. Three editable, monotonic output knots determine a piecewise-linear curve from input tone to output tone. The red transfer line, dashed identity line, moving sample marker and side-by-side halftone swatches reveal real relative gain rather than an arbitrary slider visual.

## Install

```bash
npm install ./kits/loud/dot-gain-curve
```

```html
<script type="module" src="./component.js"></script>
<rumble-dot-gain p25="35" p50="65" p75="85" sample="50"></rumble-dot-gain>
```

## API

- `p25`, `p50`, `p75`, `sample`: initial percentages.
- `value`: copy or assign normalized knots/sample; endpoints remain fixed at 0 and 100.
- `result`: computed knots, interpolated output and signed gain.
- `curve-change`: composed/bubbling result with interaction source.
- `graph` shadow part exposes the plotted proof.

All graph values are numerical and clamped; individual knot edits cannot cross their neighbors. The Reset button restores the identity curve. Native labeled ranges provide keyboard interaction, and the numerical sample result is expressed in text as well as color and geometry. Reduced motion disables marker and swatch transitions.

This is an educational relative-tone model. Real dot gain depends on paper, screens, ink and measurement; do not use this tool as calibrated press data.

Unit tests cover monotonic knots, constrained edits, interpolation and signed gain; hosted browser verification exercises sample and reset behavior. MIT original source; no third-party visuals, sound or external services.
