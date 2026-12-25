# Glyph Specimen — worked verification example

## Scenario

Inspect one of 32 locally authored Unicode specimens by actual character, English name, or U+ code.

## Fixture and expected result

Search ampersand => &, U+2192 => →, — => Em dash; selected © with arrow query retains current U+00A9 while matches contain arrow names. Blank query returns all32 unique code points; selected <script> becomes A.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/glyph-specimen/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native search and glyph buttons support arrows across five-column grid and pressed selection. Focus is preserved on reconstruction; code/name text remains interpretable if glyph rendering varies. Parts glyphs and proof expose layout.
4. Verify the local limitation: This is not a complete Unicode database or downloadable font. A zero-result filter must not erase current glyph. Invalid selected values normalize to A; platform fonts may render glyphs differently.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/glyph-specimen/index.html)
