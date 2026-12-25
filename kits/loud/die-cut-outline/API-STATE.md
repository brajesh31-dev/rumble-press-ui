# Die-Cut Outline — API, state and integration contract

Use for editing a normalized five-point polygon to demonstrate geometric shape validation; keep manufacturing and physical cutter constraints outside this illustration.

## State and transition model

value={points,selected}, exactly five x/y points clamped4..96, selected index0..4. result includes shoelace area,crossings,valid. outline-change sources keyboard/pointer/numeric/select/reset; setters silent. Invalid crossing/duplicate/zero-area shapes remain editable for repair.

## Published element and interfaces

Import the module and mount `<rumble-die-cut-outline>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Point{x:number;y:number}
export interface OutlineValue{points:[Point,Point,Point,Point,Point];selected:number}
export interface OutlineResult extends OutlineValue{area:number;crossings:number;valid:boolean}
export interface DieCutOutline extends HTMLElement{value:OutlineValue;readonly result:OutlineResult}
export interface OutlineChange extends OutlineResult{source:'keyboard'|'pointer'|'numeric'|'select'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-die-cut-outline':DieCutOutline}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Use points [{10,10},{90,90},{10,90},{90,10},{50,5}] (x/y objects): crossings>0 and valid=false. Duplicate a vertex: invalid. On default shape move index3 by +300 X: point3={x:96,y:4}, point0 unchanged.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/die-cut-outline/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
