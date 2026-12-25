# Page Map

A scrollable original thumbnail map represents an actual local document count. Selecting a miniature page changes the active page and larger two-panel facing spread. Choose single navigation or spread navigation; previous and next buttons follow the appropriate bounded model. Page 1 is a standalone cover, then even-numbered pages appear on the left and following odd pages on the right. The final even page can remain unpaired.

The count attribute accepts 1–48 pages, default 12. The page attribute accepts 1 through count, default 4. The mode attribute accepts single or spread, default single. The value property returns or replaces a defensive state. The readonly result adds left and right page numbers, null where no facing page exists. page-change bubbles and is composed for actual user changes; detail includes result and source. Setters and attribute changes are silent.

The map uses native thumbnail buttons with aria-current, visible active/facing states and accessible labels. Arrow keys move across or between four-column rows; click and keyboard selection are supported. A native count input and mode select provide alternate access, and focus is restored when the thumbnail set rebuilds. Map and spread shadow parts are documented. Event listeners clean up on disconnect. Model tests cover cover, trailing page and bounded navigation. Browser checks select a page, switch spread mode, navigate and reduce document length.

This is a local pagination and navigation model, not a publishing or document rendering service.

## Install and use

From the source root, `npm install ./kits/loud/page-map`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-page-map></rumble-page-map>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
