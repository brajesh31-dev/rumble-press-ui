# Hanging Indent — API, state and integration contract

Compare first-line and continuation offsets of a real logical CSS paragraph using negative text-indent and selectable layout edge.

## State and transition model

value margin0–56 CSS px,hang0–32,align left/right. result first=margin-hang,continuation=margin,outside first<0,edge start/end. indent-change sources margin/hang/align; programmatic changes silent. Right mode reverses sample direction; affects entire first line unlike punctuation-only optical margin.

## Published element and interfaces

Import the module and mount `<rumble-hanging-indent>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface IndentValue{margin:number;hang:number;align:'left'|'right'}
export interface IndentResult extends IndentValue{first:number;continuation:number;outside:boolean;edge:'start'|'end'}
export interface HangingIndent extends HTMLElement{value:IndentValue;readonly result:IndentResult}
export interface IndentChange extends IndentResult{source:'margin'|'hang'|'align'}
declare global{interface HTMLElementTagNameMap{'rumble-hanging-indent':HangingIndent}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

margin24 hang18 left => first6 continuation24 outside false edge start. margin4 hang20 right=>first -16 outside true edge end. Inputs margin100 hang-8 align bad=>56,0,left. Verify browser negative indentation and side change separately.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/hanging-indent/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
