# Column Balance — API, state and integration contract

Assign ordered content blocks to two unchanged-width columns and minimize absolute height difference without dropping, resizing, or reordering stories.

## State and transition model

value heights array3–10 items, each integer1–12, split legal1..length-1. result left,right,difference,bestSplit,bestDifference. Balance chooses first minimum over all legal splits. balance-change sources split/balance, programmatic input silent; defensive copies.

## Published element and interfaces

Import the module and mount `<rumble-column-balance>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface BalanceValue{heights:number[];split:number}
export interface BalanceResult extends BalanceValue{left:number;right:number;difference:number;bestSplit:number;bestDifference:number}
export interface ColumnBalance extends HTMLElement{value:BalanceValue;readonly result:BalanceResult}
export interface BalanceChange extends BalanceResult{source:'split'|'balance'}
declare global{interface HTMLElementTagNameMap{'rumble-column-balance':ColumnBalance}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

heights[2,6,3,7] split2 => left8 right10 difference2, same ordered heights. [7,1,4,2] split1 gives bestSplit1 bestDifference0. Imported [0,50,2] split55 => heights[1,12,2], split2. Call Balance and independently compute each legal difference.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/column-balance/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
