# Story Deck Sorter — API, state and integration contract

Review an authored four-story editorial deck through non-destructive sorted and filtered views while preserving stable source identity.

## State and transition model

value sort editorial/title/words, section all/Design/Studio/Culture, descending boolean, selected stable story ID. result items,current null if filtered out,totalWords. deck-change sources sort/section/descending/selected composed/bubbling; programmatic assignment silent. Results copied, sorting reverses selected comparison while preserving stable tie order; filtering never mutates source.

## Published element and interfaces

Import the module and mount `<rumble-story-deck>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface DeckValue{sort:'editorial'|'title'|'words';section:'all'|'Design'|'Studio'|'Culture';descending:boolean;selected:string}
export interface Story{id:string;title:string;section:string;words:number;order:number}
export interface DeckResult extends DeckValue{items:Story[];current:Story|null;totalWords:number}
export interface StoryDeck extends HTMLElement{value:DeckValue;readonly result:DeckResult}
export interface DeckChange extends DeckResult{source:'sort'|'section'|'descending'|'selected'}
declare global{interface HTMLElementTagNameMap{'rumble-story-deck':StoryDeck}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Words sort gives IDs [s4,s2,s1,s3], default editorial still [s1,s2,s3,s4]. Words descending + Design + selected s2 => [s3,s1], current null, totalWords1970; remove filter and current ID s2 reappears. Invalid section normalizes all. Keyboard test select card, reverse sort and filter it out, read hidden-selection notice.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
