# Press Sheet Nesting

A reusable visual print yield estimator. Enter actual rectangular sheet and artwork dimensions, margin and inter-artwork gap. The proof lays out a uniformly aligned grid, compares normal and quarter-turn placement, and shows the number of items, columns/rows and fraction of physical sheet area utilized.

## Install

```bash
npm install ./kits/loud/press-sheet-nesting
```

```html
<script type="module" src="./component.js"></script>
<rumble-sheet-nesting orientation="best"></rumble-sheet-nesting>
```

## API

- `value`: copy of six numeric millimetre model parameters (sheetW, sheetH, artW, artH, margin, gap). Assignment normalizes actual dimensions.
- `orientation`: best, normal or rotate. Best compares two uniform orientations and uses a deterministic normal-orientation tie-break.
- `layout`: read-only computed result with dimensions, rows, columns, count, rotation flag and utilization.
- `nesting-change`: bubbles/composes result and interaction source.
- Shadow part `proof` exposes the miniature layout.

The algorithm counts exact integral rows and columns, gap between artwork, symmetric sheet margins and artwork area. If no placement fits, it returns zero. Very large grids render only the first 120 items, explicitly labeled, while the numerical result remains exact. This is a uniform rectangular estimate, not optimal irregular nesting or a production imposition tool.

All dimensions use native labeled numeric inputs and orientation uses a select. Quantity and layout are readable as text. Reduced motion disables transitions. Local model tests cover gaps/margins, orientation decision, impossible fit; browser verification checks actual grid state and controls.

Original MIT source. No sound, external service or copied visuals.
