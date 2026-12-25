# Dot Gain Curve — troubleshooting and boundaries

## When a result differs from expectations

If p50 refuses to exceed p75, the clamp preserves monotonic order; edit p75 first if a higher middle knot is intended. A cubic fitted curve is not implemented: interpolation is piecewise linear, and screen measurements must remain separate.

## Reproduce the documented state

value has p25,p50,p75,sample percentages; endpoints fixed at 0 and100, output knots monotonic. result gives fixed endpoint points, interpolated output and signed gain. curve-change sources p25/p50/p75/sample/reset. Reset returns identity transfer.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-dot-gain` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/dot-gain-curve/index.html)
