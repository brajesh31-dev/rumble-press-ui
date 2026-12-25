# Grain Direction Guide — troubleshooting and boundaries

## When a result differs from expectations

An unsupported 45° normalizes to 0°, because this control intentionally models only long/short axes. If the relation toggles but material outcome is unknown, test a physical paper sample instead of extending the mathematical demonstration.

## Reproduce the documented state

grain and fold accept axes 0/90; value copies grain,fold,aligned,relation. rotate() changes grain only; turnFold() changes fold only. grain-change reports source rotate-paper/turn-fold. Relation is parallel only when axes equal.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-grain-guide` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grain-direction-guide/index.html)
