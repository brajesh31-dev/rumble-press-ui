# Inline Markup Stamp

A local original headline specimen is divided into independently selectable words. Select a word and apply any combination of bold, italic and strike. The words render actual independent CSS emphasis states, and selecting or stamping another word preserves existing marks. Replacing text clears previous marks; Clear All resets emphasis but retains current text.

The text attribute initializes the local specimen. Text normalizes whitespace to at most 12 words and 20 characters per token. The value property reads or replaces {text, marks, selected}, with per-word mark arrays filtered to the three known emphasis marks. The readonly result adds tokens and current marks. markup-change bubbles and is composed on actual changed user states, with result and source. Programmatic changes update silently.

Native word buttons expose index/text and pressed selection; stamp buttons expose pressed mark state and disable when no word exists. Text is rendered literally using textContent; only fixed validated class names are assigned. The proof is a named shadow part; selected word focus is restored after rebuilding, listeners clean up on disconnect. Model tests cover combined marks, independent tokens, malformed state and empty content. Browser tests combine two marks, select another word, apply strike and clear all. This is a local specimen editor, not a document-rich-text import/export integration.

## Install and use

From the source root, `npm install ./kits/loud/inline-markup-stamp`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-inline-markup></rumble-inline-markup>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
