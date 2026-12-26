# Proof Wipe

[Standalone live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/proof-wipe/)

Drag a real comparison seam across two editable versions of the same text. The vermilion revision is clipped to the exact selected percentage while the black original remains visible beyond the seam. This is direct visual proof comparison, not a decorative animation.

## Standalone use

Only **component.js** is required. Styling, original halftones, typography, behavior and native form support are embedded. No dependencies, images, external fonts, audio or network access.

```html
<script type="module" src="./component.js"></script>
<form>
  <rumble-proof-wipe name="revision" value="25"
    before="Original edition" after="Revised edition"></rumble-proof-wipe>
  <button type="reset">Reset</button>
</form>
```

From the repository root, install the private local development package using `npm install ./kits/loud/proof-wipe`. Registry publication is separate.

## API

| Property | Default | Contract |
|---|---|---|
| `value` | 48 | Integer percentage in 0–100, clamped and rounded. 0 shows the original, 100 the revision. |
| `beforeText` / `before` attribute | MAKE NOISE. IN INK. | Original text; up to 78 code points, control characters converted to spaces. |
| `afterText` / `after` attribute | MAKE NOISE! IN INK. | Revision text, same bound. |
| `disabled` | false | Reflected disabled attribute plus native form fieldset state. |
| `name` | empty | Native submission name. |
| `form` | null | Associated form. |

Dragging directly on the stage updates the percentage, as does the named standard range. The Original, Split and Revision buttons set 0, 50 or 100. The seam and clipping are derived from the same value, so no delayed visual transition can affect the output. Programmatic assignment updates silently. During a drag or range edit, `input` and `wipe-input` fire on changes; releasing the pointer or committing the range fires `change` and `wipe-change`. Shortcut actions emit both if the percentage changes. Custom events carry `{percentage}`. Native form submission is the integer as text, reset restores the declared value, and disabled forms exclude it.

## Accessibility and verification

A labeled native range provides fully keyboard-accessible Home, End, and arrow controls. Shortcut buttons have real pressed states. The range’s description also exposes both comparison texts to assistive technology. The visible status names both percentages, and motion transitions only exist when reduced motion is not requested. Before/after text uses textContent, never untrusted markup.

Hosted browser checks cover the actual seam and clip state, keyboard shortcuts, physical drag, separately configured text, integer normalization, native form reset/disabled, independent instances, responsive widths, and zero external runtime requests.
