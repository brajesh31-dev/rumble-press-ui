# Epigraph Layout

Set an original editorial epigraph in a real aligned CSS block. The editable sample uses original studio copy; left, center and right alignment change the actual block margins and text alignment. Width is independently bounded from 48% to 100% of the available proof area. An optional source-credit line can be shown or hidden, preserving the quotation content itself. The component uses a semantic figure, blockquote and figcaption.

The align, width, attribution and quote attributes initialize independent state; value returns/replaces normalized values. result includes the starting and ending percentage insets, which add to the original available width. The epigraph-change event is composed and bubbles with the changed field for actual user edits. Programmatic writes are silent. Quote content is bounded to 160 characters, displayed using textContent rather than interpreting markup. Attribution is a fixed generic original-studio label, not a claim about user-supplied quotations.

Labeled text, alignment and width inputs have native keyboard operation. An independent attribution toggle exposes aria-pressed, and the explicit output reports alignment, width and credit visibility. Narrow text wraps rather than being clipped. Reduced motion disables block measurement transitions. Tests verify symmetric centered insets, left/right alignment math and independently bounded input. Hosted checks choose right alignment, set width and hide the credit. This is a local layout tool, not a citation database or general typesetter.

## Install locally

From the source root, `npm install ./kits/loud/epigraph-layout`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-epigraph-layout></rumble-epigraph-layout>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
