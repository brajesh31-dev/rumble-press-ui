# Issue Number Selector — troubleshooting and boundaries

## When a result differs from expectations

Season navigation changes year only when rolling past winter/spring; issue number remains independent and short format is display only. At 2099 Winter no forward step and 2000 Spring no backward. This is illustrative metadata, not a published issue or actual editorial calendar; temporary blank input should remain editable until commit.

## Reproduce the documented state

value year2000–2099,season Spring/Summer/Autumn/Winter,issue1–99,format full/short. result identifier and two-digit pad; season steps cross year boundaries preserving issue number and stop at extreme year/season. issue-change sources year/season/issue/season-step/format, composed+bubbling; programmatic assignment silent. Numeric fields commit on change.

Use the smallest local demo and set only the fields documented above. Compare against the [worked scenario](WORKED-EXAMPLE.md) before adding host styling or event orchestration. For local source, `npm run check` from the component directory exercises the syntax and deterministic model checks. The public code-only package omits the test files. Check that the browser imports the correct module and defines the exact `rumble-issue-number` element before investigating visuals.

## Useful bug report

Record the initial properties, exact user action or assigned state, expected and observed textual output, viewport, browser, motion preference and whether a separate instance changed. Avoid sending personal data or credentials in a public issue. Include a minimal reproducible example using the [installation guide](INSTALLATION.md), and state whether the issue is in the local model or rendering/interaction.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
