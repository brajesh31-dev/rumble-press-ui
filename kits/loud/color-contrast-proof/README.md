# Color Contrast Proof

Compare an independently editable foreground and background on a live typographic proof. Native color controls set six-digit sRGB colors; a swap action reverses them without changing the mathematically symmetric contrast ratio. The large-text option changes the comparison threshold from 4.5 to 3, leaving the actual ratio unchanged. The proof status displays a numerical ratio and explicit pass or review text rather than depending on its colors.

The fg, bg and large attributes initialize state. The value property reads or replaces the local normalized state; result adds ratio, threshold and passes. The composed bubbling contrast-change event reports the result and source of an actual user change. Programmatic changes are silent. Relative luminance uses channel conversion with the 0.04045 breakpoint and weighted linear luminance; the ratio uses the 0.05 constant. Identical colors produce 1:1; black and white produce 21:1. The check assumes opaque flat sRGB backgrounds and does not establish conformance for gradients, transparency, all text sizing, or an entire website.

Native color pickers differ by browser and operating system. They are explicitly labeled and keyboard-addressable, and the swap and large-text buttons have native focus behavior. A live result preserves a readable external status even if a selected pair has low contrast. Independent instances require no shared state, and local listeners are cleaned up after detachment. Tests cover symmetry, exact endpoint ratios, threshold differences, and invalid colors. This is a design-time proof, not a certification tool.

## Install and use

From the source root, `npm install ./kits/loud/color-contrast-proof`. Import in a browser:

```html
<script type="module" src="./component.js"></script>
<rumble-color-contrast></rumble-color-contrast>
```

The local package includes source and typed API. Run `npm run check` in its folder. Registry publication contains original code only and is verified separately. No network service or audio is used.

Original Brajesh Kumar code, MIT.
