# Page Number Positioner — API, state and integration contract

Place an illustrative folio on a conventional left-to-right bound page, resolving inside/outside positions from recto/verso while keeping number, vertical edge and inset independent.

## State and transition model

value page1–999, edge top/bottom, align left/center/right/outside/inside, inset2–16 percent. result odd,side,x,y; odd outside right, even outside left, inside reversed; explicit side independent of parity. folio-change sources page/edge/align/inset composed/bubbling, silent programmatic assignment. Number field commits on change, not every incomplete keystroke.

## Published element and interfaces

Import the module and mount `<rumble-page-number>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface FolioValue{page:number;edge:'top'|'bottom';align:'left'|'center'|'right'|'outside'|'inside';inset:number}
export interface FolioResult extends FolioValue{odd:boolean;side:'left'|'center'|'right';x:number;y:number}
export interface PageNumberPositioner extends HTMLElement{value:FolioValue;readonly result:FolioResult}
export interface FolioChange extends FolioResult{source:'page'|'edge'|'align'|'inset'}
declare global{interface HTMLElementTagNameMap{'rumble-page-number':PageNumberPositioner}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Default outside on page2 => left; page3 => right. page3 inside/top/inset6 => x6 y6; center => x50 regardless parity. Import page0 inset90 edge bad align bad => page1 bottom outside inset16. Browser change from even to odd and top to bottom, read resolved side and verify text updates on committed input.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
