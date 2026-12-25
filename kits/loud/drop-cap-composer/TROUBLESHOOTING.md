# Drop Cap Composer — troubleshooting and boundaries

## When a result differs from expectations

Height is fixed CSS line-height multiple, not actual cap-height metric or editing/PDF export. Invalid letters/styles normalize; use ink-style attribute to avoid overwriting built-in styling. Paragraph flows around floated block and visual metrics vary by font.

## Reproduce the documented state

value single uppercase Latin letter,lines2–4,gap0–14,style ink/reverse/outline. Attribute ink-style maps to value.style (not HTMLElement.style). result lineHeight16,height,gutter,boxWidth. dropcap-change sources letter/lines/gap/style; programmatic assignment silent; detached listeners cleaned.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-drop-cap` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drop-cap-composer/index.html)
