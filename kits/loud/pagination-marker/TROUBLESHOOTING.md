# Pagination Marker — troubleshooting and boundaries

## When a result differs from expectations

Selection is local and not a data-fetching service; consuming app may choose to respond to event. Count reduction clamps current page; one-page count disables both navigation directions. A missing single page is a button, not ellipsis. Do not treat string gap markers as numbers or page destinations.

## Reproduce the documented state

value count1–250,page clamps1..count,siblings0–2. result markers array numbers and gap strings,hasPrevious/hasNext. Endpoints/current always appear, missing single page rendered as actual number, larger skipped ranges represented by inert gaps; previous/next disabled at endpoints. page-change sources marker/previous/next/count/page/siblings, composed+bubbling; programmatic assignment silent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-pagination-marker` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
