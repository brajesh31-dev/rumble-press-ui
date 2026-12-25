# Safe Area Overlay — API, state and integration contract

Validate a fixed 28%-wide,22%-high illustrative content rectangle against a symmetric safe margin while optionally hiding the geometric guide.

## State and transition model

value margin5–30%, x0–72,y0–78,guides boolean. result width,height, edges left/right/top/bottom signed clearances, violations corresponding edge names and inside boolean. Safe contact at zero allowed; negative clearance flags violation. safe-area-change sources margin/x/y/guides composed/bubbling actual changes; programmatic assignment silent. Independent copies/results; guide toggle never changes geometry.

## Published element and interfaces

Import the module and mount `<rumble-safe-area>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface SafeValue{margin:number;x:number;y:number;guides:boolean}
export interface SafeResult extends SafeValue{width:number;height:number;edges:{left:number;right:number;top:number;bottom:number};violations:string[];inside:boolean}
export interface SafeArea extends HTMLElement{value:SafeValue;readonly result:SafeResult}
export interface SafeChange extends SafeResult{source:'margin'|'x'|'y'|'guides'}
declare global{interface HTMLElementTagNameMap{'rumble-safe-area':SafeArea}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

With margin10,x0,y78 => violations [left,bottom], inside false. margin12,x12,y12 => left clearance0 and inside true. Compare guides false vs true edges identical. Import margin90,x200,y-1 => margin30,x72,y0,guides true. Browser move rectangle across boundary then toggle guide, assert violation output unchanged.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
