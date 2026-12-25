# Image Focal Position

An original code-authored geometric ink landscape is displayed inside a real CSS object-fit: cover frame. Independent horizontal and vertical focal sliders set actual CSS object-position percentages; the wide, tall and square frame choices change the viewing aperture without changing the selected focal values. Center resets both percentages, preserving the chosen frame. This differs from a crop window: the frame aperture is selected separately, while the underlying illustration moves within it instead of editing a freeform crop rectangle.

The x, y and frame attributes initialize independently; value reads/replaces normalized state. result adds frameWidth, frameHeight and the exact CSS position string. focal-change bubbles and is composed only for actual user edits, with source x, y, frame or center. Programmatic changes are silent. Values are bounded 0–100%; the frame dimensions in result are illustrative aspect reference dimensions. An aspect whose crop has no overflow in one axis may show no visible change in that axis, matching real object-fit behavior.

The original local SVG data is embedded by the component, not fetched. All controls have native keyboard behavior and explicit labels, including a center reset. The image includes descriptive alternative text; output reports exact position and frame. Reduced motion disables object-position and size transitions. Tests verify independent position, frame changes and bounds. Hosted browser tests change actual CSS object-position, frame and reset. This is visual preview, not a destructive image editor or export tool.

## Install locally

From the source root, `npm install ./kits/loud/image-focal-position`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-image-focal></rumble-image-focal>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
