# Leading Caliper — troubleshooting and boundaries

## When a result differs from expectations

Negative pixel gap flags potential overlap, not guaranteed collisions for every font. Font glyph metrics, physical point sizes and actual baseline/x-height are outside this CSS aid; height uses full line-height, not measured glyph extents.

## Reproduce the documented state

value size8–28 CSS px, leading8–48 px, lines2–5. result ratio=leading/size,gap=leading-size,height=leading×lines,overlap potentially true when gap negative. leading-change sources size/leading/lines; programmatic input silent. Proof uses real line-height, font-size and block height.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-leading-caliper` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/leading-caliper/index.html)
