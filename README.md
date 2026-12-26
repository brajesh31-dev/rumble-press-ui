# Rumble Press UI

**Make noise in ink.** A print-inspired collection of independently reusable native web components with expressive letterpress motion, high-contrast color, halftone collision and direct feedback.

[![Component index](https://img.shields.io/badge/target-94%20controls-eb2246)](#component-index) · [Live Rumble Press gallery](https://brajesh31-dev.github.io/rumble-press-ui/) · [Braj Studio UI source catalog](https://github.com/brajesh31-dev/braj-studio-ui) · [Security policy](SECURITY.md)

> Source preview: all 94 target controls exist in source, but the production documentation, security, hosted final verification and v1.0.0 publication are still pending. It includes all 24 recovered Rumble Press controls and seventy original additions: registration, CMYK coverage, signature imposition, crop window, bleed, grain direction, sheet nesting, fold route, dot gain curve, press queue, ink density gauge, spot color mixer, knockout proof, halftone screen, proof approval, print run counter, color separation viewer, page creep estimator, die-cut outline, binding margin planner, letterpress kerning bench, column grid composer, type scale composer, footnote index, page map, baseline grid, publication calendar, caption anchor, swatch ledger, editorial priority matrix, proof checklist, drying rack timer, trapping inspector, sheet stock selector, registration grid, plate rotation lock, ink inventory tray, annotation pinboard, headline fit, tab stop ruler, glyph specimen, line break editor, optical margin switch, inline markup stamp, text wrap ruler, grid snap tool, job waste ratio, asset contact sheet, spread divider, print label maker, color contrast proof, paper texture sampler, press temperature band, leading caliper, column balance, word spacing proof, hanging indent, drop cap composer, citation marker, epigraph layout, story deck sorter, headlines compare, masthead alignment, page number positioner, image focal position, safe area overlay, sticker placement, ruler units, issue number selector and pagination marker. The published preview is delivered through GitHub Actions; the source count can be ahead of the currently deployed gallery while new browser checks run. The original-only registry and final release are verified separately. This source preview does not claim v1.0.0 package or release publication.

## Standalone runtime expansion

The earlier **94-control milestone** is retained without changing inherited or existing component implementations. A new independently selected expansion target is **177**. New standalone controls use one self-contained `component.js` file each, with inline CSS and original visuals, zero runtime dependencies, real native form participation and keyboard input. Their isolated demos and API guides are linked below; actual availability follows verified Pages deployments.

- [Composing Stick](kits/loud/composing-stick/) — real text sort insertion, caret, backspace and committed print proof. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/composing-stick/)
- [Case Flip](kits/loud/case-flip/) — actual four-mode Unicode text conversion with printed paper choreography. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/case-flip/)

- [Proof Wipe](kits/loud/proof-wipe/) — direct revision reveal, pointer and keyboard control, actual numeric output. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/proof-wipe/)
- [Perforation Strip](kits/loud/perforation-strip/) — real proof ticket depletion, undo history and remaining-ID form value. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/perforation-strip/)

- [Check Digit Stamp](kits/loud/check-digit-stamp/) — actual weighted checksum calculation, incorrect claim validation and form-gated proof ID. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/check-digit-stamp/)
- [Proof Reel](kits/loud/proof-reel/) — real draft/commit revision history, undo/redo and history branching. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/proof-reel/)

- [Ink Matrix](kits/loud/ink-matrix/) — keyboard-operable real bitmap editing, rotation, inversion and live pixel proof. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/ink-matrix/)
- [Find & Replace Press](kits/loud/replace-press/) — literal text matches, next/all editing, case toggle and atomically bounded output. [Live demo](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/replace-press/)

## Contents

