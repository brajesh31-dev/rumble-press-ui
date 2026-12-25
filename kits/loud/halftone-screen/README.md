# Halftone Screen

A local ink pattern swatch is generated from actual vector geometry. Independently choose screen rotation, cells across the 120-unit proof, nominal tone area and round or square shape. The SVG pattern changes directly; there are no image assets or pre-rendered fake states.

| Attribute and value key | Default | Domain |
|---|---:|---|
| angle | 45 | 0–90 degrees |
| frequency | 9 | 4–20 cells across unrotated proof |
| tone | 45 | 0–100% nominal area |
| shape | circle | circle or square |

The value property reads or replaces a defensive state copy. The readonly result includes cell width, nominal area, circle radius and square side. At high nominal circular tones dot shapes can overlap/clamp at cell boundaries; actual pattern union differs from nominal area. Tone 100% deliberately produces solid ink. The screen-change event bubbles and is composed for changed user inputs, including shape/reset, and detail includes result plus source. Attributes and setters synchronize without synthetic user events. Native sliders have keyboard controls, paired outputs and visible pressed shape; motion follows reduction preference, listeners are cleaned up on detach. Use the proof shadow part for layout customization.

Model tests verify area formula, frequency and clamps. Browser tests adjust screen angle with arrows, choose a square, set zero tone and reset. This is an educational screen illustration, not a calibrated line-per-inch tool or raster image processor.

## Install and use

From the source root, `npm install ./kits/loud/halftone-screen`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-halftone-screen></rumble-halftone-screen>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
