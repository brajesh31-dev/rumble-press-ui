# Color Contrast Proof — API, state and integration contract

Compare two opaque sRGB specimen colors, swap them and check whether contrast passes a selected ordinary or large-text comparison threshold.

## State and transition model

value fg,bg six-digit colors and large boolean; result ratio,threshold,passes. Relative luminance channel breakpoint .04045 and ratio .05 constant; thresholds 4.5 normal and3 large. contrast-change composed/bubbling actual changes; programmatic replacement silent.

## Published element and interfaces

Import the module and mount `<rumble-color-contrast>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface ContrastValue{fg:string;bg:string;large:boolean}
export interface ContrastResult extends ContrastValue{ratio:number;threshold:number;passes:boolean}
export interface ColorContrast extends HTMLElement{value:ContrastValue;readonly result:ContrastResult}
export interface ContrastChange extends ContrastResult{source:'fg'|'bg'|'swap'|'large'}
declare global{interface HTMLElementTagNameMap{'rumble-color-contrast':ColorContrast}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Black/white ratio21; white/black also21; #777777 pair ratio1. #888888 on white fails threshold4.5 but passes3 after toggling large without altering ratio. Invalid URL/color both normalize to defaults; luminance black0 white1.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-contrast-proof/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
