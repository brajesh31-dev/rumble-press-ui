# Safe Area Overlay — keyboard, focus and accessibility integration

## Intended control and status

Validate a fixed 28%-wide,22%-high illustrative content rectangle against a symmetric safe margin while optionally hiding the geometric guide.

Labeled native sliders and pressed Guides toggle keyboard-operable; proof aria-hidden as readable status reports inside/outside and named violations. Color is redundant warning only. Reduced motion removes placement transitions; verify guide off still reports violations.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
