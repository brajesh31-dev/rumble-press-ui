# Case Flip

[Open the standalone live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/case-flip/)

A printed typography switchboard whose moving letterform is the actual converted string. Select a real native radio choice and the paper flips between upper, lower, title and sentence transformations. The result text and submitted form value are computed immediately; animation never gates the operation.

## Standalone use

**component.js** is the complete required browser runtime. Its inline CSS and original typography require no images, fonts, external style sheets, other modules, audio, libraries or network resources. The public package is not yet published.

```html
<script type="module" src="./component.js"></script>
<form id="article">
  <rumble-case-flip name="headline" source="print loud" mode="title"></rumble-case-flip>
  <button type="reset">Reset form</button>
</form>
```

Local development package from the repository root:

```sh
npm install ./kits/loud/case-flip
```

## API

| Property | Default | Contract |
|---|---|---|
| `source` | `print loud. ink bites!` | Editable original source, capped at 120 Unicode code points; control characters become spaces. |
| `mode` | `upper` | `upper`, `lower`, `title` or `sentence`; invalid values use uppercase. |
| `value` | generated | Read-only converted string and native submitted form value. |
| `disabled` | false | Reflected disabled state and fieldset inheritance. |
| `name` | empty | Native submission field name. |
| `form` | null | Associated HTML form. |

Uppercase and lowercase use standard JavaScript Unicode case mapping, which can expand a code point (for example, ß becomes SS). Title mode lowercases first and uppercases the first letter of each whitespace-delimited word; initial punctuation is retained. Sentence mode uppercases the first letter after the beginning of the text or punctuation .?! while preserving punctuation and whitespace. These deterministic modes are general-purpose typographic transformations, not language-aware editorial style rules.

User text changes dispatch bubbling/composed `input`; a committed field edit additionally emits `change`. Choosing another mode or resetting emits both events if state changes. The custom event `case-change` gives `{source,mode,value}`. Programmatic property updates render silently. Reset restores declared attributes. Native form state restoration stores the source/mode as a separate JSON state and submits only the converted string. Disabled forms exclude the value.

## Accessibility and test contract

The labeled native radio inputs share a group inside the shadow root and support standard arrow navigation. The output updates as a polite live region. Focus remains on the chosen radio or text field. Reduced motion suppresses the paper's flip animation while preserving the actual conversion. Input is rendered only using text content, not interpreted as HTML.

Hosted browser regression covers actual case transforms and visible output, keyboard navigation, form value, reset/disabled, independent instances and mobile/reduced-motion operation.
