# Ink Coverage Proof

A Rumble Press original preflight interaction. Four separate halftone plates collide in a real process-color proof. Adjust cyan, magenta, yellow and black individually, see the aggregated ink coverage, and proportionally fit the channels to a configurable ink limit. The preview is expressive, not a calibrated color-management system.

## Install

```shell
npm install ./kits/loud/ink-coverage-proof
```

```html
<script type="module" src="./component.js"></script>
<rumble-ink-coverage ink-limit="280"></rumble-ink-coverage>
```

## Contract

- `ink-limit`: configurable total ink percentage from 100 to 400.
- `value`: independent integer CMYK channels, each bounded 0–100. The getter returns a copy and the setter updates visual state.
- `limit`: numeric property reflected to the attribute.
- `fit()`: proportionally scales the plates when total coverage exceeds limit. It never increases a channel and leaves compliant values untouched.
- `coverage-change`: bubbles and composes event detail with all four channels, total, limit, excess, status and interaction source.
- Shadow parts `proof` and `controls` support consumer styling.

Native labeled range inputs provide a keyboard alternative. Numeric limit changes submit through the standard input interaction. The status is text, not color alone. Reduced-motion preference removes proof and meter transitions.

## Test

`npm run check` in the package checks JavaScript and tests the exact model for clamping, thresholds, and proportional fitting. Browser tests should verify each native input, warning changes, fit action, instance isolation and interaction at narrow widths.

Original visual work, MIT licensed. No audio, networking, dependencies or calibrated production-color claim.
