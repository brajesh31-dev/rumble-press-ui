# Leading Caliper — API, state and integration contract

Compare actual CSS line-height against independently selected font size across a two-to-five-line editorial proof.

## State and transition model

value size8–28 CSS px, leading8–48 px, lines2–5. result ratio=leading/size,gap=leading-size,height=leading×lines,overlap potentially true when gap negative. leading-change sources size/leading/lines; programmatic input silent. Proof uses real line-height, font-size and block height.

## Published element and interfaces

Import the module and mount `<rumble-leading-caliper>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface LeadingValue{size:number;leading:number;lines:number}
export interface LeadingResult extends LeadingValue{ratio:number;gap:number;height:number;overlap:boolean}
export interface LeadingCaliper extends HTMLElement{value:LeadingValue;readonly result:LeadingResult}
export interface LeadingChange extends LeadingResult{source:'size'|'leading'|'lines'}
declare global{interface HTMLElementTagNameMap{'rumble-leading-caliper':LeadingCaliper}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

size16 leading24 lines4 => ratio1.5 gap8 height96 overlap false. size28 leading16=> gap -12 overlap true. Import size90 leading-20 lines1=>size28 leading8 lines2. Compare current reported height to actual proof style during browser verification.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/leading-caliper/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
