# Check Digit Stamp

[Standalone demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/check-digit-stamp/)

A press-proof code input with a real calculated check digit. The eight numeric typeset wheels and last stamped digit are genuine state, not a decorative checksum label. Enter the body and claimed digit or activate the calculated stamp. The form accepts the concatenated code only when it passes the arithmetic check.

## Algorithm

For this local illustrative proof-code convention, multiply the eight body digits by alternating weights 3, 1, 3, 1, 3, 1, 3, 1 from the left. The final digit is `(10 - sum % 10) % 10`. Example: 12345678 has weighted sum 68; the check digit is 2, producing 123456782. A missing eight-digit body or a different claim fails validation. This is error checking for a fictional local identifier, not a cryptographic integrity proof, real supply-chain barcode standard, or payment validation.

## Use

Only `component.js` is required by the browser: inline CSS, original artwork, native custom element and calculation logic, zero dependencies, no external runtime media or network.

```html
<script type="module" src="./component.js"></script>
<form>
  <rumble-check-digit-stamp name="proof" body="12345678"
    check-digit="2"></rumble-check-digit-stamp>
</form>
```

Local development installation from the repository root: `npm install ./kits/loud/check-digit-stamp`. Public registry distribution is separate.

## API

- `body` (attribute same name): first eight ASCII digits, default 12345678.
- `claimed` (attribute `check-digit`): one digit, default 2.
- `expected` (readonly): calculated check digit string, or null until the body contains eight digits.
- `valid` (readonly): expected and claimed match.
- `value`: valid nine-digit code string or empty; setting a value splits sanitized input into eight body digits and one claim.
- `stamp()`: fills calculated digit if available and different; returns false when disabled or no valid calculation/change.
- Native form properties: name, form, disabled, willValidate, validity, validationMessage, checkValidity(), reportValidity().

User input dispatches composed input and check-input; committing edits adds change/check-change. The custom detail is `{body,claimed,expected,valid,value}`. Stamp produces both events on an actual change. Programmatic writes are silent. Native form submission excludes invalid or disabled codes; reset reverts to declared attributes. Form restoration saves body and claim independently.

## Browser QA

Native numeric-inputmode text fields preserve leading zeroes. The status uses explicit CHECKED / MISMATCH / INCOMPLETE text and form validity targets the incorrect input. The stamp animates only after a real corrected claim; reduced motion preserves all behavior. Hosted browser tests check calculation, invalidity, stamping, leading zero preservation, form reset/disabled, independent instances, and no external runtime files at 1000, 390 and 320 pixels.
