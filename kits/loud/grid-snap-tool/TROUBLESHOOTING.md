# Grid Snap Tool — troubleshooting and boundaries

## When a result differs from expectations

A coordinate84 may not be divisible by the interval because the entire tile must remain visible. This is normalized placement, no CAD/document export. Verify mode change does not silently reposition the tile.

## Reproduce the documented state

value x/y0–84, step5–25 default10, snap boolean. result adds nearest grid column/row and aligned. snap-change reports actual changes. Mode/interval toggles do not move tile until next placement; boundary clamp may intentionally create an unsnapped endpoint.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-grid-snap` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grid-snap-tool/index.html)
