# Fold Route — API, state and integration contract

Use as an editorial learning card illustrating how order of folding affects which panel faces remain visible even when the final footprint has the same size.

## State and transition model

sequence is an array/right,bottom attribute with unique axes. state gives route,grid,width,height,total,remaining. fold(axis),undo(),reset() implement transitions. fold-change sources fold-right/fold-bottom/undo/reset. Four panel identities persist regardless of route, each moved stack reverses/flips face.

## Published element and interfaces

Import the module and mount `<rumble-fold-route>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export type FoldAxis='right'|'bottom';export interface FoldPanel{panel:'A'|'B'|'C'|'D';face:'front'|'back'}
export interface FoldState{route:FoldAxis[];grid:FoldPanel[][][];width:number;height:number;total:number;remaining:FoldAxis[]}
export interface FoldRoute extends HTMLElement{sequence:FoldAxis[];readonly state:FoldState;fold(axis:FoldAxis):void;undo():void;reset():void}
export interface FoldChange extends FoldState{source:'fold-right'|'fold-bottom'|'undo'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-fold-route':FoldRoute}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Start []. Fold right then bottom; width×height=1 and total=4. Stack bottom→top: A front, B back, D front, C back. Reset and fold bottom then right; resulting grid differs. Undo gives first-fold geometry.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/fold-route/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
