# Binding Margin Planner — troubleshooting and boundaries

## When a result differs from expectations

If large input margins are reduced, keeping at least 4mm content is intentional. Right binding changes gutter side on each physical page, but not usable dimensions. Real imposition/binding constraints require separate production guidance.

## Reproduce the documented state

value has width,height,gutter,outer,top,bottom,binding; width80..320,height80..350mm, margins adaptive lower2 and remaining; minimum content4. result contentW/H and left/right physical margin mappings. margin-change sources width/height/gutter/outer/top/bottom/binding/reset; setters silent.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-binding-margin` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/binding-margin-planner/index.html)
