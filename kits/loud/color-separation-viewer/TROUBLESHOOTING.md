# Color Separation Viewer — troubleshooting and boundaries

## When a result differs from expectations

If a hidden plate still appears in original sample description, result.inks for the hidden plate is zero; inspect actual result rather than region's fixed reference. Unknown channel letters are ignored, composite is not calibrated ICC conversion.

## Reproduce the documented state

value={visible,region,mode}; visible canonical subset C/M/Y/K, region A/B/C, mode composite/plates. result adds inks and total. separation-change sources region/channel/mode/reset; setters silent. All-hidden valid and each channel toggle separates only its contribution.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-color-separation` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-separation-viewer/index.html)
