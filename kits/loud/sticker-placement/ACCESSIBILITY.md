# Sticker Placement — keyboard, focus and accessibility integration

## Intended control and status

Arrange three original geometric stickers on a local collage page while selecting and moving each independently and checking visible rectangle intersections.

Native sticker buttons expose pressed selection, arrow movement and Shift larger steps; selector and labeled coordinate ranges provide nondrag route. Output reports selected position and overlap count without color. Reset restores authored positions/selection; reduced motion removes movement transitions.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
