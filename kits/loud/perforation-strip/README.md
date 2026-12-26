# Perforation Strip

[Standalone live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/perforation-strip/)

A small inventory-control primitive styled as physical proof tickets. Activating a numbered ticket tears it out of the strip and removes its ID from the actual submitted remaining list. The serial stub stays visible. Undo reattaches the last removed ticket; Restore returns all tickets. The tear is reversible and browser-local.

## Standalone use

Copy just **component.js** into a served project. The ticket silhouettes, perforations, print texture and state choreography are embedded in the same ES module. No imports, external assets, network, audio or frameworks.

```html
<script type="module" src="./component.js"></script>
<form>
  <rumble-perforation-strip name="remaining" prefix="INK" count="6">
  </rumble-perforation-strip>
  <button type="reset">Reset</button>
</form>
```

From the repository root: `npm install ./kits/loud/perforation-strip`. This is a local private development manifest, not a published registry package.

## API

| Property | Default | Contract |
|---|---|---|
| `prefix` | RP | Uppercase 1–4 ASCII alphanumeric serial prefix. Invalid or empty input falls back to RP. Reflects attribute. |
| `count` | 6 | Integer 1–8. Reflects attribute. Changing count or prefix starts a fresh strip. |
| `value` | all IDs | Fresh array of remaining serial IDs in original order. Assigning an array retains valid supplied IDs only; other IDs become torn in canonical order. |
| `torn` | [] | Fresh read-only array of removed IDs in removal history. |
| `disabled` | false | Native form disable and Boolean attribute. |
| `name` | empty | Submission field name. |
| `form` | null | Associated form. |

`tear(id)` commits one present ticket, `undo()` restores the most recently torn ticket, and `restore()` returns all tickets. Each returns false on disabled/no-op. A valid state mutation emits `input`, `change` and a composed/bubbling `strip-change` carrying `{action,id,remaining,torn}`. Programmatic value assignment does not emit user events. Form value is JSON text for the remaining ordered IDs; reset restores all tickets, and state restoration preserves removal history. Disabled fields are excluded.

## Accessibility and verification

Each ticket is a native labeled button with its serial. A removed ticket is actually disabled, and keyboard focus advances to another remaining ticket or Undo. Undo and Restore expose native disabled states. Visible status reports count and removal status. Reduced motion removes paper departure/return effects without changing any inventory semantics.

Hosted checks exercise real removal and LIFO undo, restoring all IDs, keyboard, programmatic prefix/count configuration, independent instances, JSON native form/reset/disabled, mobile overflow, motion preference, and zero external runtime requests.
