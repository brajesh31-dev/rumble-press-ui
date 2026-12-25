# Glyph Specimen — troubleshooting and boundaries

## When a result differs from expectations

This is not a complete Unicode database or downloadable font. A zero-result filter must not erase current glyph. Invalid selected values normalize to A; platform fonts may render glyphs differently.

## Reproduce the documented state

value query max40 and selected listed glyph, default A. result contains matches/current with glyph,name,code. glyph-change sources query/clear/select/keyboard; programmatic replacement silent. Search can hide current without removing selection.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-glyph-specimen` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/glyph-specimen/index.html)
