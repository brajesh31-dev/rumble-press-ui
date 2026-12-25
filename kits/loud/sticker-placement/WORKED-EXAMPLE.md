# Sticker Placement — worked verification example

## Scenario

Arrange three original geometric stickers on a local collage page while selecting and moving each independently and checking visible rectangle intersections.

## Fixture and expected result

Select seal, move30,40 => seal x30 while star and tag unchanged. Move seal10,12=>star,seal collision; move34,12=>edge contact, no star,seal collision. Move selected star999,-7 => x76,y0, independent freshly normalized star x10. Browser verify keyboard or slider motion, collision count, reset and unchanged adjacent positions.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native sticker buttons expose pressed selection, arrow movement and Shift larger steps; selector and labeled coordinate ranges provide nondrag route. Output reports selected position and overlap count without color. Reset restores authored positions/selection; reduced motion removes movement transitions.
4. Verify the local limitation: Collision uses conservative rectangle bounds including circular seal, not precise visible-shape intersections. Coordinates clamp to retain whole sticker. Moving one must not move neighbors; imported or returned state copies must not mutate other instances. This is not compositing/export.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
