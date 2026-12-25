# Word Spacing Proof — troubleshooting and boundaries

## When a result differs from expectations

Estimates do not measure actual browser width or one-to-one glyph shaping. Do not conflate code points and shaped glyphs; negative contribution is deliberate. No font service or external media. Test original strip remains unchanged even when both spacing ranges adjust.

## Reproduce the documented state

value phrase whitespace normalized up to72 characters, word -2..16 CSS px, letter -2..8 CSS px. result spaces,glyphs (Unicode code-point count),extraWord,extraLetter are signed estimates. spacing-change sources phrase/word/letter; programmatic assignment silent. Empty phrase gives zero estimates.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-word-spacing` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/word-spacing-proof/index.html)
