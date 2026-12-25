# Ruler Units — troubleshooting and boundaries

## When a result differs from expectations

No physical DPI or screen calibration. Standard conversion does not turn visual bar into physical measuring instrument; capped bar at large values is expected. Invalid numeric input defaults to equivalent25.4mm; negative clamps0; unsupported unit defaults mm. Unit switching should preserve amount within displayed precision.

## Reproduce the documented state

value has numeric value and unit mm/in/pt; result mm,in,pt rounded four decimals. Common physical max10000 mm expressed across all units; standard 1 in=25.4 mm=72 pt. switchUnit converts input preserving actual length, whereas numeric edit changes length. units-change sources value/unit composed+bubbling; programmatic assignment silent; input display rounds six decimals while internal precision retained where possible.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-ruler-units` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