- [Design grammar](#design-grammar)
- [Component index](#component-index)
- [Install locally](#install-locally)
- [Interaction contracts](#interaction-contracts)
- [Accessibility and motion](#accessibility-and-motion)
- [Testing and deployment](#testing-and-deployment)
- [Attribution and licenses](#attribution-and-licenses)

## Design grammar

Rumble Press uses an ink-black outline, vermilion spots, a warm paper ground and high-energy typography. The interface should look physically printed, not like a generic dashboard. The visual impact belongs to the state change: a switch shoves painted lettering, a confirmation control visibly pulls against resistance, and a registration target slides a separate color plate into alignment. Halftone texture establishes depth without sacrificing contrast. Each component carries its own independent state and responds to user control.

The standalone gallery features the original preview artwork where provided under its attributed upstream MIT notice. Original additions use newly written geometry and no external media. All previews are intentionally silent; no protected music, sound recordings, microphone access or remote API calls are part of the gallery.

## Component index

A source folder, runnable HTML preview, package metadata, and component README are provided independently. The exact inherited custom-element tags are deliberately retained so existing consumers do not experience breaking renames. New original components use Rumble-specific tags.

| Component | Source type | Visual preview | Local npm command |
|---|---|---|---|
| [Poster Snap](kits/loud/poster-snap/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/toggle-1.webp" width="92" alt="Poster Snap preview"> | `npm install ./kits/loud/poster-snap` |
| [Ink Volume](kits/loud/ink-volume/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/slider-1.webp" width="92" alt="Ink Volume preview"> | `npm install ./kits/loud/ink-volume` |
| [Poster Range](kits/loud/poster-range/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/slider-2.webp" width="92" alt="Poster Range preview"> | `npm install ./kits/loud/poster-range` |
| [Signal Knob](kits/loud/signal-knob/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/slider-3.webp" width="92" alt="Signal Knob preview"> | `npm install ./kits/loud/signal-knob` |
| [Type Strike](kits/loud/type-strike/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/button-1.webp" width="92" alt="Type Strike preview"> | `npm install ./kits/loud/type-strike` |
| [Ink Heart](kits/loud/ink-heart/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/button-2.webp" width="92" alt="Ink Heart preview"> | `npm install ./kits/loud/ink-heart` |
| [Pull To Approve](kits/loud/pull-to-approve/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/hold-1.webp" width="92" alt="Pull To Approve preview"> | `npm install ./kits/loud/pull-to-approve` |
| [Ink Erase Hold](kits/loud/ink-erase-hold/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/hold-2.webp" width="92" alt="Ink Erase Hold preview"> | `npm install ./kits/loud/ink-erase-hold` |
| [Ink Selection](kits/loud/ink-selection/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/choice-1.webp" width="92" alt="Ink Selection preview"> | `npm install ./kits/loud/ink-selection` |
| [Printed Panels](kits/loud/printed-panels/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/tabs-1.webp" width="92" alt="Printed Panels preview"> | `npm install ./kits/loud/printed-panels` |
| [Typewriter Field](kits/loud/typewriter-field/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/field-1.webp" width="92" alt="Typewriter Field preview"> | `npm install ./kits/loud/typewriter-field` |
| [Poster Passcode](kits/loud/poster-passcode/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/field-2.webp" width="92" alt="Poster Passcode preview"> | `npm install ./kits/loud/poster-passcode` |
| [Printed Counter](kits/loud/printed-counter/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/step-1.webp" width="92" alt="Printed Counter preview"> | `npm install ./kits/loud/printed-counter` |
| [Burst Stars](kits/loud/burst-stars/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/step-2.webp" width="92" alt="Burst Stars preview"> | `npm install ./kits/loud/burst-stars` |
| [Press Meter](kits/loud/press-meter/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/load-1.webp" width="92" alt="Press Meter preview"> | `npm install ./kits/loud/press-meter` |
| [Ink Countdown](kits/loud/ink-countdown/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/load-2.webp" width="92" alt="Ink Countdown preview"> | `npm install ./kits/loud/ink-countdown` |
| [Ink Thinking Orb](kits/loud/ink-thinking-orb/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/agent-1.webp" width="92" alt="Ink Thinking Orb preview"> | `npm install ./kits/loud/ink-thinking-orb` |
| [Big Print Toast](kits/loud/big-print-toast/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/note-1.webp" width="92" alt="Big Print Toast preview"> | `npm install ./kits/loud/big-print-toast` |
| [Printed Chat](kits/loud/printed-chat/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/note-2.webp" width="92" alt="Printed Chat preview"> | `npm install ./kits/loud/printed-chat` |
| [Paper Bell](kits/loud/paper-bell/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/note-3.webp" width="92" alt="Paper Bell preview"> | `npm install ./kits/loud/paper-bell` |
| [Printed Inbox](kits/loud/printed-inbox/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/list-1.webp" width="92" alt="Printed Inbox preview"> | `npm install ./kits/loud/printed-inbox` |
| [Big Menu](kits/loud/big-menu/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/list-2.webp" width="92" alt="Big Menu preview"> | `npm install ./kits/loud/big-menu` |
| [Paper Upload](kits/loud/paper-upload/README.md) | Attributed upstream MIT | <img src="assets/reference-previews/list-3.webp" width="92" alt="Paper Upload preview"> | `npm install ./kits/loud/paper-upload` |
| [Push To Speak](kits/loud/push-to-speak/README.md) | Original visual implementation | [Interactive demo](kits/loud/push-to-speak/index.html) | `npm install ./kits/loud/push-to-speak` |
| [Registration Loupe](kits/loud/registration-loupe/README.md) | Original visual implementation | [Interactive demo](kits/loud/registration-loupe/index.html) | `npm install ./kits/loud/registration-loupe` |
| [Ink Coverage Proof](kits/loud/ink-coverage-proof/README.md) | Original visual implementation | [Interactive demo](kits/loud/ink-coverage-proof/index.html) | `npm install ./kits/loud/ink-coverage-proof` |
| [Signature Imposition](kits/loud/signature-imposition/README.md) | Original visual implementation | [Interactive demo](kits/loud/signature-imposition/index.html) | `npm install ./kits/loud/signature-imposition` |
| [Crop Window](kits/loud/crop-window/README.md) | Original visual implementation | [Interactive demo](kits/loud/crop-window/index.html) | `npm install ./kits/loud/crop-window` |
| [Bleed Calculator](kits/loud/bleed-calculator/README.md) | Original visual implementation | [Interactive demo](kits/loud/bleed-calculator/index.html) | `npm install ./kits/loud/bleed-calculator` |
| [Grain Direction Guide](kits/loud/grain-direction-guide/README.md) | Original visual implementation | [Interactive demo](kits/loud/grain-direction-guide/index.html) | `npm install ./kits/loud/grain-direction-guide` |
| [Press Sheet Nesting](kits/loud/press-sheet-nesting/README.md) | Original visual implementation | [Interactive demo](kits/loud/press-sheet-nesting/index.html) | `npm install ./kits/loud/press-sheet-nesting` |
| [Fold Route](kits/loud/fold-route/README.md) | Original visual implementation | [Interactive demo](kits/loud/fold-route/index.html) | `npm install ./kits/loud/fold-route` |
| [Dot Gain Curve](kits/loud/dot-gain-curve/README.md) | Original visual implementation | [Interactive demo](kits/loud/dot-gain-curve/index.html) | `npm install ./kits/loud/dot-gain-curve` |
| [Press Queue](kits/loud/press-queue/README.md) | Original visual implementation | [Interactive demo](kits/loud/press-queue/index.html) | `npm install ./kits/loud/press-queue` |
| [Ink Density Gauge](kits/loud/ink-density-gauge/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/ink-density-gauge` |
| [Spot Color Mixer](kits/loud/spot-color-mixer/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/spot-color-mixer` |
| [Knockout Proof](kits/loud/knockout-proof/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/knockout-proof` |
| [Halftone Screen](kits/loud/halftone-screen/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/halftone-screen` |
| [Proof Approval](kits/loud/proof-approval/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/proof-approval` |
| [Print Run Counter](kits/loud/print-run-counter/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/print-run-counter` |
| [Color Separation Viewer](kits/loud/color-separation-viewer/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/color-separation-viewer` |
| [Page Creep Estimator](kits/loud/page-creep-estimator/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/page-creep-estimator` |
| [Die-Cut Outline](kits/loud/die-cut-outline/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/die-cut-outline` |
| [Binding Margin Planner](kits/loud/binding-margin-planner/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/binding-margin-planner` |
| [Letterpress Kerning Bench](kits/loud/letterpress-kerning-bench/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/letterpress-kerning-bench` |
| [Column Grid Composer](kits/loud/column-grid-composer/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/column-grid-composer` |
| [Type Scale Composer](kits/loud/type-scale-composer/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/type-scale-composer` |
| [Footnote Index](kits/loud/footnote-index/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/footnote-index` |
| [Page Map](kits/loud/page-map/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/page-map` |
| [Baseline Grid](kits/loud/baseline-grid/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/baseline-grid` |
| [Publication Calendar](kits/loud/publication-calendar/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/publication-calendar` |
| [Caption Anchor](kits/loud/caption-anchor/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/caption-anchor` |
| [Swatch Ledger](kits/loud/swatch-ledger/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/swatch-ledger` |
| [Editorial Priority Matrix](kits/loud/editorial-priority-matrix/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/editorial-priority-matrix` |
| [Proof Checklist](kits/loud/proof-checklist/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/proof-checklist` |
| [Drying Rack Timer](kits/loud/drying-rack-timer/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/drying-rack-timer` |
| [Trapping Inspector](kits/loud/trapping-inspector/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/trapping-inspector` |
| [Sheet Stock Selector](kits/loud/sheet-stock-selector/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/sheet-stock-selector` |
| [Registration Grid](kits/loud/registration-grid/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/registration-grid` |
| [Plate Rotation Lock](kits/loud/plate-rotation-lock/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/plate-rotation-lock` |
| [Ink Inventory Tray](kits/loud/ink-inventory-tray/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/ink-inventory-tray` |
| [Annotation Pinboard](kits/loud/annotation-pinboard/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/annotation-pinboard` |
| [Headline Fit](kits/loud/headline-fit/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/headline-fit` |
| [Tab Stop Ruler](kits/loud/tab-stop-ruler/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/tab-stop-ruler` |
| [Glyph Specimen](kits/loud/glyph-specimen/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/glyph-specimen` |
| [Line Break Editor](kits/loud/line-break-editor/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/line-break-editor` |
| [Optical Margin Switch](kits/loud/optical-margin-switch/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/optical-margin-switch` |
| [Inline Markup Stamp](kits/loud/inline-markup-stamp/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/inline-markup-stamp` |
| [Text Wrap Ruler](kits/loud/text-wrap-ruler/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/text-wrap-ruler` |
| [Grid Snap Tool](kits/loud/grid-snap-tool/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/grid-snap-tool` |
| [Job Waste Ratio](kits/loud/job-waste-ratio/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/job-waste-ratio` |
| [Asset Contact Sheet](kits/loud/asset-contact-sheet/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/asset-contact-sheet` |
| [Spread Divider](kits/loud/spread-divider/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/spread-divider` |
| [Print Label Maker](kits/loud/print-label-maker/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/print-label-maker` |
| [Color Contrast Proof](kits/loud/color-contrast-proof/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/color-contrast-proof` |
| [Paper Texture Sampler](kits/loud/paper-texture-sampler/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/paper-texture-sampler` |
| [Press Temperature Band](kits/loud/press-temperature-band/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/press-temperature-band` |
| [Leading Caliper](kits/loud/leading-caliper/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/leading-caliper` |
| [Column Balance](kits/loud/column-balance/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/column-balance` |
| [Word Spacing Proof](kits/loud/word-spacing-proof/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/word-spacing-proof` |
| [Hanging Indent](kits/loud/hanging-indent/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/hanging-indent` |
| [Drop Cap Composer](kits/loud/drop-cap-composer/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/drop-cap-composer` |
| [Citation Marker](kits/loud/citation-marker/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/citation-marker` |
| [Epigraph Layout](kits/loud/epigraph-layout/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/epigraph-layout` |
| [Story Deck Sorter](kits/loud/story-deck-sorter/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/story-deck-sorter` |
| [Headlines Compare](kits/loud/headlines-compare/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/headlines-compare` |
| [Masthead Alignment](kits/loud/masthead-alignment/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/masthead-alignment` |
| [Page Number Positioner](kits/loud/page-number-positioner/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/page-number-positioner` |
| [Image Focal Position](kits/loud/image-focal-position/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/image-focal-position` |
| [Safe Area Overlay](kits/loud/safe-area-overlay/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/safe-area-overlay` |
| [Sticker Placement](kits/loud/sticker-placement/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/sticker-placement` |
| [Ruler Units](kits/loud/ruler-units/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/ruler-units` |
| [Issue Number Selector](kits/loud/issue-number-selector/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/issue-number-selector` |
| [Pagination Marker](kits/loud/pagination-marker/README.md) | Original MIT | Live native preview | `npm install ./kits/loud/pagination-marker` |

## Install locally

```sh
git clone https://github.com/brajesh31-dev/rumble-press-ui.git
cd rumble-press-ui
npm install ./kits/loud/poster-snap
npm run check
npm run serve
```

Open the gallery at the local server's root. For a local umbrella installation, run `npm install .` and import `getCatalog` or `createPreview` from this package. The preview helper mounts a verified standalone component by slug in its own sandboxed iframe rather than merging inherited globals. The original-only registry bundle is separately staged as `@brajesh31-dev/rumble-press-code`; it contains only original JavaScript, typed contracts and license material. The v0.1.0 original-only umbrella is published; check GitHub Packages for current version availability.

The component command installs a component from its actual local package directory; it does not claim that an npm registry release already exists. This repository ships standalone browser files and per-component package metadata. Use per-component documentation for the exact custom element tag and supported attributes.

```html
<script src="./kits/loud/poster-snap/component.js"></script>
<loud-toggle label="Notifications"></loud-toggle>
```

The original registration tool is an ES-module component:

```html
<script type="module" src="./kits/loud/registration-loupe/component.js"></script>
<rumble-registration-loupe x="7" y="-5"></rumble-registration-loupe>
```

## Interaction contracts

Each component must do meaningful work independently. The gallery is a discovery layer and embeds the real standalone preview rather than drawing a dummy card. Component-specific state and events belong to the documented implementation. Original additions expose explicit attributes and properties, event details, shadow parts and lifecycle cleanup where appropriate. Do not assume an upstream component exposes the same event names as an original addition; consult its source and documentation.

The Registration Loupe demonstrates that pattern with bounded two-axis state, a keyboard alternative to dragging, numeric input, radial alignment tolerance and a composed change event. The inherited 23 visual components preserve their exact upstream attribution and animation implementation. Push to Speak is a separate silent reconstruction and does not access a microphone.

## Accessibility and motion

Visible focus rings, keyboard alternatives to pointer-only interactions, native inputs where appropriate, sufficient contrast, inclusive names and clear status updates are key review requirements. The gallery itself respects prefers-reduced-motion. Original Rumble components must explicitly implement a reduced-motion mode and avoid animation that obscures state. Inherited implementations are preserved; do not claim complete assistive-technology compliance without individual browser and AT verification.

For integrations, provide explicit labels, sensible initial state, local error messaging and a clear reset path. Keyboard navigation should remain possible while animated transitions are active. A component should not silently change application state merely because it is scrolled into view.

## Testing and deployment

Run the source verification gate before submitting changes; it validates the manifest, required files, unique tags and slugs, relative install paths, syntax, original MP3 data removal and upstream notices. Run the registration model tests to check bounds, tolerance and directional movement.

Hosted GitHub Actions uses an integrity-locked development-only Playwright browser runtime. Pages is configured to deploy only after the contract and browser verification jobs succeed. The browser checks exercise actual custom-element registration in every manifest entry and additional keyboard, numeric-input, align and drag behavior in the registration tool and proportional fit of four process-color channels in Ink Coverage Proof. Deployment status is defined by the actual workflow outcome, not an unverified link.

## Attribution and licenses

- The 23 upstream Rumble Press implementations derive from Justin Finkelman's MIT-licensed loud-ui materials, commit `c73c05441e15af83542458f3d46ad6f6dfddc2f5`; each folder contains its original copyright and permission notice.
- Source thumbnails derive from the MIT-licensed ui-sets project and retain its notice in `assets/reference-previews/LICENSE.txt`.
- Push to Speak is an original visual interpretation of an observed reference card. It does not contain the reference's unavailable code or media.
- New original source and gallery integration may use the project's MIT terms. This does not grant rights over unaudited external media or any upstream asset beyond its actual license.

See [NOTICE](NOTICE.md), [CONTRIBUTING](CONTRIBUTING.md), [SECURITY](SECURITY.md) and [Architecture](docs/ARCHITECTURE.md) for details.
