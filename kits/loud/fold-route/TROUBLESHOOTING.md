# Fold Route — troubleshooting and boundaries

## When a result differs from expectations

Do not treat routes right→bottom and bottom→right as equivalent just because both reach a one-cell footprint. A repeated axis or unknown route is removed; if the host wants physical thickness or production fold specifications use a separate model.

## Reproduce the documented state

sequence is an array/right,bottom attribute with unique axes. state gives route,grid,width,height,total,remaining. fold(axis),undo(),reset() implement transitions. fold-change sources fold-right/fold-bottom/undo/reset. Four panel identities persist regardless of route, each moved stack reverses/flips face.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-fold-route` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/fold-route/index.html)
