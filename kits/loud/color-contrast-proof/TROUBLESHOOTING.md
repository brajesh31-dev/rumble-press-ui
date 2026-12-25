# Color Contrast Proof — troubleshooting and boundaries

## When a result differs from expectations

This proof assumes opaque flat sRGB and does not prove full-site accessibility, transparency, gradients or actual large-text eligibility. Invalid colors sanitize to defaults; swapping leaves mathematically symmetric ratio unchanged.

## Reproduce the documented state

value fg,bg six-digit colors and large boolean; result ratio,threshold,passes. Relative luminance channel breakpoint .04045 and ratio .05 constant; thresholds 4.5 normal and3 large. contrast-change composed/bubbling actual changes; programmatic replacement silent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-color-contrast` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-contrast-proof/index.html)
