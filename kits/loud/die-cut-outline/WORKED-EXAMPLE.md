# Die-Cut Outline — worked verification example

## Scenario

Use for editing a normalized five-point polygon to demonstrate geometric shape validation; keep manufacturing and physical cutter constraints outside this illustration.

## Fixture and expected result

Use points [{10,10},{90,90},{10,90},{90,10},{50,5}] (x/y objects): crossings>0 and valid=false. Duplicate a vertex: invalid. On default shape move index3 by +300 X: point3={x:96,y:4}, point0 unchanged.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/die-cut-outline/index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Focus a vertex button; arrows move one, Shift+arrow five. Native select and numeric coordinates are a non-drag alternative. Read exact validity and intersection count, restore an invalid shape using Reset by keyboard; verify pointer capture cleanup.
4. Verify the local limitation: A crossing or coincident point marks invalid even if area is positive. It is still editable: move affected point or reset. Bounds are local proof units; this is not a cutter tolerance checker.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/die-cut-outline/index.html)
