# Annotation Pinboard — troubleshooting and boundaries

## When a result differs from expectations

Coordinates outside bounds clamp; duplicate or unsafe IDs and blank note text are rejected. Notes are safe local text, not collaborative markup or a remote document store.

## Reproduce the documented state

value pins contains up to eight stable IDs, text max70, coordinates5..95 and selected ID or null. result.current is selected record or null. annotation-change covers select/keyboard/pointer/numeric/remove/insert. Programmatic replacement is silent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-annotation-pinboard` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/annotation-pinboard/index.html)
