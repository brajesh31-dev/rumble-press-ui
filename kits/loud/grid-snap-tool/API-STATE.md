# Grid Snap Tool — API, state and integration contract

Place a 16-unit local graphic tile on a normalized 100×100 board while comparing free and snapped coordinates.

## State and transition model

value x/y0–84, step5–25 default10, snap boolean. result adds nearest grid column/row and aligned. snap-change reports actual changes. Mode/interval toggles do not move tile until next placement; boundary clamp may intentionally create an unsnapped endpoint.

## Published element and interfaces

Import the module and mount `<rumble-grid-snap>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface SnapValue{x:number;y:number;step:number;snap:boolean}
export interface SnapResult extends SnapValue{column:number;row:number;aligned:boolean}
export interface GridSnap extends HTMLElement{value:SnapValue;readonly result:SnapResult}
export interface SnapChange extends SnapResult{source:'keyboard'|'pointer'|'step'|'numeric'|'snap'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-grid-snap':GridSnap}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Place at33,41 with step10 snap enabled =>30,40 aligned; disabled=>33,41 not aligned. With step25 and input100,-20 expect84,0 not aligned. Import x-99 y999 step100 true normalizes0,84,25,true.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grid-snap-tool/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
