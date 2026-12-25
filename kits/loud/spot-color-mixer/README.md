# Spot Color Mixer

Two poster-ink tins meet in a moving proportion strip and large color proof. Choose independent source inks, move the proportion slider or edit a total batch. SWAP INKS exchanges the two ingredients and complements the ratio so that the rendered blend remains invariant.

| Attribute and value key | Default | Domain |
|---|---|---|
| a | magenta | cyan, magenta, yellow, black, paper, blue |
| b | yellow | same six local swatches |
| ratio | 60 | 0–100% ink A |
| total | 100 | 1–1000 grams |

The value property reads/replaces a defensive state copy. The readonly result adds rgb, hex, hexA, hexB, massA and massB. Each amount is computed to 0.01 grams, with their sum equal to the total. The RGB output uses weighted screen channels rather than a physical subtractive model. mix-change bubbles and is composed for actual user changes; detail includes result and source. Setters and reflected attributes update state silently. Native selects, range and number fields have accessible labels; gram and hexadecimal text are explicit outputs. The ratio and sample are named shadow parts. Motion respects reduced motion and listeners are cleaned up on detach.

Verify endpoint blends, full ratio-domain mass conservation and swap invariance through the model tests. Browser tests adjust by keyboard, verify ratio and preserve the color across SWAP INKS. Do not use the rendered approximation as a calibrated physical spot-ink formula.

## Install and use

From the source root: `npm install ./kits/loud/spot-color-mixer`. Import the ES module in a browser:

```html
<script type="module" src="./component.js"></script>
<rumble-spot-mixer></rumble-spot-mixer>
```

A registry distribution is original code only; public availability depends on a successful package release. The standalone HTML preview is intentionally silent and does not connect to an API. Run `npm run check` in this folder to check syntax and model contracts.

Original Brajesh Kumar code, MIT. No external image or audio assets.
