# Grid Snap Tool — keyboard, focus and accessibility integration

## Intended control and status

Place a 16-unit local graphic tile on a normalized 100×100 board while comparing free and snapped coordinates.

Tile is native button with coordinate label; arrows one unit or Shift five, selected interval when snap on. Pointer capture retains grab offset and clears at end/cancel/detach; numeric controls provide non-drag route. Board part and exact status text exposed.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grid-snap-tool/index.html)
