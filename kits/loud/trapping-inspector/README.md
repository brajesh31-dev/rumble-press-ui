# Trapping Inspector

A magnified original cyan/red edge proof shows the space between two neighboring plate edges. Set signed edge shift and independent trap width, then choose which colored plate is extended. The raw edge coordinates are computed directly, producing a gap, overlap or exact meet.

The shift attribute accepts −3…3 mm, default 1.2. The trap attribute accepts 0…3 mm, default 0.8. The direction attribute accepts left or right, default left. The value property returns or replaces independent state. The readonly result adds leftEdge, rightEdge, nonnegative gap and overlap, and status gap/overlap/meet. trap-change bubbles and is composed for actual changed user controls; detail includes result and source. Programmatic changes are silent.

Native labeled range controls and pressed direction buttons support keyboard access; exact signed result text is independent of colored proof. The proof is a named shadow part. Reduced-motion preference suppresses edge transitions; listeners clean up on disconnect. Model tests verify gap/meet/overlap, directional invariance of net gap and bounds. Browser checks adjust trap to overlap, flip extension direction and verify matching overlap.

This is an illustrative geometric edge model, not calibrated color registration, manufacturing guidance or actual press trapping recommendation.

## Install and use

From the source root, `npm install ./kits/loud/trapping-inspector`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-trapping-inspector></rumble-trapping-inspector>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
