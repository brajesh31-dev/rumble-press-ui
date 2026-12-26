# Proof Reel

[Standalone demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/proof-reel/)

A genuine editing-history primitive, visualized as moving paper proof strips. The editable draft and committed proof are separate. Commit creates a new snapshot, Undo and Redo navigate real history, and committing after Undo replaces the abandoned future branch. A reel holds up to eight snapshots; the oldest is removed when it reaches capacity. No remote persistence or external approval occurs.

## Use

Copy **component.js** only. Its markup, CSS, paper textures, original motion and form behavior are self-contained: no imports, images, audio, external fonts or network dependencies.

```html
<script type="module" src="./component.js"></script>
<form>
  <rumble-proof-reel name="headline" value="PRINT LOUD"></rumble-proof-reel>
</form>
```

Local development from source: `npm install ./kits/loud/proof-reel`. No published registry package yet.

## API

- `value`: committed snapshot text (up to 80 Unicode code points). Assigning it starts a fresh one-entry reel. The value attribute sets the baseline.
- `draft`: editable text; setting it does not modify history or form value.
- `history`: fresh readonly array of committed snapshots, oldest first; `index` is the zero-based current snapshot.
- `commit(text?)`: commits supplied text or draft, removes any redo branch, appends snapshot, caps history to eight.
- `undo()`, `redo()`, `select(index)`: move among actual revisions, restoring the selected text into draft. Unsaved edits are replaced when navigating history.
- `discard()`: restores draft to committed value without changing history. Each action returns true only when it performs an enabled operation.
- `disabled`, `name`, `form`: native form participation.

For actual committed changes, emits composed input/change and reel-change with `{action,value,history,index}`. Draft edits do not dispatch host change or modify submission. Programmatic writes render silently. Form reset restores the declared single-entry baseline; stored form state preserves valid committed snapshots and their selected index. Disabled forms omit the value.

## Browser QA

Named native buttons and revision labels represent real snapshot IDs; current state uses aria-current. The visible paper movement is tied to committed navigation, and the status exposes uncommitted drafts. Enter commits via the text field. Reduced motion removes the visual transition. Hosted tests validate draft isolation, branch truncation, redo/undo, bounded history, native form data/reset/disabled, responsive widths and no external dependency.
