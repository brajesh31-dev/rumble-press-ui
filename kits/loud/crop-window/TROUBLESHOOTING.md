# Crop Window — troubleshooting and boundaries

## When a result differs from expectations

If numeric position 99 shifts left unexpectedly, the rectangle is being kept on the source sheet. If resizing one corner changes width as well as x, this is correct opposite-corner geometry. The proof does not crop an uploaded file.

## Reproduce the documented state

value copies {x,y,width,height}; x/y/width/height reflect normalized source coordinates. Source=100×72, minimum width/height=12. reset() returns the initial proof. crop-change carries bounds, normalized area fraction and source. Moving preserves extents while resize moves the chosen edge with the opposite edge fixed.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-crop-window` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/crop-window/index.html)
