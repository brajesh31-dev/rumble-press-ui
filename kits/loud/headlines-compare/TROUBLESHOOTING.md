# Headlines Compare — troubleshooting and boundaries

## When a result differs from expectations

Canvas browser measurements can differ with font fallback, shaping and available line space; this is not auto-fit or complete typography analysis. Text uses textContent; invalid measurements sanitize to zero. No external fonts/text services. Do not compare deterministic test values to exact browser metrics.

## Reproduce the documented state

value a/b each max48 characters, shared size12–36 CSS px, selected a/b. result widthA,widthB,difference, longer a/b/tie; measurements rounded one decimal based on canvas Arial font/weight same as rendered proof. headline-compare-change sources a/b/size/selected composed/bubbling; programmatic assignment silent. Selection independent of longer.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-headlines-compare` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
