# Pagination Marker

A true bounded pagination control computes visible page markers from total count, current page and an independent neighbor setting. Endpoints and the selected page always appear. Zero, one or two neighboring pages are shown around the selected page. When skipped ranges contain exactly one missing page, the real missing page is displayed rather than an ellipsis. Larger gaps use an inert textual ellipsis that cannot be mistaken for a fake page action. Previous and next move one page and disable at endpoints. The total is bounded to 1–250 and current page clamps when count changes.

The count, page and siblings attributes initialize state. value returns/replaces normalized configuration; result includes visible number/gap markers and hasPrevious/hasNext. page-change bubbles and is composed with actual user change source. Programmatic writes remain silent. Numeric fields commit on change; the native neighbor slider adjusts immediately. Page selection remains local, so a consuming system may listen to the event and load corresponding content without the demo making requests.

The semantic navigation has an accessible name, native page buttons have explicit names and the current page exposes aria-current=page. Gap markers are noninteractive. Focus remains on a selected marker after redraw where a corresponding page remains visible. Native controls and visible focus support keyboard use. Tests verify marker algorithm and true gap behavior, single missing pages, boundary state and clamp. Hosted verification selects a middle page and reduces total count, checking the actual resulting page and disabled next control. This is a navigation component, not a data-fetching service.

## Install locally

From the source root, `npm install ./kits/loud/pagination-marker`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-pagination-marker></rumble-pagination-marker>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
