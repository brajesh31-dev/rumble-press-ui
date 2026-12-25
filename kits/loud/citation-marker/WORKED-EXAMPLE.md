# Citation Marker — worked verification example

## Scenario

Synchronize an authored article's three inline reference markers with its local notes, preserving reference identity while changing display formatting or navigating.

## Fixture and expected result

Select b with letter style=>B; number=>2 with unchanged source record. Navigate +1 from c=>a. Import invalid ID evil and style ???, selected becomes a; mutate returned source.detail to changed, next result remains untouched. In browser select inline marker, switch number style and navigate, verify notes and detail synchronize.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Keyboard-native inline buttons expose aria-pressed and notes buttons aria-current; previous/next have explicit names, detail is polite live output. Test both inline and notes selection and confirm they identify the same reference when format changes.
4. Verify the local limitation: Only three fixed reference IDs accepted; unknown values default to a. The notes are original local fictional proof labels, not external publications, verified bibliographic records or citation services. Do not mutate returned records to update references; they are defensive copies.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
