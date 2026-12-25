# Image Focal Position — troubleshooting and boundaries

## When a result differs from expectations

An aperture may have no overflow on one axis, so visual movement in that axis can be absent despite changed object-position; this is normal cover behavior. Reference frame dimensions represent aspect, not measured host pixels. Not a crop rectangle, destructive editor or export tool; chosen frame must not reset focal state.

## Reproduce the documented state

value x/y0–100 percentages, frame square/wide/tall. result frameWidth/frameHeight (illustrative aspect reference) plus exact CSS position string. focal-change sources x/y/frame/center, composed/bubbling genuine user changes; programmatic input silent. Center resets both percentages while preserving frame. Embedded original SVG, no fetching.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-image-focal` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
