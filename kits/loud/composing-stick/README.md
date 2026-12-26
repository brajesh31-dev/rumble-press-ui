# Composing Stick

[Open the standalone live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/composing-stick/)

A small letterpress typesetting control. Insert real glyphs into a bounded twelve-sort composing stick; the physical glyph cells seat in place, the brass caret travels with the insertion range, and **STRIKE!** saves a separate printed proof. Subsequent editing does not modify the last proof until striking again. Every visible movement follows actual application state.

## Standalone use

The only required browser runtime is **component.js**. It contains original HTML, CSS, typography and interaction code; no assets, modules, network calls, fonts, audio or framework dependencies. The public package is not yet published.

```html
<script type="module" src="./component.js"></script>
<form id="press">
  <rumble-composing-stick name="headline" value="TYPE"></rumble-composing-stick>
  <button type="reset">Reset form</button>
</form>
```

Local development package from the repository root:

```sh
npm install ./kits/loud/composing-stick
```

## API

| Property | Default | Contract |
|---|---|---|
| `value` | `RUMBLE` | Current composition, capped at 12 Unicode code points. Control characters become spaces. Writing the property resets caret to the end. |
| `cursor` | end of composition | Zero-based insertion boundary, clamped to 0–length. |
| `proof` | empty string | Last successfully struck proof. Read-only; subsequent composition edits do not alter it. |
| `disabled` | false | Reflected attribute and native fieldset disabled state. |
| `name` | empty | Native form field name. |
| `form` | null | Associated form, if any. |

`insert(text)` inserts as many code points as capacity permits at the caret. `backspace()` removes the preceding code point. Both return false if disabled or unable to change. `imprint()` commits the current non-empty text to proof and returns true. Programmatic `value` assignments do not emit user-change events.

On successful content changes, the component emits bubbling/composed `input`, `change`, and `composition-change` (detail `{value,cursor}`). Moving the insertion slider emits `cursor-change` (detail `{cursor}`). A strike emits `imprint` (detail `{text}`). The form value is the editable composition, not the proof. Native form reset restores the declared value and clears the printed proof. Browser form state restore restores the current composition.

## Accessibility and test contract

The native insertion range supports arrows, Home and End. The text field accepts Enter as an insertion shortcut, or use the named Insert button. The backspace, clear and strike buttons have actual disabled states. A polite update exposes the number of occupied sorts; the last proof is announced separately. Letter seating is removed by reduced-motion preference. Focus remains in the native controls.

The visual cells represent Unicode code points rather than grapheme clusters. This makes capacity deterministic; a composite emoji may occupy more than one slot. No arbitrary HTML is inserted from user content.

Hosted browser regression exercises insertion in the middle, backspace, proof immutability, capacity, native form value, reset, disabled and reduced-motion settings at wide and mobile widths. The component is independent of every sibling.
