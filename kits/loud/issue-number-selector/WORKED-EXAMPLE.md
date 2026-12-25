# Issue Number Selector — worked verification example

## Scenario

Compose a fictional local editorial edition identity from bounded year, ordered season and independent issue number, with full or abbreviated presentation.

## Fixture and expected result

year2025 Spring issue3 full => 2025 / SPRING / NO. 03; short => 25-SP-03. Shift 2026 Winter issue3 +1 => 2027 Spring issue3 full. Shift 2026 Spring -1 => year2025; 2099 Winter +1 retains Winter. Import year1000 issue200 season ??? =>2000,99,Winter,full. Browser advance winter then toggle short, confirm unchanged issue identity.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Labeled native numeric and season controls keyboard-accessible; named season navigation buttons disable at endpoints, format toggle aria-pressed. Stamp and explicit output show same identifier; verify enabled and disabled endpoint navigation without relying on visuals.
4. Verify the local limitation: Season navigation changes year only when rolling past winter/spring; issue number remains independent and short format is display only. At 2099 Winter no forward step and 2000 Spring no backward. This is illustrative metadata, not a published issue or actual editorial calendar; temporary blank input should remain editable until commit.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
