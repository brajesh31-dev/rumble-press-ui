# Fold Route

This original Rumble Press tool simulates two ordered folds of a four-panel printed sheet. Each fold moves the right column or bottom row onto its neighboring stack, reverses the moving stack and flips visible face orientation. The scene animates the changing sheet footprint and reveals exact panel stacks. Two fold orders yield different stack order, rather than being alternate colors of the same control.

## Install

```bash
npm install ./kits/loud/fold-route
```

```html
<script type="module" src="./component.js"></script>
<rumble-fold-route sequence="right"></rumble-fold-route>
```

## State and contract

- `sequence` attribute: comma-separated unique right/bottom axes.
- `sequence` property: copy of current array and setter to normalize it.
- `state`: independent resolved model with footprint width/height, layered panel grid, remaining folds and total panel count.
- `fold(axis)`, `undo()`, `reset()`: valid transitions without duplication.
- `fold-change`: bubbles/composes actual state and source.
- Shadow `proof` part exposes the miniature sheet surface.

A panel's face label follows each flip; the stack readout lists panels bottom to top. All four panels remain represented at every step. This models logical straight-axis folds of a four-panel sheet without paper thickness, binding creep or production tool constraints.

Native buttons and textual route/status make the visual model operable with keyboard input; invalid/repeated folds are disabled, and reduced-motion preference removes the fold transition. Model verification exhaustively checks both fold orders and panel identity invariant. Hosted browser verification exercises fold, undo, reset and disabled states.

Original local MIT source; no audio, external service or third-party media.
