# Sheet Stock Selector

An original vector sheet rectangle is compared against a configurable rectangular press bed, at a common scale. Choose a preset (A4, A3, SRA3, A2 or B2) and rotate independently. Signed width/height clearance and whether both are nonnegative are calculated from actual preset sizes.

The stock attribute defaults SRA3, orientation portrait. The bedw and bedh attributes correspond to width/height properties bedW and bedH, default 450 × 600 mm and bounded 200–1000 mm. The value property returns or replaces independent state; the readonly result includes actual oriented sheet dimensions, spareW, spareH and fits. stock-change bubbles and is composed for actual changed input; detail contains result and source. Programmatic changes are silent.

Native labeled size selection and numeric bed fields support keyboard access. Rotate Sheet is a native button; the fit verdict and signed values are visible as text. Proof is a documented shadow part, rectangle motion respects reduced motion and listeners disconnect. Model tests verify rotation changes fit, exact fit and sanitization. Browser checks select A3, shrink width, rotate to exceed and rotate back.

This is a local rectangular dimensional comparison. Fit does not certify gripper margins, equipment suitability, press capacity or material requirements.

## Install and use

From the source root, `npm install ./kits/loud/sheet-stock-selector`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-sheet-stock></rumble-sheet-stock>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
