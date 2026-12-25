# Crop Window — API, state and integration contract

Use as a conceptual layout proof when users need to retain a source rectangle and differentiate movement from resizing while the paper dimensions stay fixed.

## State and transition model

value copies {x,y,width,height}; x/y/width/height reflect normalized source coordinates. Source=100×72, minimum width/height=12. reset() returns the initial proof. crop-change carries bounds, normalized area fraction and source. Moving preserves extents while resize moves the chosen edge with the opposite edge fixed.

## Published element and interfaces

Import the module and mount `<rumble-crop-window>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface CropBounds{x:number;y:number;width:number;height:number}
export interface CropWindow extends HTMLElement{value:CropBounds;reset():void}
export interface CropChange extends CropBounds{area:number;source:'pointer'|'keyboard'|'number'|'reset'}
declare global {interface HTMLElementTagNameMap {'rumble-crop-window':CropWindow}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Initial {x:16,y:10,width:68,height:52}. Move 120,-40: {x:32,y:0,width:68,height:52}. Resize original NW by 4,5: {x:20,y:15,width:64,height:47}. Full sheet {0,0,100,72} has area fraction 1.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/crop-window/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
