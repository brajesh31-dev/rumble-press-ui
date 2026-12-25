# Plate Rotation Lock

An original physical-plate illustration rotates within fixed quadrant guides. The raw angle wraps into 0–359 degrees. Lock Quadrant displays the nearest multiple of 90 degrees while preserving the raw setting. Unlock reveals the raw angle again. Directional step buttons apply 90-degree steps relative to the displayed quadrant while locked, and 15-degree steps otherwise.

The angle attribute initializes raw rotation; locked accepts boolean true or string true, default false. The value property returns or replaces {angle, locked}. The readonly result adds actual display angle and orientation (UP, RIGHT, DOWN, LEFT or FREE). rotation-change bubbles and is composed for actual changed user inputs; detail includes result and source. Programmatic state changes are silent.

A native range provides keyboard movement; lock is a native pressed button; clockwise/counterclockwise controls have explicit accessible labels. Outputs identify both display and raw angle. The proof is a named shadow part. Reduced-motion preference disables the rotating transition; listener cleanup happens on disconnect. Model tests cover snapping while retaining raw angle, display-relative stepping, wraparound and orientation. Browser verifies independent raw angle, lock behavior and quadrant stepping.

This is a visual angle-selection model, not a physical machine control or press configuration tool.

## Install and use

From the source root, `npm install ./kits/loud/plate-rotation-lock`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-plate-rotation></rumble-plate-rotation>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
