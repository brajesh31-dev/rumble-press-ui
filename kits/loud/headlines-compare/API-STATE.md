# Headlines Compare — API, state and integration contract

Compare actual measured widths of two independent local headline alternatives using the same chosen CSS font size without auto-fitting or discarding either input.

## State and transition model

value a/b each max48 characters, shared size12–36 CSS px, selected a/b. result widthA,widthB,difference, longer a/b/tie; measurements rounded one decimal based on canvas Arial font/weight same as rendered proof. headline-compare-change sources a/b/size/selected composed/bubbling; programmatic assignment silent. Selection independent of longer.

## Published element and interfaces

Import the module and mount `<rumble-headlines-compare>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface HeadlineValue{a:string;b:string;size:number;selected:'a'|'b'}
export interface HeadlineResult extends HeadlineValue{widthA:number;widthB:number;difference:number;longer:'a'|'b'|'tie'}
export interface HeadlinesCompare extends HTMLElement{value:HeadlineValue;readonly result:HeadlineResult}
export interface HeadlineChange extends HeadlineResult{source:'a'|'b'|'size'|'selected'}
declare global{interface HTMLElementTagNameMap{'rumble-headlines-compare':HeadlinesCompare}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

With injected measure (s,size)=>s.length*size*.5, A='AAA', B='BBBB', size20 => widthA30, widthB40, difference10, longer b. A='AB', B='CD', selected b => longer tie and selection b. Imported a of100 characters caps48. Invalid measurement NaN gives widthA0. Browser edit both strings and choose shorter B or tie to confirm selection independence.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
