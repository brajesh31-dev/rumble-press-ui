# Knockout Proof

A cyan underlay plate and magenta front plate interact on an original vector proof. Use the two range controls to change front plate coordinates independently. KNOCKOUT removes overlapping underlay ink; OVERPRINT preserves underlay ink and represents the overlap in a distinct violet. The hatched intersection, exact underlay area and percent of front area make the difference visible.

| Attribute and value key | Default | Domain |
|---|---:|---|
| x | 55 | 0–100 local units |
| y | 30 | 0–60 local units |
| mode | knockout | knockout or overprint |

The value property replaces/reads a defensive state copy. The readonly result adds independent a and b plate rectangles, exact overlap and back/front ink areas, and overlapPercent. Area units are abstract proof units, not measured print units. proof-change bubbles across shadow roots for user input and reset, with result plus source. Programmatic setters update without dispatching a synthetic user event. Native controls have meaningful labels and mode pressed states. A proof shadow part is provided, listener cleanup and reduced motion are implemented. Model tests verify exact overlap subtraction, zero intersection and sanitization. Browser checks switch modes, adjust position keyboard-only and reset.

The overprint hue is illustrative, not calibrated color management; this control describes geometric areas only.

## Install and use

From the source root, `npm install ./kits/loud/knockout-proof`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-knockout-proof></rumble-knockout-proof>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
