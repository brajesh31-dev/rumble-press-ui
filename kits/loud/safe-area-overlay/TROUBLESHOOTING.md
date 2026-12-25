# Safe Area Overlay — troubleshooting and boundaries

## When a result differs from expectations

The rectangle remains inside full page bounds even outside safe area. Signed clearance zero is intentionally valid; symmetric margin constrains inner area, not physical bleed, trim or print instructions. Guide visibility is presentation only. No production file export or printing service.

## Reproduce the documented state

value margin5–30%, x0–72,y0–78,guides boolean. result width,height, edges left/right/top/bottom signed clearances, violations corresponding edge names and inside boolean. Safe contact at zero allowed; negative clearance flags violation. safe-area-change sources margin/x/y/guides composed/bubbling actual changes; programmatic assignment silent. Independent copies/results; guide toggle never changes geometry.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-safe-area` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
