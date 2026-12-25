# Asset Contact Sheet

Six original local geometric sample thumbnails represent poster, type and layout asset families. Search by title, filter category and sort by title or original order. Selecting a preview changes a larger contact-sheet sample with exact title and stable ID; filtering out the selected asset does not destroy selection.

Attributes query (up to 30 characters), kind (all/poster/type/layout), order (original/title), and selected (one of six known IDs) initialize the view. The value property returns or replaces independent state. The readonly result includes filtered/sorted matches and selected current asset. asset-change bubbles and is composed for actual changed inputs, with source and result. Programmatic state assignments are silent.

Native search, category/order select and labeled preview buttons expose pressed selection. Matched count and current asset ID/title are explicit text. Focus is restored on rebuilt matching items. Cards and selection are named shadow parts. Thumbnails are authored CSS geometry, not copied external images; title strings are rendered as text. Event handlers clean up on disconnect. Model tests verify intersected search/category, stable sorting, hidden selection and sanitation. Browser tests filter layout, sort, choose a sample and hide the selected item without changing its stable ID.

This is a local contact-sheet demonstration, not external media discovery or a file-management service.

## Install and use

From the source root, `npm install ./kits/loud/asset-contact-sheet`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-asset-contact></rumble-asset-contact>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
