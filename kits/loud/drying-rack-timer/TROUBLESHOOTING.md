# Drying Rack Timer — troubleshooting and boundaries

## When a result differs from expectations

A running slot cannot change duration until paused; no off-DOM time accrues after disconnection. This is a local demonstration, not actual drying control or equipment certification.

## Reproduce the documented state

value contains slots and selected; fixed slot names, durations 5–120 seconds, remaining and running/paused/done state. rack-change covers select/start/pause/reset/duration/complete; routine ticks are not individual change events. Disconnection pauses active slots and clears the interval.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-drying-rack` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drying-rack-timer/index.html)
