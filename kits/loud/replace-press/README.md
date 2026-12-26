# Find & Replace Press

[Standalone demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/replace-press/)

A genuine editorial find-and-replace control rather than a passive highlighted example. Enter actual source text, a literal search term and replacement text. The proof highlights all current non-overlapping matches, with the next match struck in vermilion. Replace Next edits one occurrence, and Replace All commits an edit of all matches.

## Standalone runtime

The only required browser file is **component.js**, including original visual CSS, semantic fields and real text operations. No imports, images, fonts, audio, external CSS, framework or network dependency.

```html
<script type="module" src="./component.js"></script>
<form>
 <rumble-replace-press name="article" value="INK IN INK. PRINT INK."
   find="INK" replacement="PRINT"></rumble-replace-press>
</form>
```

From repository root: `npm install ./kits/loud/replace-press`. Local private development package; registry publication is separate.

## API and semantics

- `value`: actual editable/submitted text, up to 160 Unicode code points.
- `find` and `replacement`: literal text, up to 40 code points each. Empty search has no matches; empty replacement deletes selected text.
- `caseSensitive`: Boolean case matching, default false. Initial attribute is `case-sensitive`. Uses JavaScript Unicode simple case-insensitive matching when off.
- `matchCount`: actual non-overlapping literal matches. Special regular expression symbols are escaped; they are not patterns. Replacement strings are inserted literally, including dollar symbols.
- `replaceNext()`: replaces first match at or after the internal editing cursor, wrapping once if needed. Repeated replacement continues after the inserted text. `replaceAll()`: replaces all independently matched ranges at once. Both return false when disabled, no match, unchanged result or a proposed output exceeds the 160-code-point limit. Oversized operations are refused atomically.
- Native form name/form/disabled; submission is current source text only. Reset restores source, search and replacement attributes and configured sensitivity; form state restores all local parameters.

User editing dispatches composed native input/change and replace-input/replace-change (detail `{action,count,value,remaining}`). Actual Replace Next/All operations dispatch both; query configuration emits query-change with matching details without pretending the source changed. Programmatic assignments are silent. Preview uses only textContent/text nodes.

## Verification

Native labeled textarea/search/replacement controls and case checkbox expose keyboard operation. Disabled replacement actions and output length failures are explicit; count is announced. Reduced motion retains all editing functionality without proof animation. Hosted checks cover literal punctuation, case-sensitive matching, actual next/all replacement, atomic output bounds, independent instances, form values/reset/disabled, responsive widths and zero external runtime requests.
