# Sticker Placement — API, state and integration contract

Arrange three original geometric stickers on a local collage page while selecting and moving each independently and checking visible rectangle intersections.

## State and transition model

value stickers fixed IDs star/seal/tag with independently copied x0–76,y0–72, selected ID. result current and collisions array of overlapping ID pairs. Each rectangular bound24×28%; positive intersections collide, edge contact allowed. sticker-change sources selected/x/y/keyboard/drag/reset composed+bubbling; programmatic assignment silent. Capture clears after release/cancel/lost/detach.

## Published element and interfaces

Import the module and mount `<rumble-sticker-placement>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Sticker{id:'star'|'seal'|'tag';x:number;y:number}
export interface StickerValue{stickers:Sticker[];selected:Sticker['id']}
export interface StickerResult extends StickerValue{current:Sticker;collisions:string[][]}
export interface StickerPlacement extends HTMLElement{value:StickerValue;readonly result:StickerResult}
export interface StickerChange extends StickerResult{source:'selected'|'x'|'y'|'keyboard'|'drag'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-sticker-placement':StickerPlacement}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Select seal, move30,40 => seal x30 while star and tag unchanged. Move seal10,12=>star,seal collision; move34,12=>edge contact, no star,seal collision. Move selected star999,-7 => x76,y0, independent freshly normalized star x10. Browser verify keyboard or slider motion, collision count, reset and unchanged adjacent positions.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
