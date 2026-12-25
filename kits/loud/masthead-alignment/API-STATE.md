# Masthead Alignment — API, state and integration contract

Position a fixed original masthead in a normalized editorial page using independent axes, named anchors, or direct movement without resizing or escaping the proof.

## State and transition model

value x0–64,y0–52 and snap boolean; result actualX/actualY,width36,height48. Optional four-unit snapping maps raw to actual coordinate, preserves exact named middle y26. Anchors left/center/right change only x, top/middle/bottom only y. masthead-change sources x/y/anchor/snap/keyboard/drag, composed/bubbling; programmatic edits silent. Pointer capture ends at release/cancel/lost/detach.

## Published element and interfaces

Import the module and mount `<rumble-masthead-alignment>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface MastheadValue{x:number;y:number;snap:boolean}
export interface MastheadResult extends MastheadValue{actualX:number;actualY:number;width:number;height:number}
export interface MastheadAlignment extends HTMLElement{value:MastheadValue;readonly result:MastheadResult}
export interface MastheadChange extends MastheadResult{source:'x'|'y'|'anchor'|'snap'|'keyboard'|'drag'}
declare global{interface HTMLElementTagNameMap{'rumble-masthead-alignment':MastheadAlignment}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Raw x7/y11 default snap => actualX8; with snap false actualY11. Middle anchor=>actualY26. Center anchor from x10/y20 snap false => x32/y20 (y unchanged). Import x100/y100 => actualX+width100 and actualY+height100. Browser move arrow, anchor edge and toggle snap; compare textual and visual coordinates.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
