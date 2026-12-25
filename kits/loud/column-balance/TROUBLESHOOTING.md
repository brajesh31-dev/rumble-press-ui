# Column Balance — troubleshooting and boundaries

## When a result differs from expectations

This is ordered allocation, not width resizing, physical pixels, real pagination, floats or shaping. Tie uses first legal minimizer. Imported split clamps to nonempty range; compare total preserved before and after balance.

## Reproduce the documented state

value heights array3–10 items, each integer1–12, split legal1..length-1. result left,right,difference,bestSplit,bestDifference. Balance chooses first minimum over all legal splits. balance-change sources split/balance, programmatic input silent; defensive copies.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-column-balance` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-balance/index.html)
