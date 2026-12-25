# Grain Direction Guide — API, state and integration contract

Use to illustrate independent grain and crease direction for a fictional binding study; do not treat it as a guarantee of material performance.

## State and transition model

grain and fold accept axes 0/90; value copies grain,fold,aligned,relation. rotate() changes grain only; turnFold() changes fold only. grain-change reports source rotate-paper/turn-fold. Relation is parallel only when axes equal.

## Published element and interfaces

Import the module and mount `<rumble-grain-guide>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export type GrainAxis=0|90;
export interface GrainValue{grain:GrainAxis;fold:GrainAxis;aligned:boolean;relation:'parallel'|'cross-grain'}
export interface GrainGuide extends HTMLElement{value:GrainValue;rotate():void;turnFold():void}
export interface GrainChange extends GrainValue{source:'rotate-paper'|'turn-fold'}
declare global {interface HTMLElementTagNameMap {'rumble-grain-guide':GrainGuide}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Initialize grain=0,fold=90: cross-grain. Rotate grain once: aligned parallel at 90/90. Turn fold: cross-grain 90/0. Rotate grain twice: returns 90 and does not change fold.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/grain-direction-guide/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
