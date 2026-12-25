# Binding Margin Planner — API, state and integration contract

Use for a facing-page editorial diagram that distinguishes symmetric content dimensions from physical gutter orientation.

## State and transition model

value has width,height,gutter,outer,top,bottom,binding; width80..320,height80..350mm, margins adaptive lower2 and remaining; minimum content4. result contentW/H and left/right physical margin mappings. margin-change sources width/height/gutter/outer/top/bottom/binding/reset; setters silent.

## Published element and interfaces

Import the module and mount `<rumble-binding-margin>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface MarginValue{width:number;height:number;gutter:number;outer:number;top:number;bottom:number;binding:'left'|'right'}
export interface PageMargins{left:number;right:number}
export interface MarginResult extends MarginValue{contentW:number;contentH:number;left:PageMargins;right:PageMargins}
export interface BindingPlanner extends HTMLElement{value:MarginValue;readonly result:MarginResult}
export interface MarginChange extends MarginResult{source:'width'|'height'|'gutter'|'outer'|'top'|'bottom'|'binding'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-binding-margin':BindingPlanner}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

At defaults width148,gutter18,outer12 => contentW118. Left page {left12,right18}, right page {left18,right12}. Change binding right: mappings swap exactly, contentW unchanged. Extreme margins at width80 must retain contentW>=4.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/binding-margin-planner/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
