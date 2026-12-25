# Bleed Calculator — API, state and integration contract

Use when discussing trim width, artwork extent and content-safe rectangle; maintain one millimetre-based source of truth so the host can show unit choices without double conversion.

## State and transition model

trim-width,trim-height,bleed,safe are internally millimetres. value has trimWidth,trimHeight,bleed,safe; units mm/in/pt changes display; readonly dimensions adds artWidth/artHeight and safeWidth/safeHeight. bleed-change adds units/source. Safe region is constrained inside trim.

## Published element and interfaces

Import the module and mount `<rumble-bleed-calculator>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export type PrintUnit='mm'|'in'|'pt';
export interface BleedValue{trimWidth:number;trimHeight:number;bleed:number;safe:number}
export interface BleedDimensions extends BleedValue{artWidth:number;artHeight:number;safeWidth:number;safeHeight:number}
export interface BleedCalculator extends HTMLElement{value:BleedValue;units:PrintUnit;readonly dimensions:BleedDimensions}
export interface BleedChange extends BleedDimensions{units:PrintUnit;source:'unit'|'dimension'}
declare global {interface HTMLElementTagNameMap {'rumble-bleed-calculator':BleedCalculator}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Set trimWidth=210,trimHeight=297,bleed=3,safe=5. dimensions must show artWidth=216,artHeight=303,safeWidth=200,safeHeight=287. For 30×30 with bleed=-10,safe=50, clamp bleed to 0,safe to14,safeWidth=2.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/bleed-calculator/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
