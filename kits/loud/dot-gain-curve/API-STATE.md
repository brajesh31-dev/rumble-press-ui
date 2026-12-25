# Dot Gain Curve — API, state and integration contract

Use to demonstrate nonlinear transfer and identify signed gain at a chosen sample tone; not to supply calibration data to a press.

## State and transition model

value has p25,p50,p75,sample percentages; endpoints fixed at 0 and100, output knots monotonic. result gives fixed endpoint points, interpolated output and signed gain. curve-change sources p25/p50/p75/sample/reset. Reset returns identity transfer.

## Published element and interfaces

Import the module and mount `<rumble-dot-gain>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface ToneValue{p25:number;p50:number;p75:number;sample:number}
export interface ToneResult extends ToneValue{points:[number,number,number,number,number];output:number;gain:number}
export interface DotGain extends HTMLElement{value:ToneValue;readonly result:ToneResult}
export interface CurveChange extends ToneResult{source:'p25'|'p50'|'p75'|'sample'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-dot-gain':DotGain}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Set p25=35,p50=65,p75=85,sample=40; output=53 and gain=13. With identity knots and sample100, gain=0. Attempt p50=90 when p75=80: middle knot must clamp to80.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/dot-gain-curve/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
