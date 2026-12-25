# Pagination Marker — API, state and integration contract

Navigate an independent local bounded page range using real neighboring page buttons, endpoints and inert ellipses without fetching any data.

## State and transition model

value count1–250,page clamps1..count,siblings0–2. result markers array numbers and gap strings,hasPrevious/hasNext. Endpoints/current always appear, missing single page rendered as actual number, larger skipped ranges represented by inert gaps; previous/next disabled at endpoints. page-change sources marker/previous/next/count/page/siblings, composed+bubbling; programmatic assignment silent.

## Published element and interfaces

Import the module and mount `<rumble-pagination-marker>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface PaginationValue{count:number;page:number;siblings:number}
export interface PaginationResult extends PaginationValue{markers:(number|string)[];hasPrevious:boolean;hasNext:boolean}
export interface PaginationMarker extends HTMLElement{value:PaginationValue;readonly result:PaginationResult}
export interface PaginationChange extends PaginationResult{source:'marker'|'previous'|'next'|'count'|'page'|'siblings'}
declare global{interface HTMLElementTagNameMap{'rumble-pagination-marker':PaginationMarker}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

count25,page12,siblings1 => [1,'gap-1-11',11,12,13,'gap-13-25',25]. count5,page3,siblings0 => [1,2,3,4,5]. count1,page4 hasNext false. Import count3,page100,siblings9 => count3,page3,siblings2. Browser select middle page then reduce count below current; confirm clamped aria-current and disabled Next.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
