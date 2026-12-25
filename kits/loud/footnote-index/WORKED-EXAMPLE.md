# Footnote Index — worked verification example

## Scenario

Use to synchronize local inline references with an editable note index whose displayed numbering changes while stable editor identity does not.

## Fixture and expected result

Select n2 and shift up: first entry id n2, number1; selected n2; second id n1. Insert 'New proof note': active4. Remove it: active3 and entry numbers[1,2,3]. Invalid ID __proto__ and blank text excluded.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/footnote-index/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Tab between inline marker buttons and list rows; use reorder arrows instead of dragging. Activate a note in either region and compare selection; move row2 upward then add/remove a note and inspect focus restoration to a surviving note.
4. Verify the local limitation: Visible note number is not the persistent ID. A blank or duplicate supplied note is excluded deliberately. HTML-like text is literal; don't assign markup through text. The component doesn't persist notes across sessions.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/footnote-index/index.html)
