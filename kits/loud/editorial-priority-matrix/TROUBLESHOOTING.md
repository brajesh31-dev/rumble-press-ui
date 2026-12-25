# Editorial Priority Matrix — troubleshooting and boundaries

## When a result differs from expectations

This is a local planning heuristic. Values above ten or below zero clamp, spoofed titles are ignored, and edits must not mutate neighboring items.

## Reproduce the documented state

value has items and selected; fixed IDs/titles (including p1 Cover story and p2 Studio notes) cannot be renamed. Impact and effort are 0–10; high begins at five. result provides classified and current; priority-change reflects selection and edits; programmatic assignment is silent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-editorial-matrix` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/editorial-priority-matrix/index.html)
