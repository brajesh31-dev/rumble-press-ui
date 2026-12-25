# Caption Anchor — troubleshooting and boundaries

## When a result differs from expectations

If overflow appears at extreme gap on a narrow side, the warning is meaningful; reduce gap or use another anchor. Very long caption may clip inside its geometric box: no font-specific text-fit claim. Literal text not markup.

## Reproduce the documented state

value={anchor,align,gap,text}, anchor four sides, align start/center/end, gap0..16, text<=65. result picture/caption rectangles and overflow. caption-change anchor/align/gap/text; setters silent. Local frame120×84.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-caption-anchor` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/caption-anchor/index.html)
