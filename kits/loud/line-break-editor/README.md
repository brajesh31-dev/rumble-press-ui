# Line Break Editor

An editable local headline has independently selectable line-break boundaries between words. Each active boundary creates an actual new display line from the corresponding word. Toggling one boundary never changes other break positions; Clear Breaks rejoins the text. Replacing the headline resets the previous positions. A last line containing one word is explicitly flagged for review.

The text attribute accepts local text; words normalize whitespace and are limited to 12 words and 24 characters per word. The value property reads/replaces {text, breaks}, where breaks are unique, sorted integer indices strictly between words. The readonly result includes words, exact reconstructed lines and widow (single-word last line with multiple lines). linebreak-change bubbles and is composed for actual changed input; detail includes result and source. Programmatic assignments are silent.

Native break buttons expose boundary and pressed state; keyboard focus is restored on rendering. Text is rendered with textContent, not HTML. The proof shadow part exposes the typography layout; listener cleanup happens on disconnect. Model tests verify exact reconstruction, normalization, limits and empty state. Browser checks toggle two word boundaries, verify exact three-line result and last-line warning, then clear. The widow warning is a simple word-count check, not a full CSS line-wrap engine.

## Install and use

From the source root, `npm install ./kits/loud/line-break-editor`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-line-break-editor></rumble-line-break-editor>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
