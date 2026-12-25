# Story Deck Sorter — troubleshooting and boundaries

## When a result differs from expectations

All names/counts are authored fictional examples; no live journalistic feed. A hidden selected ID remains stored even when result.current is null; clear filter to recover it. Sorting differs from queue execution: source editorial order remains intact. Case-specific section labels are fixed enumeration.

## Reproduce the documented state

value sort editorial/title/words, section all/Design/Studio/Culture, descending boolean, selected stable story ID. result items,current null if filtered out,totalWords. deck-change sources sort/section/descending/selected composed/bubbling; programmatic assignment silent. Results copied, sorting reverses selected comparison while preserving stable tie order; filtering never mutates source.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-story-deck` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
