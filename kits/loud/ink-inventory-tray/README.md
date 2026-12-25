# Ink Inventory Tray

Four original visual ink reservoirs represent independent normalized inventory units. Select cyan, magenta, yellow or black and use/add the chosen batch. Each quantity remains within 0–100; other reservoirs stay unchanged. A common low-stock threshold marks quantities at or below the chosen limit, with an exact total and count of low reservoirs.

Attributes threshold (0–100, default 25), batch (1–25, default 5) and selected (c/m/y/k, default c) initialize the controls. The value property returns or replaces {quantities, threshold, selected, batch}; quantities are ordered C/M/Y/K. The result adds independent labeled records, total, low ID list and currently selected record. inventory-change bubbles and is composed for actual user changes, with result and source. Programmatic updates are silent.

Native reservoir buttons expose names, exact amounts, low state and pressed selection. Native numeric inputs and labeled Add/Use buttons support keyboard. Text threshold/classification is not dependent on color. The tray is a named shadow part, fill animation respects reduced motion, listeners clean up on disconnect. Model tests verify isolated changes, inclusive threshold, total bounds and sanitization. Browser checks select yellow, adjust batch, use to reach low classification and add back.

This is a local demonstration inventory model, not a calibrated container measurement or actual stock-management service.

## Install and use

From the source root, `npm install ./kits/loud/ink-inventory-tray`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-ink-inventory></rumble-ink-inventory>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
