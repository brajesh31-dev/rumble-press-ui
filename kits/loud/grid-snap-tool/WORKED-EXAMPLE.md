# Grid Snap Tool — worked example

The component is a local tile-position editor. Its 16-unit tile fits within a normalized 100×100 board, so the permitted top-left coordinates are 0–84, not 0–100. Grid interval is integer 5–25. An application can read the component's actual coordinate result; it does not need to infer alignment from the displayed graphic.

## 1. Mount two independent controls

From an original source checkout:

~~~html
<script type="module" src="./component.js"></script>
<rumble-grid-snap id="primary" x="33" y="41" step="10"></rumble-grid-snap>
<rumble-grid-snap id="comparison" x="20" y="20" step="10"></rumble-grid-snap>
<output id="status" aria-live="polite"></output>
<script type="module">
  const primary = document.querySelector('#primary');
  primary.addEventListener('snap-change', event => {
    document.querySelector('#status').textContent =
      JSON.stringify(event.detail);
  });
</script>
~~~

Use the independently verified component package through the original-code-only release route described in [installation](INSTALLATION.md), or the local ES-module source shown above. One module registers the native tag; the two elements maintain separate state.

## 2. Compare real position and alignment

Begin with x=33 and y=41, step=10 and snap off. The model returns column 3, row 4 and aligned false. Toggle GRID SNAP; the coordinates remain 33 and 41, since mode changes do not retroactively place a tile. Change X to 34 using the numeric control, or drag the tile to a point such as 33,41. Either placement with snapping enabled produces x=30, y=40 and aligned true. The committed event reports the actual value and source (numeric, pointer, keyboard, step, snap or reset). A property assignment sets state silently; applications should read the resulting property rather than expecting a user event.

Move the tile with ArrowRight. When snap is enabled, keyboard movement uses the current grid interval. The resulting coordinate becomes 40,40 and alignment remains true. With snap disabled, an arrow moves one normalized unit and Shift+Arrow moves five. Test this on the primary control while ensuring comparison remains at 20,20.

## 3. Boundaries and reset

Set step to 25, enable snap and place at the outer edge. The deterministic model snaps the requested position first, then clamps it to 0–84. For a requested 100,-20, the result is 84,0, column 3, row 0 and aligned false. This exception is intentional: the tile must remain inside the board even when the grid interval does not divide the boundary. Reset restores the model defaults x=33, y=41, step=10 and snap false.

## 4. Verification

Run the supplied [model fixtures](model.test.mjs) from the component directory with Node's test runner. The existing fixture tests the 33,41 free and snapped case, edge clamping and invalid imported coordinates. In a real browser, verify focus, arrow movement, numeric edits, snap mode, reset and the independent second instance. Compare the emitted detail to the actual property and readout; do not use visual movement alone as evidence. For reduced motion and keyboard checks see [accessibility](ACCESSIBILITY.md), [API and state](API-STATE.md) and [troubleshooting](TROUBLESHOOTING.md).
