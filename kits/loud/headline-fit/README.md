# Headline Fit

An editable local print headline is measured using the browser canvas text metrics at weight 900 Arial/sans-serif. Choose target width and maximum font size independently. Manual mode retains the requested maximum size. Auto Fit finds the largest whole-pixel size at or below the maximum which fits the chosen target width, down to a 12px minimum. If no allowed size fits, overflow stays explicitly visible.

The text attribute accepts up to 48 characters, width accepts 100–300 px, max 18–48 px, and auto true/false. The value property returns or replaces defensive state. The readonly result adds actual selected size, measured pixel width, fits and overflow. headline-change bubbles and is composed for actual changed user inputs, with result and source. Programmatic assignment is silent.

Native text and range inputs have explicit labels and paired numeric outputs. Auto Fit is a pressed-state native button, the warning is textual and not only colored. The proof shadow part exposes layout; reduced-motion disables font-size transition, and event listeners clean up on detach. Text is rendered via textContent; no remote font service or HTML input is used. Model tests use an injected deterministic measurement function to verify max-fitting, impossible cases and bounds. Hosted browser tests use actual document canvas metrics to verify overflow, fit and safe local text.

The rendered frame follows target width subject to container size; very narrow embedding may clip the visual proof even though the result remains a measurement against the chosen target. Platform font metrics can vary.

## Install and use

From the source root, `npm install ./kits/loud/headline-fit`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-headline-fit></rumble-headline-fit>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
