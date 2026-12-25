# Image Focal Position — API, state and integration contract

Move an original locally authored geometric ink landscape within an actual object-fit: cover frame, adjusting aperture and image position independently without destructive editing.

## State and transition model

value x/y0–100 percentages, frame square/wide/tall. result frameWidth/frameHeight (illustrative aspect reference) plus exact CSS position string. focal-change sources x/y/frame/center, composed/bubbling genuine user changes; programmatic input silent. Center resets both percentages while preserving frame. Embedded original SVG, no fetching.

## Published element and interfaces

Import the module and mount `<rumble-image-focal>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface FocalValue{x:number;y:number;frame:'square'|'wide'|'tall'}
export interface FocalResult extends FocalValue{frameWidth:number;frameHeight:number;position:string}
export interface ImageFocal extends HTMLElement{value:FocalValue;readonly result:FocalResult}
export interface FocalChange extends FocalResult{source:'x'|'y'|'frame'|'center'}
declare global{interface HTMLElementTagNameMap{'rumble-image-focal':ImageFocal}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

x25,y75 => CSS string '25% 75%'. Change from wide to tall at x20, x remains20; tall frameHeight130 and wide frameWidth160. Import x999,y-3,frame bad => x100,y0,wide. Browser adjust position, switch aperture and Center, verify selected frame retained and x/y reset50.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
