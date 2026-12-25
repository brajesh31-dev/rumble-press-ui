# Press Temperature Band — API, state and integration contract

Use a fictional reference needle and independently chosen interval to illustrate classification without connecting a temperature sensor or equipment.

## State and transition model

value reading/low/high are integer degrees0–100, low/high minimum separation5. result within,status LOW/HIGH/IN BAND,distance absolute to interval. band-change sources reading/low/high, bubbling and composed; programmatic assignment silent. Raising low beyond upper adjusts upper only as necessary.

## Published element and interfaces

Import the module and mount `<rumble-press-temperature>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface BandValue{reading:number;low:number;high:number}
export interface BandResult extends BandValue{within:boolean;status:'LOW'|'HIGH'|'IN BAND';distance:number}
export interface PressTemperature extends HTMLElement{value:BandValue;readonly result:BandResult}
export interface BandChange extends BandResult{source:'reading'|'low'|'high'}
declare global{interface HTMLElementTagNameMap{'rumble-press-temperature':PressTemperature}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Set low35/high65/reading35 => within true; default band reading75 => distance10; reading15 => LOW. Import low95 high10 reading500 => low95 high100 reading100. Invalid reading '?' and null low reverts to reading50 low35 high65; use fictional demonstration only.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/press-temperature-band/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
