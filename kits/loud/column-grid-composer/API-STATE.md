# Column Grid Composer — API, state and integration contract

Use to demonstrate how weighted editorial tracks share the available canvas after subtracting inter-column gaps; preserve a distinction between abstract width and responsive visual preview.

## State and transition model

value={count,weights,gap,selected,width}; count2..6,weights1..5,gap0..20,width120..600,selected bounds. result usable=width-(count-1)×gap,widths proportional. grid-change sources select/count/gap/width/weight/reset; programmatic updates silent. Surviving tracks keep their weights.

## Published element and interfaces

Import the module and mount `<rumble-column-grid>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface GridValue{count:number;weights:number[];gap:number;selected:number;width:number}
export interface GridResult extends GridValue{usable:number;widths:number[]}
export interface ColumnGrid extends HTMLElement{value:GridValue;readonly result:GridResult}
export interface GridChange extends GridResult{source:'select'|'count'|'gap'|'width'|'weight'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-column-grid':ColumnGrid}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

count3,width300,gap10,weights[1,2,3] => usable280, third width140, all tracks total280; with gaps total300. Reduce a4-track state to2; surviving [1,2], selected1. Minimum width120,count6,max gap gives usable20.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-grid-composer/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
