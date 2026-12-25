# Color Separation Viewer

Three authored proof sample regions use fixed illustrative CMYK values. Toggle any plate independently; the selected proof region shows its exact active-channel coverage. Composite builds layered local vector ellipses from the visible plates, while Plate Bands makes their contributions spatially explicit. The selected region follows the outlined proof sample.

The region attribute accepts A, B or C (default A); mode accepts composite or plates (default composite). The value property reads/replaces {visible, region, mode}; visible is a defensive array of plate letters C, M, Y and K in canonical order. The result additionally returns inks, a channel-number map excluding hidden channels, and exact total coverage. All-hidden is valid. separation-change bubbles and is composed for changed user inputs; detail adds source (region, channel, mode or reset). Programmatic assignments update without synthetic user events.

Native checkboxes and buttons expose clear labels and selected/checked state; coverage is textual, not just color. The proof is a named shadow part. Listeners are removed on detach. Model tests verify independent channel subtraction, all-hidden zero, and sanitation. Browser checks turn plates on/off with keyboard input, choose a region, and switch modes.

The RGB display is a deliberately approximate vector visualization, not a calibrated ICC, spot color or CMYK-to-RGB press conversion.

## Install and use

From the source root, `npm install ./kits/loud/color-separation-viewer`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-color-separation></rumble-color-separation>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
