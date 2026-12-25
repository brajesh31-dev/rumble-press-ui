# Drying Rack Timer

Three local demonstration rack slots maintain independent countdown states. Select a slot, choose duration between 5 and 120 seconds while paused, and Start, Pause or Reset it. Other active slots continue independently. Reaching zero records done state; Start from done resets the selected slot duration. A visual meter shows selected slot completion.

The value property reads or replaces a defensive {slots, selected}, preserving the three built-in slot identities and independently bounded duration/remaining/status. Selected is zero-based (0–2). There are no required attributes. rack-change bubbles and is composed on actual user state changes and when any running slot reaches zero. Detail includes all slot state and source; routine count ticks update directly without dispatching excessive events. Browser runtime measures elapsed monotonic time, with separate per-slot fractional accumulators. A disconnect clears the interval, pauses running slots, and does not dispatch synthetic events; reconnect does not count detached wall time.

The native slot buttons expose name, status and remaining seconds; duration controls, action availability and meter values are accessible. Text status is read without color dependency. Meter animation respects reduced motion and event handlers are removed on detach. Model tests cover independent slots, pause/resume/restart and duration guards. Hosted browser verifies actual elapsed seconds, independent paused slot, pause and reset. No audio or external reminders; this is a demonstration timer, not calibrated industrial drying equipment.

## Install and use

From the source root, `npm install ./kits/loud/drying-rack-timer`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-drying-rack></rumble-drying-rack>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
