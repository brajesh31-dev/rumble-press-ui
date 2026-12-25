# Issue Number Selector

Compose a structured original editorial edition identifier. Year ranges 2000–2099; the four seasons form an ordered cycle; issue number is independently bounded 1–99 and padded to two digits. Next and previous season actions roll through the year boundary while preserving issue number. At the beginning and end of the supported year interval, further backward/forward movement is disabled and the model itself preserves bounded state. Full format displays year, season and number; short format displays two-digit year, season code and padded number.

The year, season, issue and format attributes initialize independent per-instance state. The value property reads/replaces normalized values; result adds identifier and padded issue string. issue-change is composed and bubbles for genuine user actions, with the changed field or season-step source. Programmatic updates remain silent. Numeric fields commit on change to avoid interrupting temporary input edits. All identifiers are local illustrative metadata; no real publication record is created or claimed.

Labeled native numeric and season controls support keyboard interaction. Named season navigation buttons expose disabled endpoints; the format toggle exposes pressed state. The visible stamp and explicit output report the same structured edition. Tests verify both output formats, year rollover, independent issue number and bounded endpoints. Hosted checks advance Winter to Spring of the next year and toggle short ID. This component does not publish an issue or enforce a real editorial calendar.

## Install locally

From the source root, `npm install ./kits/loud/issue-number-selector`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-issue-number></rumble-issue-number>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
