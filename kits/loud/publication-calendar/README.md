# Publication Calendar

A Monday-first calendar and oversized press date ticket show a selected local publication date. Navigate months using explicit buttons, or navigate actual Gregorian days via keyboard arrows. The month length handles leap years including the 2100 century exception. Month changes preserve the day where possible and clamp to the last valid day otherwise.

Attributes year (2000–2100, default 2026), month (1–12, default 12), and day (valid day of month, default 25) can initialize the calendar. The value property returns or replaces independent state. The readonly result includes the Monday-first start offset, day count and ISO calendar date (YYYY-MM-DD). date-change bubbles and is composed for changed user inputs; detail includes result and source. Programmatic assignments are silent.

Native day buttons have pressed state and explicit labels; arrow keys move by day or week and cross month/year boundaries. Focus is restored across rebuilt grids, and navigation stops at calendar domain limits. The month/date/weekday text is redundant visual feedback. The calendar shadow part is available; listeners clean up on detach. Model tests verify leap years, day and month boundaries and ISO format. Browser tests change month, select a day, traverse by keyboard and reset.

The default is an illustrative fixed publication date, not the current local clock; the component does not schedule calendar events or update an external service.

## Install and use

From the source root, `npm install ./kits/loud/publication-calendar`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-publication-calendar></rumble-publication-calendar>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
