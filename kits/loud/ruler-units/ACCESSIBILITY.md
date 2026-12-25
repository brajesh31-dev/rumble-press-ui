# Ruler Units — keyboard, focus and accessibility integration

## Intended control and status

Convert a local linear measure among mm, inches and typography points without confusing physical quantity change with display-unit change.

Native labeled numeric input and unit select support keyboard; three converted values visible numerically. Numeric edit commits on change so intermediate blank doesn't force default. Illustrative ruler bar caps at100 mm, reduced motion removes width transition; totals remain visible for large quantities.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
