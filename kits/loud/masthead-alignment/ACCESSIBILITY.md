# Masthead Alignment — keyboard, focus and accessibility integration

## Intended control and status

Position a fixed original masthead in a normalized editorial page using independent axes, named anchors, or direct movement without resizing or escaping the proof.

Focusable masthead supports arrows with larger Shift moves, labeled sliders and alignment buttons give non-drag route. Snap button aria-pressed; actual position and grid/free state reported textually. Reduced motion suppresses placement transition. Verify both named anchors and keyboard on the same instance.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
