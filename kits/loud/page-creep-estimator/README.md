# Page Creep Estimator

A drawn booklet cross-section reflects the actual selected sheet and number of sheets. The selected line is highlighted and a content anchor moves with exaggerated modeled creep. ADJUSTED cancels only the illustrative anchor shift, not the underlying thickness estimate.

| Attribute and value key | Default | Domain |
|---|---:|---|
| sheets | 12 | 1–40 |
| sheet | 6 | 1–sheet count |
| caliper | 0.12 | 0.04–0.50 mm |
| view | raw | raw or compensated |

The value property is a defensive state copy. The readonly result includes displacement = (sheet − 1) × nominal stock caliper, maximum = (sheets − 1) × caliper, and displayShift (zero when compensated). This simple linear demonstration uses thousandth-of-millimeter rounding. It is not a physical saddle-stitch creep calculation: folding, stock, compressibility, equipment and imposition conventions change actual production measurements.

creep-change is a bubbling/composed event for changed user inputs. Detail contains the result and source. Programmatic setters are silent. Native labeled range and numeric fields support keyboard; selected sheet is clamped when sheet count decreases; mode buttons expose pressed state. Text results provide exact numbers independent of illustration, which is available as the proof shadow part. Reduced-motion mode suppresses anchor transition. Event listeners are released on detach.

Model tests verify outer/inner endpoints, compensated shift and bounds. Browser tests change sheet index, choose the compensation view and shrink sheet count. Use real measured binding specifications for production.

## Install and use

From the source root, `npm install ./kits/loud/page-creep-estimator`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-page-creep></rumble-page-creep>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
