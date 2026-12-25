# Letterpress Kerning Bench

An original PRESS specimen is rendered as individual positioned glyphs. Select any of its four adjacent pairs, then use a native range to independently adjust its additional spacing. The selected glyphs and pair readout are ink red; other pair adjustments are preserved. Changing display size scales the type while retaining its independent pixel adjustments.

The selected attribute is a zero-based pair index (0–3). The size attribute accepts 28–54 pixels, default 44. The value property reads or replaces a defensive {pairs, selected, size}, with exactly four pair values clamped to −12…18 pixels. The result adds total, the signed sum of additional spacing, and pair, the selected adjacent letters. kerning-change bubbles and is composed for changed user state; details include result and source. Programmatic property assignments are silent.

Native pair buttons have unique labels and pressed state; range controls support keyboard. Text visibly expresses spacing independently of glyph color. Reset Pairs clears pair adjustments without changing type size. The proof shadow part exposes the specimen layout. Reduced-motion preference removes margin and color transitions; event listeners clean up on detach. Model tests verify independent spacing, signed sums and bounds. Browser tests change two pairs independently, preserve size, and reset.

This is a specimen-specific pixel kerning aid, not a font file editor or font-specific pair table.

## Install and use

From the source root, `npm install ./kits/loud/letterpress-kerning-bench`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-kerning-bench></rumble-kerning-bench>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
