# Bleed Calculator — troubleshooting and boundaries

## When a result differs from expectations

If 25.4 mm displays as one inch, this is exact conversion, not a changed source value. Never apply the UI unit conversion twice when assigning value. An impossible safe margin is reduced to preserve the positive content boundary. Not a production printer specification.

## Reproduce the documented state

trim-width,trim-height,bleed,safe are internally millimetres. value has trimWidth,trimHeight,bleed,safe; units mm/in/pt changes display; readonly dimensions adds artWidth/artHeight and safeWidth/safeHeight. bleed-change adds units/source. Safe region is constrained inside trim.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-bleed-calculator` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/bleed-calculator/index.html)
