# Epigraph Layout — keyboard, focus and accessibility integration

## Intended control and status

Preview a real semantic epigraph whose block margins, text alignment and optional generic credit line can change independently while preserving quotation content.

Labeled native text/alignment/width inputs work with keyboard; separate credit toggle aria-pressed and explicit status reports alignment, width and credit visibility. Narrow text wraps; reduced motion disables measurement transitions. Inspect semantic figure/blockquote and credit toggle independently.

## Manual interaction review

Use the rendered standalone page, not just its static source. Perform the relevant actions above with a physical keyboard or equivalent browser input. Then:

- Verify visible focus before and after the action, and that Tab leads to the next logical element instead of trapping focus.
- Compare the textual result against the actual [worked fixture](WORKED-EXAMPLE.md); make sure the result remains understandable without color or animated motion.
- Mount two instances and confirm changes stay within the selected component.
- Inspect at narrow and wide viewport widths, and with reduced motion enabled; verify controls remain reachable and that layout does not introduce unwanted page overflow.

These are host-side review steps, not a claim of automatic accessibility conformance. The component's documented behavior is also constrained by its [state contract](API-STATE.md).

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
