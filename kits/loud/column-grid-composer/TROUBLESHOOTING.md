# Column Grid Composer — troubleshooting and boundaries

## When a result differs from expectations

If removing tracks clamps selected index, this is correct, and existing retained weights are not overwritten. Gap maximum ensures positive content even at minimum width. Treat widths as abstract units, not device pixels.

## Reproduce the documented state

value={count,weights,gap,selected,width}; count2..6,weights1..5,gap0..20,width120..600,selected bounds. result usable=width-(count-1)×gap,widths proportional. grid-change sources select/count/gap/width/weight/reset; programmatic updates silent. Surviving tracks keep their weights.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-column-grid` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-grid-composer/index.html)
