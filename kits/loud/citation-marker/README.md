# Citation Marker

A small original editorial article has three separately selectable reference markers. Each marker is synchronized with the local notes list and detail output. Previous/next wraps through the ordered references, and letter or number marker formatting changes the display without changing the selected source identity. All three references are original local fictional proof labels, not claimed external publications or bibliographic verification.

The selected and marker-style attributes initialize stable selection and formatting. value reads/replaces independent state. result provides index, marker, and a copied source record. The bubbling, composed citation-change event contains actual selection details and a source field identifying selected, style or navigate; the source record itself remains available through result. Programmatic updates are silent. Only the three enumerated IDs are supported. Unknown values normalize to the default, and returned source records do not mutate the original records.

Native buttons provide keyboard access from inline anchors or the notes list. Inline anchors expose aria-pressed; the notes list exposes aria-current. The previous/next buttons offer explicit names and the detail is a polite live output. Tests cover stable source identity independent of style, wrap-around, invalid IDs and copied references. Hosted checks select an inline marker, change number format and navigate. No external URLs, citation services, or fictional author claims are included.

## Install locally

From the source root, `npm install ./kits/loud/citation-marker`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-citation-marker></rumble-citation-marker>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
