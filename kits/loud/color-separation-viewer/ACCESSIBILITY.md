# Color Separation Viewer — keyboard, focus and accessibility integration

## Intended control and status

Use for a local vector demonstration of how fixed region channel values contribute independently; display exact coverage while acknowledging color appearance is approximate.

Tab to native labeled plate checkboxes and region/mode buttons; toggle C with Space, check numeric coverage and selection state. Turn off all plates and read zero without relying on blank proof. Verify another instance unchanged.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-separation-viewer/index.html)
