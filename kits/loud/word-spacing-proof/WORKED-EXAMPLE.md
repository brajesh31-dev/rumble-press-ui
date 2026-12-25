# Word Spacing Proof — worked verification example

## Scenario

Compare an unchanged phrase against independently adjusted CSS word-spacing and letter-spacing strips while keeping typography content identical.

## Fixture and expected result

Phrase '  INK  AND PAPER ' with word5 letter0 => spaces2 extraWord10. 'A B' word-2 letter3 => extraWord-2 extraLetter6 glyphs3. Empty phrase, inputs500/-80 normalize16/-2 with both contributions0. Compare CSS proof in browser qualitatively, not as exact width measurement.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/word-spacing-proof/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Labeled text and native ranges provide keyboard access and focus, with numeric separate estimates. Both long strips remain individually inspectable; text rendered literally via textContent. Verify changed phrase and range values without visual-only judgment.
4. Verify the local limitation: Estimates do not measure actual browser width or one-to-one glyph shaping. Do not conflate code points and shaped glyphs; negative contribution is deliberate. No font service or external media. Test original strip remains unchanged even when both spacing ranges adjust.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/word-spacing-proof/index.html)
