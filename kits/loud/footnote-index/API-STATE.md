# Footnote Index — API, state and integration contract

Use to synchronize local inline references with an editable note index whose displayed numbering changes while stable editor identity does not.

## State and transition model

value={notes,selected}; notes up to8, IDs n1..n9999, text<=100, unique IDs/nonempty. result entries with one-based number, active0 if empty. footnote-change select/up/down/remove/insert, setters silent. Remove assigns adjacent surviving selection; indices are contiguous.

## Published element and interfaces

Import the module and mount `<rumble-footnote-index>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface Footnote{id:string;text:string}
export interface FootnoteValue{notes:Footnote[];selected:string|null}
export interface FootnoteResult extends FootnoteValue{entries:Array<Footnote & {number:number}>;active:number}
export interface FootnoteIndex extends HTMLElement{value:FootnoteValue;readonly result:FootnoteResult}
export interface FootnoteChange extends FootnoteResult{source:'select'|'up'|'down'|'remove'|'insert'}
declare global{interface HTMLElementTagNameMap{'rumble-footnote-index':FootnoteIndex}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Select n2 and shift up: first entry id n2, number1; selected n2; second id n1. Insert 'New proof note': active4. Remove it: active3 and entry numbers[1,2,3]. Invalid ID __proto__ and blank text excluded.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/footnote-index/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
