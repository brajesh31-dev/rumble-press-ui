# Epigraph Layout — troubleshooting and boundaries

## When a result differs from expectations

Credit is fixed generic original-studio label, not attribution for user-supplied quotations or external citation verification. It may be hidden without mutating quote. Real CSS wraps text according to host and font; not a general typesetter or citation database. User markup is literal.

## Reproduce the documented state

value align left/center/right, width48–100 percent, attribution boolean, quote up to160 chars. result adds inset/endInset (width plus both insets equals100). epigraph-change sources align/width/attribution/quote, composed/bubbling; programmatic writes silent. Actual figure, blockquote and figcaption, text rendered with textContent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-epigraph-layout` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
