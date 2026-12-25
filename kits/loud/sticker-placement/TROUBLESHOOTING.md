# Sticker Placement — troubleshooting and boundaries

## When a result differs from expectations

Collision uses conservative rectangle bounds including circular seal, not precise visible-shape intersections. Coordinates clamp to retain whole sticker. Moving one must not move neighbors; imported or returned state copies must not mutate other instances. This is not compositing/export.

## Reproduce the documented state

value stickers fixed IDs star/seal/tag with independently copied x0–76,y0–72, selected ID. result current and collisions array of overlapping ID pairs. Each rectangular bound24×28%; positive intersections collide, edge contact allowed. sticker-change sources selected/x/y/keyboard/drag/reset composed+bubbling; programmatic assignment silent. Capture clears after release/cancel/lost/detach.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-sticker-placement` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
