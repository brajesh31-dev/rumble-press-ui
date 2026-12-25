# Masthead Alignment — troubleshooting and boundaries

## When a result differs from expectations

Raw positions can differ from displayed actual snapped coordinates; exact midpoint26 is intentional not snap defect. Bounds account for full block geometry; x64 and y52 are correct maximum origin values. No physical-page conversion or real production rendering claimed. Detached pointer capture must not remain active.

## Reproduce the documented state

value x0–64,y0–52 and snap boolean; result actualX/actualY,width36,height48. Optional four-unit snapping maps raw to actual coordinate, preserves exact named middle y26. Anchors left/center/right change only x, top/middle/bottom only y. masthead-change sources x/y/anchor/snap/keyboard/drag, composed/bubbling; programmatic edits silent. Pointer capture ends at release/cancel/lost/detach.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-masthead-alignment` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
