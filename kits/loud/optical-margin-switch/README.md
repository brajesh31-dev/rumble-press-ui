# Optical Margin Switch

Four local original text specimens begin with a different punctuation mark. Choose a specimen, adjust intended hanging amount (0–12 px), and toggle optical margin. When enabled, the rendered line translates leftward by the selected amount relative to an unchanged fixed margin guide; when disabled shift is zero. The original glyph and body text do not change.

The sample attribute is a zero-based index 0–3; amount defaults 6; hang accepts true/false. The value property reads or replaces independent state; the readonly result adds text, punctuation, body and actual shift. optical-change bubbles and is composed for actual user-generated changes, with result and source. Programmatic changes are silent.

Native selectors, labeled range, and pressed Hang Mark button support keyboard access. Explicit offset text accompanies the original proof. The proof shadow part exposes layout; reduced motion suppresses punctuation/body transition and event handlers disconnect cleanly. Model tests verify shift, intact content and bounds. Browser tests turn on the hang, change amount, select another specimen and disable the offset.

This is an adjustable controlled punctuation-alignment comparison; no claim is made to automatic optical calculation or per-font metrics.

## Install and use

From the source root, `npm install ./kits/loud/optical-margin-switch`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-optical-margin></rumble-optical-margin>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
