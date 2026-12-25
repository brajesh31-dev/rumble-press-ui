# Epigraph Layout — API, state and integration contract

Preview a real semantic epigraph whose block margins, text alignment and optional generic credit line can change independently while preserving quotation content.

## State and transition model

value align left/center/right, width48–100 percent, attribution boolean, quote up to160 chars. result adds inset/endInset (width plus both insets equals100). epigraph-change sources align/width/attribution/quote, composed/bubbling; programmatic writes silent. Actual figure, blockquote and figcaption, text rendered with textContent.

## Published element and interfaces

Import the module and mount `<rumble-epigraph-layout>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface EpigraphValue{align:'left'|'center'|'right';width:number;attribution:boolean;quote:string}
export interface EpigraphResult extends EpigraphValue{inset:number;endInset:number}
export interface EpigraphLayout extends HTMLElement{value:EpigraphValue;readonly result:EpigraphResult}
export interface EpigraphChange extends EpigraphResult{source:'align'|'width'|'attribution'|'quote'}
declare global{interface HTMLElementTagNameMap{'rumble-epigraph-layout':EpigraphLayout}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

center width76 => inset12 endInset12 with attribution true and default quote 'The next impression is never quite the same.'; right width80=>inset20, left width80=>endInset20. Import width1, 200 x chars and attribution false => width48, quote160 chars, false. Browser set right, width and hide credit; quote remains unchanged.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
