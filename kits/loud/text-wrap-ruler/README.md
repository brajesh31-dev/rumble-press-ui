# Text Wrap Ruler

An editable local editorial paragraph is measured using actual browser canvas font metrics at weight 700 Arial/sans-serif. Set target column width and fixed font size independently. A greedy whole-word wrapping model produces actual lines without discarding words. A token too wide for the column remains on its own line and is explicitly flagged. A one-word final line is also identified for review.

The text attribute accepts up to 160 characters, width 80–300 px (default 200), size 10–20 px (default 14). The value property reads/replaces defensive independent state. The readonly result includes computed lines, measured width of each line, overflow and widow flags. wrap-change bubbles and is composed for actual changed user inputs; detail contains result and source. Programmatic state changes are silent.

Native textarea and range controls have explicit labels and visible numeric text. Exact count and overflow/widow classification are displayed textually, not just via border color. The proof shadow part exposes the layout. Text is rendered as literal content, and event listeners disconnect cleanly. Model tests inject deterministic font measurement and verify greedy line reconstruction, unbreakable overflow, and bounds. Hosted browser checks use actual canvas measurements, narrow a paragraph and inspect line counts, then enter a long single token and verify overflow.

This is a deliberately simple greedy whole-word algorithm, not a full layout engine; no hyphenation or language-aware line breaking is claimed. Platform font metrics vary, and the compact proof may visually clip at a very narrow embedding width.

## Install and use

From the source root, `npm install ./kits/loud/text-wrap-ruler`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-text-wrap></rumble-text-wrap>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
