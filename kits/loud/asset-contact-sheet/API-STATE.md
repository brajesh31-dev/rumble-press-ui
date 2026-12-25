# Asset Contact Sheet — API, state and integration contract

Filter and sort six authored geometric example previews while retaining selected stable asset identity.

## State and transition model

value query max30, kind all/poster/type/layout, order original/title, selected known ID (default a1). result matches and current. asset-change reports actual changed inputs; programmatic assignment silent. Filtering hidden selection does not reset current.

## Published element and interfaces

Import the module and mount `<rumble-asset-contact>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Asset{id:string;title:string;kind:'poster'|'type'|'layout';color:string}
export interface AssetValue{query:string;kind:'all'|'poster'|'type'|'layout';order:'original'|'title';selected:string}
export interface AssetResult extends AssetValue{matches:Asset[];current:Asset}
export interface AssetContact extends HTMLElement{value:AssetValue;readonly result:AssetResult}
export interface AssetChange extends AssetResult{source:'query'|'kind'|'order'|'select'}
declare global{interface HTMLElementTagNameMap{'rumble-asset-contact':AssetContact}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Layout with title order => [a5,a3]; layout+panel query => [a3]; poster+panel => no matches. Select a2 then filter poster retains current a2 while absent from matches. Bad state normalizes empty/all/original/a1 and six asset titles unique.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/asset-contact-sheet/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
