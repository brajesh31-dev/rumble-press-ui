# Footnote Index

An editable local editorial note list maintains two actual linked views: inline reference-marker buttons and a footnote index. Selecting either view highlights the same stable ID; moving a note up/down changes its visible number without replacing its identity. Add a local note (up to eight total, 100 characters each), or remove the selected entry. After removal selection moves to an adjacent surviving note and all visible reference numbers remain contiguous.

The value property returns/replaces a defensive object {notes, selected}; note records use stable validated IDs and text. IDs must match n followed by a positive integer between 1 and 9999; invalid or duplicate IDs and empty text are excluded. The readonly result adds entries, each with display number, and active (one-based, or zero when empty). footnote-change bubbles and is composed for actual changed user input; detail includes result and source. Programmatic property changes do not dispatch synthetic user events. There are no required attributes.

Native controls are accessible by keyboard and expose pressed status. Text safely renders with textContent, not HTML; no note access or external storage occurs. Focus is restored to a surviving row or marker after reordering and selection updates; list scrolling remains available. The entries shadow part exposes the index. Listeners are cleaned up on disconnect. Model tests verify identity and numbering, insertion/removal and sanitization. Browser checks move a note from row 2 to 1, add a note and remove it without losing contiguous numbers.

## Install and use

From the source root, `npm install ./kits/loud/footnote-index`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-footnote-index></rumble-footnote-index>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
