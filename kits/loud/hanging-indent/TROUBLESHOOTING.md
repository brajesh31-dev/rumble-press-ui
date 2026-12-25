# Hanging Indent — troubleshooting and boundaries

## When a result differs from expectations

Right-edge sample is not full bidirectional text support. First offset may be legitimately negative; outside warning describes logical geometry rather than automatically correcting input. Wrapping/glyph metrics vary across fonts and viewport.

## Reproduce the documented state

value margin0–56 CSS px,hang0–32,align left/right. result first=margin-hang,continuation=margin,outside first<0,edge start/end. indent-change sources margin/hang/align; programmatic changes silent. Right mode reverses sample direction; affects entire first line unlike punctuation-only optical margin.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-hanging-indent` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/hanging-indent/index.html)
