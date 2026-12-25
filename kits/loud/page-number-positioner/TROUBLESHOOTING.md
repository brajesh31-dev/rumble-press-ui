# Page Number Positioner — troubleshooting and boundaries

## When a result differs from expectations

This models conventional left-to-right binding only, not alternative bindings or full pagination; explicit alignment ignores parity. Interim numeric typing should not reset mid-entry. Invalid input normalizes and boundary values clamp; inside/outside swap parity by design.

## Reproduce the documented state

value page1–999, edge top/bottom, align left/center/right/outside/inside, inset2–16 percent. result odd,side,x,y; odd outside right, even outside left, inside reversed; explicit side independent of parity. folio-change sources page/edge/align/inset composed/bubbling, silent programmatic assignment. Number field commits on change, not every incomplete keystroke.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-page-number` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
