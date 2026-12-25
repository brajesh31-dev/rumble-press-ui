# Citation Marker — troubleshooting and boundaries

## When a result differs from expectations

Only three fixed reference IDs accepted; unknown values default to a. The notes are original local fictional proof labels, not external publications, verified bibliographic records or citation services. Do not mutate returned records to update references; they are defensive copies.

## Reproduce the documented state

value selected a/b/c and style letter/number (attribute marker-style). result adds index, marker and copied source record{id,label,detail}. citation-change bubbles/composed; detail.source is action discriminator selected/style/navigate, not source record, which remains accessible via element.result.source. Previous/next wraps. Programmatic assignment silent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-citation-marker` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
