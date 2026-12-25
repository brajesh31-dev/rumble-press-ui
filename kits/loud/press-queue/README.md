# Press Queue

A Rumble Press original job-ticket queue with meaningful reorderable local state. Each print job has an identity, label and queued/printing/done status. The next eligible queued ticket can start, only one ticket prints at a time, and finishing it leaves an inspectable completed ticket. Drag-to-reorder and explicit arrow controls operate only on waiting tickets, protecting in-progress and completed order.

## Install

```bash
npm install ./kits/loud/press-queue
```

```html
<script type="module" src="./component.js"></script>
<rumble-press-queue></rumble-press-queue>
```

## API

- `value`: copy/assign an array of up to 24 jobs, each with unique id, text label and status; invalid states are normalized.
- `start()`: select the first waiting job as printing only when the press is idle.
- `complete()`: complete the single active job.
- `reset()`: preserve order and identities but return all states to queued.
- `move(id,direction)`: move a queued ticket to neighboring eligible position.
- `queue-change`: bubbling/composed event detail containing copied jobs and meaningful transition source.
- `queue` styling part exposes the ticket list.

Labels are assigned as text, never injected markup. The visual queue is local, fictional and does not control a real printer. Native arrow controls provide a keyboard alternative to dragging. Buttons reflect valid transitions, status is readable as text, and focus is restored after reorder where possible. Reduced motion removes ticket transitions.

Model tests cover identity and single-active normalization, reorder restrictions, start/complete/reset lifecycle. Hosted browser checks must drive actual reorder and lifecycle interactions. Original MIT code, no sound or remote requests.
