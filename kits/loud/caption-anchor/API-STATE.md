# Caption Anchor — API, state and integration contract

Use to demonstrate stable figure anchoring and geometry-based caption placement independently from content fit; record overflow to help host layout decisions.

## State and transition model

value={anchor,align,gap,text}, anchor four sides, align start/center/end, gap0..16, text<=65. result picture/caption rectangles and overflow. caption-change anchor/align/gap/text; setters silent. Local frame120×84.

## Published element and interfaces

Import the module and mount `<rumble-caption-anchor>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface CaptionValue{anchor:'top'|'bottom'|'left'|'right';align:'start'|'center'|'end';gap:number;text:string}
export interface Rectangle{x:number;y:number;w:number;h:number}
export interface CaptionResult extends CaptionValue{picture:Rectangle;caption:Rectangle;overflow:boolean}
export interface CaptionAnchor extends HTMLElement{value:CaptionValue;readonly result:CaptionResult}
export interface CaptionChange extends CaptionResult{source:'anchor'|'align'|'gap'|'text'}
declare global{interface HTMLElementTagNameMap{'rumble-caption-anchor':CaptionAnchor}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

For each side top/bottom/left/right set gap4; corresponding rectangle edges remain4 apart. Bottom start vs end alignment differs x by12. anchor left,gap16 yields overflow=true; 100-character text truncates to65.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/caption-anchor/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
