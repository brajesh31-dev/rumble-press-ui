# Issue Number Selector — API, state and integration contract

Compose a fictional local editorial edition identity from bounded year, ordered season and independent issue number, with full or abbreviated presentation.

## State and transition model

value year2000–2099,season Spring/Summer/Autumn/Winter,issue1–99,format full/short. result identifier and two-digit pad; season steps cross year boundaries preserving issue number and stop at extreme year/season. issue-change sources year/season/issue/season-step/format, composed+bubbling; programmatic assignment silent. Numeric fields commit on change.

## Published element and interfaces

Import the module and mount `<rumble-issue-number>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface IssueValue{year:number;season:'Spring'|'Summer'|'Autumn'|'Winter';issue:number;format:'full'|'short'}
export interface IssueResult extends IssueValue{identifier:string;pad:string}
export interface IssueNumber extends HTMLElement{value:IssueValue;readonly result:IssueResult}
export interface IssueChange extends IssueResult{source:'year'|'season'|'issue'|'season-step'|'format'}
declare global{interface HTMLElementTagNameMap{'rumble-issue-number':IssueNumber}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

year2025 Spring issue3 full => 2025 / SPRING / NO. 03; short => 25-SP-03. Shift 2026 Winter issue3 +1 => 2027 Spring issue3 full. Shift 2026 Spring -1 => year2025; 2099 Winter +1 retains Winter. Import year1000 issue200 season ??? =>2000,99,Winter,full. Browser advance winter then toggle short, confirm unchanged issue identity.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html) · [Troubleshooting](TROUBLESHOOTING.md)
