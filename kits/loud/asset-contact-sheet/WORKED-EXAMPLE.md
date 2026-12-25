# Asset Contact Sheet — worked verification example

## Scenario

Filter and sort six authored geometric example previews while retaining selected stable asset identity.

## Fixture and expected result

Layout with title order => [a5,a3]; layout+panel query => [a3]; poster+panel => no matches. Select a2 then filter poster retains current a2 while absent from matches. Bad state normalizes empty/all/original/a1 and six asset titles unique.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/asset-contact-sheet/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native search/list selectors and labeled pressed preview buttons; matched count and current ID/title explicit text. Focus restored upon matches rebuilding; cards and selection parts expose CSS geometry. No external media fetched.
4. Verify the local limitation: The local catalog is not file management or media discovery. A hidden selection is valid, sort changes only returned matching order, malformed categories/order normalize and invalid ID defaults a1.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/asset-contact-sheet/index.html)
