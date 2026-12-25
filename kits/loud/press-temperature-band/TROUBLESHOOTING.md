# Press Temperature Band — troubleshooting and boundaries

## When a result differs from expectations

Do not use as an actual sensor feed, equipment controller, setting recommendation, or safety instrument. Readings clamp; interval remains ordered even after imported extremes. Boundary equality is inside, not below/above.

## Reproduce the documented state

value reading/low/high are integer degrees0–100, low/high minimum separation5. result within,status LOW/HIGH/IN BAND,distance absolute to interval. band-change sources reading/low/high, bubbling and composed; programmatic assignment silent. Raising low beyond upper adjusts upper only as necessary.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-press-temperature` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/press-temperature-band/index.html)
