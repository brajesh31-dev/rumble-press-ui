# Word Spacing Proof — API, state and integration contract

Compare an unchanged phrase against independently adjusted CSS word-spacing and letter-spacing strips while keeping typography content identical.

## State and transition model

value phrase whitespace normalized up to72 characters, word -2..16 CSS px, letter -2..8 CSS px. result spaces,glyphs (Unicode code-point count),extraWord,extraLetter are signed estimates. spacing-change sources phrase/word/letter; programmatic assignment silent. Empty phrase gives zero estimates.

## Published element and interfaces

Import the module and mount `<rumble-word-spacing>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface SpacingValue{phrase:string;word:number;letter:number}
export interface SpacingResult extends SpacingValue{spaces:number;glyphs:number;extraWord:number;extraLetter:number}
export interface WordSpacing extends HTMLElement{value:SpacingValue;readonly result:SpacingResult}
export interface SpacingChange extends SpacingResult{source:'phrase'|'word'|'letter'}
declare global{interface HTMLElementTagNameMap{'rumble-word-spacing':WordSpacing}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Phrase '  INK  AND PAPER ' with word5 letter0 => spaces2 extraWord10. 'A B' word-2 letter3 => extraWord-2 extraLetter6 glyphs3. Empty phrase, inputs500/-80 normalize16/-2 with both contributions0. Compare CSS proof in browser qualitatively, not as exact width measurement.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/word-spacing-proof/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
