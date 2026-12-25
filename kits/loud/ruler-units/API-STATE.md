# Ruler Units — API, state and integration contract

Convert a local linear measure among mm, inches and typography points without confusing physical quantity change with display-unit change.

## State and transition model

value has numeric value and unit mm/in/pt; result mm,in,pt rounded four decimals. Common physical max10000 mm expressed across all units; standard 1 in=25.4 mm=72 pt. switchUnit converts input preserving actual length, whereas numeric edit changes length. units-change sources value/unit composed+bubbling; programmatic assignment silent; input display rounds six decimals while internal precision retained where possible.

## Published element and interfaces

Import the module and mount `<rumble-ruler-units>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export type MeasureUnit='mm'|'in'|'pt'
export interface RulerValue{value:number;unit:MeasureUnit}
export interface RulerResult extends RulerValue{mm:number;in:number;pt:number}
export interface RulerUnits extends HTMLElement{value:RulerValue;readonly result:RulerResult}
export interface RulerChange extends RulerResult{source:'value'|'unit'}
declare global{interface HTMLElementTagNameMap{'rumble-ruler-units':RulerUnits}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

1 inch=>25.4mm,72pt. Convert 72pt to mm through switchUnit: before/after mm and in equal; 10000mm to in then convert still returns mm10000. Import value-5/unit px=>0mm. Browser change unit, confirm all three result numbers unchanged, then commit distinct measured value and confirm conversion changes.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
