# Caption Anchor

An original print figure acts as a stable object anchor. Choose any of four sides, align its caption at start/center/end along the side, set an exact independent gap, and edit the local caption text. The visual caption actually moves according to derived geometry; a warning indicates when the box crosses the 120 × 84 proof boundary.

The anchor attribute accepts top, bottom, left or right (default bottom). The align attribute accepts start, center or end (default center). Gap accepts 0–16 proof units (default 6). Text is at most 65 characters. The value property reads or replaces this independent state. The readonly result includes the picture/caption rectangles and overflow flag. caption-change bubbles and is composed for user-generated changes including text, gap and anchor; detail includes result and source. Property and attribute changes are silent.

Native select, range and text fields have accessible labels; the warning is textual as well as colored. Caption text is rendered safely with textContent. The proof is a named shadow part; transition respects reduced motion and listeners are removed on detach. Model tests verify exact side gap, alignment differences and overflow. Browser checks choose side, inspect geometry after gap adjustment and edit literal local text.

This is geometric caption-box placement. The compact proof can clip long box text; no font-specific content-fit assessment is claimed.

## Install and use

From the source root, `npm install ./kits/loud/caption-anchor`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-caption-anchor></rumble-caption-anchor>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
