# Glyph Specimen

A local authored selection of 32 Unicode characters spans Latin letters, digits, punctuation, symbols and arrows. Search by glyph, its common descriptive name or its exact Unicode U+ code. Select a matching glyph to inspect its actual character, code and description; changing the search does not erase the previously selected glyph.

The query attribute accepts up to 40 characters, selected accepts any listed glyph and defaults A. The value property returns or replaces state. The readonly result includes matches and current, each with glyph, common name and exact Unicode code. glyph-change bubbles and is composed for actual changed user input, with result and source. Programmatic changes are silent.

Native search and glyph buttons are accessible by keyboard. Arrow keys navigate five-column grid, preserving selected glyph and focus when rebuilding; pressed state identifies current match. Text code/name do not depend on glyph rendering. Glyphs and proof shadow parts expose layout. Listener cleanup happens on disconnect. Model tests verify lookup by glyph/name/code, hidden selection and unique IDs. Browser checks search for ampersand and select its real code, then search for arrows and navigate.

The glyphs are Unicode characters rendered by platform fonts, not an external font package or claimed complete Unicode database.

## Install and use

From the source root, `npm install ./kits/loud/glyph-specimen`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-glyph-specimen></rumble-glyph-specimen>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
