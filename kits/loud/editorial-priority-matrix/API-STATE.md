# Editorial Priority Matrix — API, state and integration contract

Sort four editorial assignments into an impact/effort planning chart without changing their identities.

## State and transition model

value has items and selected; fixed IDs/titles (including p1 Cover story and p2 Studio notes) cannot be renamed. Impact and effort are 0–10; high begins at five. result provides classified and current; priority-change reflects selection and edits; programmatic assignment is silent.

## Published element and interfaces

Import the module and mount `<rumble-editorial-matrix>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Story{id:string;title:string;impact:number;effort:number}
export interface PriorityValue{items:Story[];selected:string}
export type Quadrant='quick'|'major'|'minor'|'review';
export interface ClassifiedStory extends Story{quadrant:Quadrant}
export interface PriorityResult extends PriorityValue{classified:ClassifiedStory[];current:ClassifiedStory}
export interface EditorialMatrix extends HTMLElement{value:PriorityValue;readonly result:PriorityResult}
export interface PriorityChange extends PriorityResult{source:'select'|'keyboard'|'pointer'|'impact'|'effort'}
declare global{interface HTMLElementTagNameMap{'rumble-editorial-matrix':EditorialMatrix}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Classify (impact,effort) 7/2 quick, 7/8 major, 2/8 review and 2/2 minor. Move p2 to 9/10; retain title Studio notes and unchanged p1. Test p1 spoof with 999/-1 normalizes title Cover story and coordinates 10/0.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/editorial-priority-matrix/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
