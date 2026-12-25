# Citation Marker — API, state and integration contract

Synchronize an authored article's three inline reference markers with its local notes, preserving reference identity while changing display formatting or navigating.

## State and transition model

value selected a/b/c and style letter/number (attribute marker-style). result adds index, marker and copied source record{id,label,detail}. citation-change bubbles/composed; detail.source is action discriminator selected/style/navigate, not source record, which remains accessible via element.result.source. Previous/next wraps. Programmatic assignment silent.

## Published element and interfaces

Import the module and mount `<rumble-citation-marker>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface CitationValue{selected:'a'|'b'|'c';style:'letter'|'number'}
export interface CitationResult extends CitationValue{index:number;marker:string;source:{id:string;label:string;detail:string}}
export interface CitationMarker extends HTMLElement{value:CitationValue;readonly result:CitationResult}
export interface CitationChange extends Omit<CitationResult,'source'>{source:'selected'|'style'|'navigate'}
declare global{interface HTMLElementTagNameMap{'rumble-citation-marker':CitationMarker}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Select b with letter style=>B; number=>2 with unchanged source record. Navigate +1 from c=>a. Import invalid ID evil and style ???, selected becomes a; mutate returned source.detail to changed, next result remains untouched. In browser select inline marker, switch number style and navigate, verify notes and detail synchronize.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
