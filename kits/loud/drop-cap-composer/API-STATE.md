# Drop Cap Composer — API, state and integration contract

Compose a floated opening capital in an authored paragraph, with independently adjustable span, gutter and ink treatment.

## State and transition model

value single uppercase Latin letter,lines2–4,gap0–14,style ink/reverse/outline. Attribute ink-style maps to value.style (not HTMLElement.style). result lineHeight16,height,gutter,boxWidth. dropcap-change sources letter/lines/gap/style; programmatic assignment silent; detached listeners cleaned.

## Published element and interfaces

Import the module and mount `<rumble-drop-cap>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface DropCapValue{letter:string;lines:number;gap:number;style:'ink'|'reverse'|'outline'}
export interface DropCapResult extends DropCapValue{lineHeight:number;height:number;gutter:number;boxWidth:number}
export interface DropCap extends HTMLElement{value:DropCapValue;readonly result:DropCapResult}
export interface DropCapChange extends DropCapResult{source:'letter'|'lines'|'gap'|'style'}
declare global{interface HTMLElementTagNameMap{'rumble-drop-cap':DropCap}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

letter a lines4 gap10 style outline => normalized A, lineHeight16 height64 gutter10 boxWidth44. Invalid letter '<script>' => R. Z lines100 gap-1 style reverse => Z,4,0,reverse. Change letter and treatment independently, inspect actual floated paragraph in browser.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drop-cap-composer/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
