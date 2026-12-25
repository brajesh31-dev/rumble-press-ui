# Image Focal Position — worked verification example

## Scenario

Move an original locally authored geometric ink landscape within an actual object-fit: cover frame, adjusting aperture and image position independently without destructive editing.

## Fixture and expected result

x25,y75 => CSS string '25% 75%'. Change from wide to tall at x20, x remains20; tall frameHeight130 and wide frameWidth160. Import x999,y-3,frame bad => x100,y0,wide. Browser adjust position, switch aperture and Center, verify selected frame retained and x/y reset50.

This example derives from the reviewed model/README and states expected results. It is not a separately executed browser-test claim.

## Run the fixture in context

1. Start from a fresh instance in the [standalone preview](index.html), or mount the exact element from [installation](INSTALLATION.md).
2. Use the documented field/property controls in [API and state](API-STATE.md). Verify the exact output above before progressing to the next action.
3. Repeat the meaningful keyboard interaction: Native labeled ranges/frame controls and Center reset support keyboard; image descriptive alt text, output exact position and frame. Reduced motion removes object-position/size transitions. Test actual CSS position text while changing both axes and frame.
4. Verify the local limitation: An aperture may have no overflow on one axis, so visual movement in that axis can be absent despite changed object-position; this is normal cover behavior. Reference frame dimensions represent aspect, not measured host pixels. Not a crop rectangle, destructive editor or export tool; chosen frame must not reset focal state.
5. Mount a second unchanged instance and verify the first instance's input does not mutate its result. For source-side tests run `npm run check` in this component folder.

These expected results are evidence-grounded local fixtures; any browser-dependent measurements, input devices, or CSS settings need separate testing on the consuming page.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
