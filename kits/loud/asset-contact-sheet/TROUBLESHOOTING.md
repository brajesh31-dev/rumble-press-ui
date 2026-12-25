# Asset Contact Sheet — troubleshooting and boundaries

## When a result differs from expectations

The local catalog is not file management or media discovery. A hidden selection is valid, sort changes only returned matching order, malformed categories/order normalize and invalid ID defaults a1.

## Reproduce the documented state

value query max30, kind all/poster/type/layout, order original/title, selected known ID (default a1). result matches and current. asset-change reports actual changed inputs; programmatic assignment silent. Filtering hidden selection does not reset current.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-asset-contact` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/asset-contact-sheet/index.html)
