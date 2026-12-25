# Pagination Marker — worked verification example

## Scenario

Navigate an independent local bounded page range using real neighboring page buttons, endpoints and inert ellipses without fetching any data.

## Fixture and expected result

count25,page12,siblings1 => [1,'gap-1-11',11,12,13,'gap-13-25',25]. count5,page3,siblings0 => [1,2,3,4,5]. count1,page4 hasNext false. Import count3,page100,siblings9 => count3,page3,siblings2. Browser select middle page then reduce count below current; confirm clamped aria-current and disabled Next.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Semantic named nav with native explicitly named page buttons; current aria-current=page, gaps noninteractive, focus restored on visible chosen page after redraw. Keyboard inputs/visible focus; numeric fields commit on change; neighbor range updates immediately. Verify inert gaps do not receive actionable focus.
4. Verify the local limitation: Selection is local and not a data-fetching service; consuming app may choose to respond to event. Count reduction clamps current page; one-page count disables both navigation directions. A missing single page is a button, not ellipsis. Do not treat string gap markers as numbers or page destinations.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
