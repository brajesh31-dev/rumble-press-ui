# Color Separation Viewer — API, state and integration contract

Use for a local vector demonstration of how fixed region channel values contribute independently; display exact coverage while acknowledging color appearance is approximate.

## State and transition model

value={visible,region,mode}; visible canonical subset C/M/Y/K, region A/B/C, mode composite/plates. result adds inks and total. separation-change sources region/channel/mode/reset; setters silent. All-hidden valid and each channel toggle separates only its contribution.

## Published element and interfaces

Import the module and mount `<rumble-color-separation>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export type Plate='C'|'M'|'Y'|'K';
export type Region='A'|'B'|'C';
export interface SeparationValue{visible:Plate[];region:Region;mode:'composite'|'plates'}
export interface SeparationResult extends SeparationValue{inks:Record<Plate,number>;total:number}
export interface ColorSeparation extends HTMLElement{value:SeparationValue;readonly result:SeparationResult}
export interface SeparationChange extends SeparationResult{source:'region'|'channel'|'mode'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-color-separation':ColorSeparation}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Region A defaults all visible. Toggle C off: total decreases65, C=0, M unchanged. Toggle C on restores original inks. For every region A/B/C, visible=[] gives total0. Duplicates [Y,Y,C,z] normalize [C,Y].

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/color-separation-viewer/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
