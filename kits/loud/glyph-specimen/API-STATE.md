# Glyph Specimen — API, state and integration contract

Inspect one of 32 locally authored Unicode specimens by actual character, English name, or U+ code.

## State and transition model

value query max40 and selected listed glyph, default A. result contains matches/current with glyph,name,code. glyph-change sources query/clear/select/keyboard; programmatic replacement silent. Search can hide current without removing selection.

## Published element and interfaces

Import the module and mount `<rumble-glyph-specimen>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Glyph{glyph:string;name:string;code:string}
export interface GlyphValue{query:string;selected:string}
export interface GlyphResult extends GlyphValue{matches:Glyph[];current:Glyph}
export interface GlyphSpecimen extends HTMLElement{value:GlyphValue;readonly result:GlyphResult}
export interface GlyphChange extends GlyphResult{source:'query'|'clear'|'select'|'keyboard'}
declare global{interface HTMLElementTagNameMap{'rumble-glyph-specimen':GlyphSpecimen}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Search ampersand => &, U+2192 => →, — => Em dash; selected © with arrow query retains current U+00A9 while matches contain arrow names. Blank query returns all32 unique code points; selected <script> becomes A.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/glyph-specimen/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
