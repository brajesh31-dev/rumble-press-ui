# Baseline Grid — API, state and integration contract

Use to compare raw text line positions against a visual grid and demonstrate snapping without destroying underlying leading and offset.

## State and transition model

value={step,leading,offset,snap}, step6..20,leading8..30,offset0..step-1, snap boolean. result positions raw,actual rendered,errors signed nearest-grid distances. baseline-change step/leading/offset/snap; setters silent. Raw baselines offset+10+index×leading.

## Published element and interfaces

Import the module and mount `<rumble-baseline-grid>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface BaselineValue{step:number;leading:number;offset:number;snap:boolean}
export interface BaselineResult extends BaselineValue{positions:number[];actual:number[];errors:number[]}
export interface BaselineGrid extends HTMLElement{value:BaselineValue;readonly result:BaselineResult}
export interface BaselineChange extends BaselineResult{source:'step'|'leading'|'offset'|'snap'}
declare global{interface HTMLElementTagNameMap{'rumble-baseline-grid':BaselineGrid}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

step10,leading14,offset3 => positions [13,27,41,55], errors [3,-3,1,-5]. Snap: positions unchanged; all actual divisible by10, errors all0. step6,offset50,leading90 clamps offset5,leading30.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/baseline-grid/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
