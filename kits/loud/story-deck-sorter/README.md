# Story Deck Sorter

The original editorial deck displays four fictional local stories with stable IDs, section labels, and word-count values. Choose source editorial order, alphabetical title or word-count sorting; an independent reverse control reverses the selected comparison and preserves stable tie ordering. A section filter exposes design, studio or culture items without mutating the source dataset. Current selection remains stable even when filtered out, and reappears when the filter allows it again.

The sort, section, descending and selected attributes initialize independent state. The value property reads/replaces normalized settings. result exposes visible ordered items, current selected record (null if filtered out) and exact total word count. deck-change bubbles and is composed with result and genuine user change field. Programmatic assignments are silent. The fixed sample dataset is returned as copies rather than modifying existing source records. This component is distinct from a queue: it makes non-destructive sorted/filter views instead of physically changing the ordered source or execution state.

Labeled native selects, reverse button and selectable story cards have keyboard operation. The reverse and selection controls expose aria-pressed. A selected card retains focus on redraw where visible, and an explicit live output reports when selection is filtered. Tests verify order, stable identity and exact filtered totals. Hosted browser checks word sort, filtering and selection. All story names and counts are authored illustrative data, not live journalistic records.

## Install locally

From the source root, `npm install ./kits/loud/story-deck-sorter`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-story-deck></rumble-story-deck>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
