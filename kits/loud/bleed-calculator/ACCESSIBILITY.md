# Bleed Calculator — keyboard, focus and accessibility integration

## Intended control and status

Use when discussing trim width, artwork extent and content-safe rectangle; maintain one millimetre-based source of truth so the host can show unit choices without double conversion.

Tab to the unit selector and each numeric dimension, using arrows or typed input. Verify dimensions remain identical after switching mm→in→pt→mm; text conveys artwork and safe extent, and reduced-motion should suppress diagram transitions.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/bleed-calculator/index.html)
