# Annotation Pinboard — API, state and integration contract

Pin short editorial notes to stable positions on an illustrative page proof without losing neighbors when editing one.

## State and transition model

value pins contains up to eight stable IDs, text max70, coordinates5..95 and selected ID or null. result.current is selected record or null. annotation-change covers select/keyboard/pointer/numeric/remove/insert. Programmatic replacement is silent.

## Published element and interfaces

Import the module and mount `<rumble-annotation-pinboard>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Pin{id:string;x:number;y:number;text:string}
export interface PinValue{pins:Pin[];selected:string|null}
export interface PinResult extends PinValue{current:Pin|null}
export interface AnnotationPinboard extends HTMLElement{value:PinValue;readonly result:PinResult}
export interface AnnotationChange extends PinResult{source:'select'|'keyboard'|'pointer'|'numeric'|'remove'|'insert'}
declare global{interface HTMLElementTagNameMap{'rumble-annotation-pinboard':AnnotationPinboard}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Insert New note and move to x300,y0: expect current x95,y5 with other geometry unchanged. Remove selected p1 and confirm p2 selected and remaining neighbors preserved; import duplicate/invalid IDs and blank text to confirm normalization.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/annotation-pinboard/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
