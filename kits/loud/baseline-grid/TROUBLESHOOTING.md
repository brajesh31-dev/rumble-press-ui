# Baseline Grid — troubleshooting and boundaries

## When a result differs from expectations

If nearby snapped lines coincide, the demonstration permits this and is not a collision engine. A grid step change may clamp offset. Do not overwrite raw geometry with snapped actual geometry in application state.

## Reproduce the documented state

value={step,leading,offset,snap}, step6..20,leading8..30,offset0..step-1, snap boolean. result positions raw,actual rendered,errors signed nearest-grid distances. baseline-change step/leading/offset/snap; setters silent. Raw baselines offset+10+index×leading.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-baseline-grid` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/baseline-grid/index.html)
