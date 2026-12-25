# Drying Rack Timer — API, state and integration contract

Monitor three illustrative independent drying slots and verify that pauses do not become elapsed production time.

## State and transition model

value contains slots and selected; fixed slot names, durations 5–120 seconds, remaining and running/paused/done state. rack-change covers select/start/pause/reset/duration/complete; routine ticks are not individual change events. Disconnection pauses active slots and clears the interval.

## Published element and interfaces

Import the module and mount `<rumble-drying-rack>`; see [installation](INSTALLATION.md). The actual declarations from the reviewed source define the supported typed contract:

```ts
export interface RackSlot{name:string;duration:number;remaining:number;status:'running'|'paused'|'done'}
export interface RackValue{slots:[RackSlot,RackSlot,RackSlot];selected:number}
export interface DryingRack extends HTMLElement{value:RackValue}
export interface RackChange extends RackValue{source:'select'|'start'|'pause'|'reset'|'duration'|'complete'}
declare global{interface HTMLElementTagNameMap{'rumble-drying-rack':DryingRack}}
```


## Hosting and lifecycle expectations

Treat values and event detail as component-local state. The host can consume documented events in its own form or view; do not infer remote persistence or production equipment control from the example. When handling user input, read the documented resulting value rather than inferring state from a transition or an illustrated region. Run the independent-instance scenario and verify teardown/reconnect in the host where appropriate.

## Boundary scenario

Start the first and second slots; tick four seconds and expect remaining 11,16,25 with the third paused. In a fresh model test, first starts then ticks three, pauses at 12 and stays 12 after ten seconds; resume, tick 120 to done, then restart to 15.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/drying-rack-timer/index.html) · [Troubleshooting](TROUBLESHOOTING.md)
