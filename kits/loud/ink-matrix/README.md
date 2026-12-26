# Ink Matrix

[Standalone demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/ink-matrix/)

A functional pixel stamp editor: the left physical five-by-five ink plate has 25 independently toggleable bits; the right five-by-five printed proof mirrors the actual values. Rotate the bitmap clockwise, invert every bit, or clear it. The stamped cell motion is driven by state; it never fabricates a bit.

## Standalone runtime

Copy **component.js** only. Its shadow markup, original CSS, pixel graphics, behavior and form association are included with no dependencies, imports, image files, external font, audio or network requests.

```html
<script type="module" src="./component.js"></script>
<form>
 <rumble-ink-matrix name="stamp" value="0010001100111110010000100">
 </rumble-ink-matrix>
</form>
```

Local development package: `npm install ./kits/loud/ink-matrix` from source root. Public registry publication is separate.

## API and state

- `value` is exactly 25 binary characters in row-major order. 1 is inked and 0 is clear. On assignment, missing and non-1 positions become zero; excess characters are ignored. Reset restores the declared value or default pattern.
- `inked` is the actual population count, 0–25.
- `toggle(index)` flips a zero-based cell, returning false if disabled or invalid.
- `rotate()` moves every coordinate clockwise, `invert()` flips all bits, and `clear()` zeroes the matrix. Operations return false if disabled or no actual change.
- `name`, `disabled` and `form` provide native form participation. The value is submitted as the exact binary string; disabled controls do not submit.

Actual user or method changes dispatch composed/bubbling input/change and matrix-change with `{action,index,value,inked}`; index is -1 for whole-matrix operations. Programmatic value assignments do not dispatch change. Browser form-state restoration restores the bitmap.

## Accessibility and behavior testing

All cells are native aria-pressed buttons with row/column names; roving tab focus prevents 25 sequential tab stops. Arrow keys move along the actual grid; Home/End select row endpoints, Control+Home/End select whole-grid endpoints; Space or Enter toggles the focused bit. Explicit count is announced. Reduced motion removes cell action effects while retaining state. Hosted browser regression checks bit toggles, orientation, inversion, clear, form/multiple instance/disabled/reset semantics, no external runtime resources, and mobile widths.
