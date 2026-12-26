# Rumble Press UI

[Original-code preview delivery directory](docs/DELIVERY-MATRIX.md) · [Release process](docs/RELEASE.md)

**Make noise in ink.** A print-inspired collection of independently reusable native web components. Expressive letterpress motion, ink-black outlines, vermilion accents, high-contrast color and halftone collision transform actual user input into visible printed state.

[![Actual components](https://img.shields.io/badge/102%20controls-live-eb2246)](#component-index) [![Original registry eligible](https://img.shields.io/badge/78%20original%20controls-code%20only-192029)](#distribution-and-provenance) [![Roadmap](https://img.shields.io/badge/roadmap-177-f5d8b0)](docs/EXPANSION-PLAN.md)

[Live interactive gallery](https://brajesh31-dev.github.io/rumble-press-ui/) · [GitHub source](https://github.com/brajesh31-dev/rumble-press-ui) · [Actions and deployment](https://github.com/brajesh31-dev/rumble-press-ui/actions) · [Braj Studio UI catalog](https://github.com/brajesh31-dev/braj-studio-ui) · [Security policy](SECURITY.md)

![Attributed upstream poster snap visual reference](assets/reference-previews/toggle-1.webp)
![Attributed upstream signal knob visual reference](assets/reference-previews/slider-3.webp)
![Attributed upstream printed panel visual reference](assets/reference-previews/tabs-1.webp)

These are existing credited gallery reference thumbnails, not new original artwork or assets for a code-only package.

## Verified v1.0.0-preview.1 distribution

The original-only preview contains 78 independently authored native UI controls and an umbrella, separate from the 24 attributed or reconstructed source-gallery reference controls. All 102 gallery controls remain available.

| Channel | Verified status |
| --- | --- |
| GitHub Pages | 102 interactive previews, component contract checks and security scan passed |
| GitHub Packages | 79 public v1.0.0-preview.1 versions; 69 previous package names preserved and 10 added |
| GitHub Releases | 79 new named prereleases with exact archive, checksum and evidence; 28 historical releases retained |
| Personal npm | 25 of 79 submissions accepted and hash-verified |
| Organization npm | 25 of 79 submissions accepted and hash-verified |
| npm remaining | 108 staged submissions blocked by npm's package-reservation limit; owner review and approval of existing stages must free capacity |
| GitHub-backed jsDelivr | 148 original source entries byte-verified: 78 controls and 70 adjacent local model modules |
| npm-backed jsDelivr | Requires independently approved public versions; not yet claimed |

The public [GitHub Packages listing](https://github.com/brajesh31-dev?tab=packages&repo_name=rumble-press-ui), [79 new and 28 prior releases](https://github.com/brajesh31-dev/rumble-press-ui/releases), and [exact successful publication workflow](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51905514172) provide independently verifiable evidence. Every new release archive and evidence SHA-256 matched the locally checked archive. See the [full delivery matrix](docs/DELIVERY-MATRIX.md) for the complete original-only catalog and intended npm scopes. The preview source revision is 79a4d5eca8a24efc9c6d8596b4a1c71ad8f7e3c2.

The isolated GitHub registry preview for an original control can be installed using its exact verified name, for example:

~~~sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/rumble-registration-loupe@1.0.0-preview.1
~~~

Use the native custom element in a browser module application and retain the adjacent local model when required. No original visual code has changed. The public npm registry requires a separate owner approval for staged versions. Do not bypass package reservation or security limits; npm submissions resume after sufficient legitimate approvals free reservation capacity.

## Contents

- [Verified inventory and roadmap](#verified-inventory-and-roadmap)
- [Design grammar](#design-grammar)
- [Component index](#component-index)
- [Install locally](#install-locally)
- [Native integration and component contracts](#native-integration-and-component-contracts)
- [Accessibility and motion](#accessibility-and-motion)
- [Testing and deployment](#testing-and-deployment)
- [Distribution and provenance](#distribution-and-provenance)
- [Contributing and support](#contributing-and-support)

## Verified inventory and roadmap

| Group | Count | Interpretation |
| --- | ---: | --- |
| Current manifest inventory | **102** | Actual unique registered component folders and gallery entries |
| Last verified deployed baseline | **102** | Successful [Pages run 51877033995](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51877033995) at source commit `1637ef2733e50d182f273b5a9d7d42248b89bfb0` |
| Original eligible controls | **78** | Manifest provenance explicitly records `type: original` and author Brajesh Kumar; eligible for separate code-only archives, subject to exact delivery gates |
| Attributed upstream controls | **23** | Existing gallery/reference source and retained upstream MIT notices; excluded from original-only registries |
| Silent reference reconstruction | **1** | Push to Speak; original visual interpretation, not explicit original provenance in the manifest; excluded from original-only registries |
| Historical milestone | **94** | 24 reference controls plus 70 original additions |
| Expansion roadmap | **177** | Planning target, not delivered inventory; 75 additional controls would be needed |

The exact baseline [contract workflow 51877034015](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51877034015) passed. Later documentation and publication changes must be verified at their own source revision. No new runtime was created as part of this documentation enhancement.

The last eight additions following the 94-control milestone are Composing Stick, Case Flip, Proof Wipe, Perforation Strip, Check Digit Stamp, Proof Reel, Ink Matrix and Find & Replace Press. These use genuinely self-contained `component.js` modules, inline CSS, original code-rendered geometry, native keyboard-operable controls and actual model state. All 78 original controls have independent typed declarations and documentation; the first 70 also have separate pure model and model-test modules. The eight latest controls retain their original one-file runtime architecture and hosted browser verification.

Existing historical GitHub releases are real: the release list had 28 entries through [v0.31.0](https://github.com/brajesh31-dev/rumble-press-ui/releases/tag/v0.31.0) at the documented baseline. The private source manifest's version label, historical release tags, current Pages, original-only registry packages and any npm staging status are separate outcomes. Do not infer that a v1.0.0 package or release exists from package.json, or that a new release has been published solely because the gallery is live.

## Design grammar

Rumble Press feels physically printed instead of a generic dashboard. Ink-black constraints and halftone give a warm paper surface depth; high-energy type and vermilion motion make the operation legible. A registration proof shifts actual colored plates; a checkbox or radio changes a real option; a typographic editing control updates measured text and not just an animation. Native input and status text expose the same state as the illustration.

```mermaid
flowchart LR
  U[Native keyboard or pointer input] --> S[Normalized component state]
  S --> P[Printed visual mechanism]
  S --> V[Accessible labels and text]
  S --> E[Documented custom or native events]
  S --> F[FormData where supported]
  E --> H[Host validation and persistence]
```

The gallery contains isolated interactive previews, not a replacement dashboard or image-only component card. Use the published tag and independent source to compose a host application. Components differ intentionally: a meter may have no user event, a native form editor submits a real value, an informational disclosure may not submit anything, and older upstream code does not necessarily have the same properties/events as the latest standalone controls. The host validates and stores values beyond the component boundary.

The gallery references original attributed preview artwork only where provided, with retained MIT notice. Original additions use original geometry rather than third-party images. Silent previews are intentionally preserved; no protected music, sound recording playback, microphone access or external service is part of the gallery experience.

## Component index

Each row links the actual component guide and preview. Local install paths point to concrete development directories and **are not registry install claims**. Source provenance controls package eligibility; inherited tags are deliberately retained for compatibility.

| Component guide | Actual custom tag | Package eligibility | Preview | Local install |
| --- | --- | --- | --- | --- |
| [Poster Snap](kits/loud/poster-snap/README.md) | `loud-toggle` | Attributed upstream; gallery only | <img src="assets/reference-previews/toggle-1.webp" width="92" alt="Poster Snap preview"> | `npm install ./kits/loud/poster-snap` |
| [Ink Volume](kits/loud/ink-volume/README.md) | `loud-slider` | Attributed upstream; gallery only | <img src="assets/reference-previews/slider-1.webp" width="92" alt="Ink Volume preview"> | `npm install ./kits/loud/ink-volume` |
| [Poster Range](kits/loud/poster-range/README.md) | `loud-range` | Attributed upstream; gallery only | <img src="assets/reference-previews/slider-2.webp" width="92" alt="Poster Range preview"> | `npm install ./kits/loud/poster-range` |
| [Signal Knob](kits/loud/signal-knob/README.md) | `loud-dial` | Attributed upstream; gallery only | <img src="assets/reference-previews/slider-3.webp" width="92" alt="Signal Knob preview"> | `npm install ./kits/loud/signal-knob` |
| [Type Strike](kits/loud/type-strike/README.md) | `loud-button` | Attributed upstream; gallery only | <img src="assets/reference-previews/button-1.webp" width="92" alt="Type Strike preview"> | `npm install ./kits/loud/type-strike` |
| [Ink Heart](kits/loud/ink-heart/README.md) | `loud-like` | Attributed upstream; gallery only | <img src="assets/reference-previews/button-2.webp" width="92" alt="Ink Heart preview"> | `npm install ./kits/loud/ink-heart` |
| [Pull To Approve](kits/loud/pull-to-approve/README.md) | `loud-approve` | Attributed upstream; gallery only | <img src="assets/reference-previews/hold-1.webp" width="92" alt="Pull To Approve preview"> | `npm install ./kits/loud/pull-to-approve` |
| [Ink Erase Hold](kits/loud/ink-erase-hold/README.md) | `loud-delete` | Attributed upstream; gallery only | <img src="assets/reference-previews/hold-2.webp" width="92" alt="Ink Erase Hold preview"> | `npm install ./kits/loud/ink-erase-hold` |
| [Ink Selection](kits/loud/ink-selection/README.md) | `loud-checkbox` | Attributed upstream; gallery only | <img src="assets/reference-previews/choice-1.webp" width="92" alt="Ink Selection preview"> | `npm install ./kits/loud/ink-selection` |
| [Printed Panels](kits/loud/printed-panels/README.md) | `loud-tabs` | Attributed upstream; gallery only | <img src="assets/reference-previews/tabs-1.webp" width="92" alt="Printed Panels preview"> | `npm install ./kits/loud/printed-panels` |
| [Typewriter Field](kits/loud/typewriter-field/README.md) | `loud-input` | Attributed upstream; gallery only | <img src="assets/reference-previews/field-1.webp" width="92" alt="Typewriter Field preview"> | `npm install ./kits/loud/typewriter-field` |
| [Poster Passcode](kits/loud/poster-passcode/README.md) | `loud-keypad` | Attributed upstream; gallery only | <img src="assets/reference-previews/field-2.webp" width="92" alt="Poster Passcode preview"> | `npm install ./kits/loud/poster-passcode` |
| [Printed Counter](kits/loud/printed-counter/README.md) | `loud-stepper` | Attributed upstream; gallery only | <img src="assets/reference-previews/step-1.webp" width="92" alt="Printed Counter preview"> | `npm install ./kits/loud/printed-counter` |
| [Burst Stars](kits/loud/burst-stars/README.md) | `loud-rating` | Attributed upstream; gallery only | <img src="assets/reference-previews/step-2.webp" width="92" alt="Burst Stars preview"> | `npm install ./kits/loud/burst-stars` |
| [Press Meter](kits/loud/press-meter/README.md) | `loud-progress` | Attributed upstream; gallery only | <img src="assets/reference-previews/load-1.webp" width="92" alt="Press Meter preview"> | `npm install ./kits/loud/press-meter` |
| [Ink Countdown](kits/loud/ink-countdown/README.md) | `loud-timer` | Attributed upstream; gallery only | <img src="assets/reference-previews/load-2.webp" width="92" alt="Ink Countdown preview"> | `npm install ./kits/loud/ink-countdown` |
| [Ink Thinking Orb](kits/loud/ink-thinking-orb/README.md) | `loud-orb` | Attributed upstream; gallery only | <img src="assets/reference-previews/agent-1.webp" width="92" alt="Ink Thinking Orb preview"> | `npm install ./kits/loud/ink-thinking-orb` |
| [Big Print Toast](kits/loud/big-print-toast/README.md) | `loud-toast` | Attributed upstream; gallery only | <img src="assets/reference-previews/note-1.webp" width="92" alt="Big Print Toast preview"> | `npm install ./kits/loud/big-print-toast` |
| [Printed Chat](kits/loud/printed-chat/README.md) | `loud-chat` | Attributed upstream; gallery only | <img src="assets/reference-previews/note-2.webp" width="92" alt="Printed Chat preview"> | `npm install ./kits/loud/printed-chat` |
| [Paper Bell](kits/loud/paper-bell/README.md) | `loud-bell` | Attributed upstream; gallery only | <img src="assets/reference-previews/note-3.webp" width="92" alt="Paper Bell preview"> | `npm install ./kits/loud/paper-bell` |
| [Printed Inbox](kits/loud/printed-inbox/README.md) | `loud-inbox` | Attributed upstream; gallery only | <img src="assets/reference-previews/list-1.webp" width="92" alt="Printed Inbox preview"> | `npm install ./kits/loud/printed-inbox` |
| [Big Menu](kits/loud/big-menu/README.md) | `loud-dropdown` | Attributed upstream; gallery only | <img src="assets/reference-previews/list-2.webp" width="92" alt="Big Menu preview"> | `npm install ./kits/loud/big-menu` |
| [Paper Upload](kits/loud/paper-upload/README.md) | `loud-drop` | Attributed upstream; gallery only | <img src="assets/reference-previews/list-3.webp" width="92" alt="Paper Upload preview"> | `npm install ./kits/loud/paper-upload` |
| [Push To Speak](kits/loud/push-to-speak/README.md) | `braj-loud-push-to-speak` | Reference reconstruction; gallery only | [Interactive demo](kits/loud/push-to-speak/index.html) | `npm install ./kits/loud/push-to-speak` |
| [Registration Loupe](kits/loud/registration-loupe/README.md) | `rumble-registration-loupe` | Original MIT; eligible | [Interactive demo](kits/loud/registration-loupe/index.html) | `npm install ./kits/loud/registration-loupe` |
| [Ink Coverage Proof](kits/loud/ink-coverage-proof/README.md) | `rumble-ink-coverage` | Original MIT; eligible | [Interactive demo](kits/loud/ink-coverage-proof/index.html) | `npm install ./kits/loud/ink-coverage-proof` |
| [Signature Imposition](kits/loud/signature-imposition/README.md) | `rumble-signature-imposition` | Original MIT; eligible | [Interactive demo](kits/loud/signature-imposition/index.html) | `npm install ./kits/loud/signature-imposition` |
| [Crop Window](kits/loud/crop-window/README.md) | `rumble-crop-window` | Original MIT; eligible | [Interactive demo](kits/loud/crop-window/index.html) | `npm install ./kits/loud/crop-window` |
| [Bleed Calculator](kits/loud/bleed-calculator/README.md) | `rumble-bleed-calculator` | Original MIT; eligible | [Interactive demo](kits/loud/bleed-calculator/index.html) | `npm install ./kits/loud/bleed-calculator` |
| [Grain Direction Guide](kits/loud/grain-direction-guide/README.md) | `rumble-grain-guide` | Original MIT; eligible | [Interactive demo](kits/loud/grain-direction-guide/index.html) | `npm install ./kits/loud/grain-direction-guide` |
| [Press Sheet Nesting](kits/loud/press-sheet-nesting/README.md) | `rumble-sheet-nesting` | Original MIT; eligible | [Interactive demo](kits/loud/press-sheet-nesting/index.html) | `npm install ./kits/loud/press-sheet-nesting` |
| [Fold Route](kits/loud/fold-route/README.md) | `rumble-fold-route` | Original MIT; eligible | [Interactive demo](kits/loud/fold-route/index.html) | `npm install ./kits/loud/fold-route` |
| [Dot Gain Curve](kits/loud/dot-gain-curve/README.md) | `rumble-dot-gain` | Original MIT; eligible | [Interactive demo](kits/loud/dot-gain-curve/index.html) | `npm install ./kits/loud/dot-gain-curve` |
| [Press Queue](kits/loud/press-queue/README.md) | `rumble-press-queue` | Original MIT; eligible | [Interactive demo](kits/loud/press-queue/index.html) | `npm install ./kits/loud/press-queue` |
| [Ink Density Gauge](kits/loud/ink-density-gauge/README.md) | `rumble-ink-density` | Original MIT; eligible | [Interactive demo](kits/loud/ink-density-gauge/index.html) | `npm install ./kits/loud/ink-density-gauge` |
| [Spot Color Mixer](kits/loud/spot-color-mixer/README.md) | `rumble-spot-mixer` | Original MIT; eligible | [Interactive demo](kits/loud/spot-color-mixer/index.html) | `npm install ./kits/loud/spot-color-mixer` |
| [Knockout Proof](kits/loud/knockout-proof/README.md) | `rumble-knockout-proof` | Original MIT; eligible | [Interactive demo](kits/loud/knockout-proof/index.html) | `npm install ./kits/loud/knockout-proof` |
| [Halftone Screen](kits/loud/halftone-screen/README.md) | `rumble-halftone-screen` | Original MIT; eligible | [Interactive demo](kits/loud/halftone-screen/index.html) | `npm install ./kits/loud/halftone-screen` |
| [Proof Approval](kits/loud/proof-approval/README.md) | `rumble-proof-approval` | Original MIT; eligible | [Interactive demo](kits/loud/proof-approval/index.html) | `npm install ./kits/loud/proof-approval` |
| [Print Run Counter](kits/loud/print-run-counter/README.md) | `rumble-print-run-counter` | Original MIT; eligible | [Interactive demo](kits/loud/print-run-counter/index.html) | `npm install ./kits/loud/print-run-counter` |
| [Color Separation Viewer](kits/loud/color-separation-viewer/README.md) | `rumble-color-separation` | Original MIT; eligible | [Interactive demo](kits/loud/color-separation-viewer/index.html) | `npm install ./kits/loud/color-separation-viewer` |
| [Page Creep Estimator](kits/loud/page-creep-estimator/README.md) | `rumble-page-creep` | Original MIT; eligible | [Interactive demo](kits/loud/page-creep-estimator/index.html) | `npm install ./kits/loud/page-creep-estimator` |
| [Die-Cut Outline](kits/loud/die-cut-outline/README.md) | `rumble-die-cut-outline` | Original MIT; eligible | [Interactive demo](kits/loud/die-cut-outline/index.html) | `npm install ./kits/loud/die-cut-outline` |
| [Binding Margin Planner](kits/loud/binding-margin-planner/README.md) | `rumble-binding-margin` | Original MIT; eligible | [Interactive demo](kits/loud/binding-margin-planner/index.html) | `npm install ./kits/loud/binding-margin-planner` |
| [Letterpress Kerning Bench](kits/loud/letterpress-kerning-bench/README.md) | `rumble-kerning-bench` | Original MIT; eligible | [Interactive demo](kits/loud/letterpress-kerning-bench/index.html) | `npm install ./kits/loud/letterpress-kerning-bench` |
| [Column Grid Composer](kits/loud/column-grid-composer/README.md) | `rumble-column-grid` | Original MIT; eligible | [Interactive demo](kits/loud/column-grid-composer/index.html) | `npm install ./kits/loud/column-grid-composer` |
| [Type Scale Composer](kits/loud/type-scale-composer/README.md) | `rumble-type-scale` | Original MIT; eligible | [Interactive demo](kits/loud/type-scale-composer/index.html) | `npm install ./kits/loud/type-scale-composer` |
| [Footnote Index](kits/loud/footnote-index/README.md) | `rumble-footnote-index` | Original MIT; eligible | [Interactive demo](kits/loud/footnote-index/index.html) | `npm install ./kits/loud/footnote-index` |
| [Page Map](kits/loud/page-map/README.md) | `rumble-page-map` | Original MIT; eligible | [Interactive demo](kits/loud/page-map/index.html) | `npm install ./kits/loud/page-map` |
| [Baseline Grid](kits/loud/baseline-grid/README.md) | `rumble-baseline-grid` | Original MIT; eligible | [Interactive demo](kits/loud/baseline-grid/index.html) | `npm install ./kits/loud/baseline-grid` |
| [Publication Calendar](kits/loud/publication-calendar/README.md) | `rumble-publication-calendar` | Original MIT; eligible | [Interactive demo](kits/loud/publication-calendar/index.html) | `npm install ./kits/loud/publication-calendar` |
| [Caption Anchor](kits/loud/caption-anchor/README.md) | `rumble-caption-anchor` | Original MIT; eligible | [Interactive demo](kits/loud/caption-anchor/index.html) | `npm install ./kits/loud/caption-anchor` |
| [Swatch Ledger](kits/loud/swatch-ledger/README.md) | `rumble-swatch-ledger` | Original MIT; eligible | [Interactive demo](kits/loud/swatch-ledger/index.html) | `npm install ./kits/loud/swatch-ledger` |
| [Editorial Priority Matrix](kits/loud/editorial-priority-matrix/README.md) | `rumble-editorial-matrix` | Original MIT; eligible | [Interactive demo](kits/loud/editorial-priority-matrix/index.html) | `npm install ./kits/loud/editorial-priority-matrix` |
| [Proof Checklist](kits/loud/proof-checklist/README.md) | `rumble-proof-checklist` | Original MIT; eligible | [Interactive demo](kits/loud/proof-checklist/index.html) | `npm install ./kits/loud/proof-checklist` |
| [Drying Rack Timer](kits/loud/drying-rack-timer/README.md) | `rumble-drying-rack` | Original MIT; eligible | [Interactive demo](kits/loud/drying-rack-timer/index.html) | `npm install ./kits/loud/drying-rack-timer` |
| [Trapping Inspector](kits/loud/trapping-inspector/README.md) | `rumble-trapping-inspector` | Original MIT; eligible | [Interactive demo](kits/loud/trapping-inspector/index.html) | `npm install ./kits/loud/trapping-inspector` |
| [Sheet Stock Selector](kits/loud/sheet-stock-selector/README.md) | `rumble-sheet-stock` | Original MIT; eligible | [Interactive demo](kits/loud/sheet-stock-selector/index.html) | `npm install ./kits/loud/sheet-stock-selector` |
| [Registration Grid](kits/loud/registration-grid/README.md) | `rumble-registration-grid` | Original MIT; eligible | [Interactive demo](kits/loud/registration-grid/index.html) | `npm install ./kits/loud/registration-grid` |
| [Plate Rotation Lock](kits/loud/plate-rotation-lock/README.md) | `rumble-plate-rotation` | Original MIT; eligible | [Interactive demo](kits/loud/plate-rotation-lock/index.html) | `npm install ./kits/loud/plate-rotation-lock` |
| [Ink Inventory Tray](kits/loud/ink-inventory-tray/README.md) | `rumble-ink-inventory` | Original MIT; eligible | [Interactive demo](kits/loud/ink-inventory-tray/index.html) | `npm install ./kits/loud/ink-inventory-tray` |
| [Annotation Pinboard](kits/loud/annotation-pinboard/README.md) | `rumble-annotation-pinboard` | Original MIT; eligible | [Interactive demo](kits/loud/annotation-pinboard/index.html) | `npm install ./kits/loud/annotation-pinboard` |
| [Headline Fit](kits/loud/headline-fit/README.md) | `rumble-headline-fit` | Original MIT; eligible | [Interactive demo](kits/loud/headline-fit/index.html) | `npm install ./kits/loud/headline-fit` |
| [Tab Stop Ruler](kits/loud/tab-stop-ruler/README.md) | `rumble-tab-stop-ruler` | Original MIT; eligible | [Interactive demo](kits/loud/tab-stop-ruler/index.html) | `npm install ./kits/loud/tab-stop-ruler` |
| [Glyph Specimen](kits/loud/glyph-specimen/README.md) | `rumble-glyph-specimen` | Original MIT; eligible | [Interactive demo](kits/loud/glyph-specimen/index.html) | `npm install ./kits/loud/glyph-specimen` |
| [Line Break Editor](kits/loud/line-break-editor/README.md) | `rumble-line-break-editor` | Original MIT; eligible | [Interactive demo](kits/loud/line-break-editor/index.html) | `npm install ./kits/loud/line-break-editor` |
| [Optical Margin Switch](kits/loud/optical-margin-switch/README.md) | `rumble-optical-margin` | Original MIT; eligible | [Interactive demo](kits/loud/optical-margin-switch/index.html) | `npm install ./kits/loud/optical-margin-switch` |
| [Inline Markup Stamp](kits/loud/inline-markup-stamp/README.md) | `rumble-inline-markup` | Original MIT; eligible | [Interactive demo](kits/loud/inline-markup-stamp/index.html) | `npm install ./kits/loud/inline-markup-stamp` |
| [Text Wrap Ruler](kits/loud/text-wrap-ruler/README.md) | `rumble-text-wrap` | Original MIT; eligible | [Interactive demo](kits/loud/text-wrap-ruler/index.html) | `npm install ./kits/loud/text-wrap-ruler` |
| [Grid Snap Tool](kits/loud/grid-snap-tool/README.md) | `rumble-grid-snap` | Original MIT; eligible | [Interactive demo](kits/loud/grid-snap-tool/index.html) | `npm install ./kits/loud/grid-snap-tool` |
| [Job Waste Ratio](kits/loud/job-waste-ratio/README.md) | `rumble-job-waste` | Original MIT; eligible | [Interactive demo](kits/loud/job-waste-ratio/index.html) | `npm install ./kits/loud/job-waste-ratio` |
| [Asset Contact Sheet](kits/loud/asset-contact-sheet/README.md) | `rumble-asset-contact` | Original MIT; eligible | [Interactive demo](kits/loud/asset-contact-sheet/index.html) | `npm install ./kits/loud/asset-contact-sheet` |
| [Spread Divider](kits/loud/spread-divider/README.md) | `rumble-spread-divider` | Original MIT; eligible | [Interactive demo](kits/loud/spread-divider/index.html) | `npm install ./kits/loud/spread-divider` |
| [Print Label Maker](kits/loud/print-label-maker/README.md) | `rumble-print-label` | Original MIT; eligible | [Interactive demo](kits/loud/print-label-maker/index.html) | `npm install ./kits/loud/print-label-maker` |
| [Color Contrast Proof](kits/loud/color-contrast-proof/README.md) | `rumble-color-contrast` | Original MIT; eligible | [Interactive demo](kits/loud/color-contrast-proof/index.html) | `npm install ./kits/loud/color-contrast-proof` |
| [Paper Texture Sampler](kits/loud/paper-texture-sampler/README.md) | `rumble-paper-texture` | Original MIT; eligible | [Interactive demo](kits/loud/paper-texture-sampler/index.html) | `npm install ./kits/loud/paper-texture-sampler` |
| [Press Temperature Band](kits/loud/press-temperature-band/README.md) | `rumble-press-temperature` | Original MIT; eligible | [Interactive demo](kits/loud/press-temperature-band/index.html) | `npm install ./kits/loud/press-temperature-band` |
| [Leading Caliper](kits/loud/leading-caliper/README.md) | `rumble-leading-caliper` | Original MIT; eligible | [Interactive demo](kits/loud/leading-caliper/index.html) | `npm install ./kits/loud/leading-caliper` |
| [Column Balance](kits/loud/column-balance/README.md) | `rumble-column-balance` | Original MIT; eligible | [Interactive demo](kits/loud/column-balance/index.html) | `npm install ./kits/loud/column-balance` |
| [Word Spacing Proof](kits/loud/word-spacing-proof/README.md) | `rumble-word-spacing` | Original MIT; eligible | [Interactive demo](kits/loud/word-spacing-proof/index.html) | `npm install ./kits/loud/word-spacing-proof` |
| [Hanging Indent](kits/loud/hanging-indent/README.md) | `rumble-hanging-indent` | Original MIT; eligible | [Interactive demo](kits/loud/hanging-indent/index.html) | `npm install ./kits/loud/hanging-indent` |
| [Drop Cap Composer](kits/loud/drop-cap-composer/README.md) | `rumble-drop-cap` | Original MIT; eligible | [Interactive demo](kits/loud/drop-cap-composer/index.html) | `npm install ./kits/loud/drop-cap-composer` |
| [Citation Marker](kits/loud/citation-marker/README.md) | `rumble-citation-marker` | Original MIT; eligible | [Interactive demo](kits/loud/citation-marker/index.html) | `npm install ./kits/loud/citation-marker` |
| [Epigraph Layout](kits/loud/epigraph-layout/README.md) | `rumble-epigraph-layout` | Original MIT; eligible | [Interactive demo](kits/loud/epigraph-layout/index.html) | `npm install ./kits/loud/epigraph-layout` |
| [Story Deck Sorter](kits/loud/story-deck-sorter/README.md) | `rumble-story-deck` | Original MIT; eligible | [Interactive demo](kits/loud/story-deck-sorter/index.html) | `npm install ./kits/loud/story-deck-sorter` |
| [Headlines Compare](kits/loud/headlines-compare/README.md) | `rumble-headlines-compare` | Original MIT; eligible | [Interactive demo](kits/loud/headlines-compare/index.html) | `npm install ./kits/loud/headlines-compare` |
| [Masthead Alignment](kits/loud/masthead-alignment/README.md) | `rumble-masthead-alignment` | Original MIT; eligible | [Interactive demo](kits/loud/masthead-alignment/index.html) | `npm install ./kits/loud/masthead-alignment` |
| [Page Number Positioner](kits/loud/page-number-positioner/README.md) | `rumble-page-number` | Original MIT; eligible | [Interactive demo](kits/loud/page-number-positioner/index.html) | `npm install ./kits/loud/page-number-positioner` |
| [Image Focal Position](kits/loud/image-focal-position/README.md) | `rumble-image-focal` | Original MIT; eligible | [Interactive demo](kits/loud/image-focal-position/index.html) | `npm install ./kits/loud/image-focal-position` |
| [Safe Area Overlay](kits/loud/safe-area-overlay/README.md) | `rumble-safe-area` | Original MIT; eligible | [Interactive demo](kits/loud/safe-area-overlay/index.html) | `npm install ./kits/loud/safe-area-overlay` |
| [Sticker Placement](kits/loud/sticker-placement/README.md) | `rumble-sticker-placement` | Original MIT; eligible | [Interactive demo](kits/loud/sticker-placement/index.html) | `npm install ./kits/loud/sticker-placement` |
| [Ruler Units](kits/loud/ruler-units/README.md) | `rumble-ruler-units` | Original MIT; eligible | [Interactive demo](kits/loud/ruler-units/index.html) | `npm install ./kits/loud/ruler-units` |
| [Issue Number Selector](kits/loud/issue-number-selector/README.md) | `rumble-issue-number` | Original MIT; eligible | [Interactive demo](kits/loud/issue-number-selector/index.html) | `npm install ./kits/loud/issue-number-selector` |
| [Pagination Marker](kits/loud/pagination-marker/README.md) | `rumble-pagination-marker` | Original MIT; eligible | [Interactive demo](kits/loud/pagination-marker/index.html) | `npm install ./kits/loud/pagination-marker` |
| [Composing Stick](kits/loud/composing-stick/README.md) | `rumble-composing-stick` | Original MIT; eligible | [Interactive demo](kits/loud/composing-stick/index.html) | `npm install ./kits/loud/composing-stick` |
| [Case Flip](kits/loud/case-flip/README.md) | `rumble-case-flip` | Original MIT; eligible | [Interactive demo](kits/loud/case-flip/index.html) | `npm install ./kits/loud/case-flip` |
| [Proof Wipe](kits/loud/proof-wipe/README.md) | `rumble-proof-wipe` | Original MIT; eligible | [Interactive demo](kits/loud/proof-wipe/index.html) | `npm install ./kits/loud/proof-wipe` |
| [Perforation Strip](kits/loud/perforation-strip/README.md) | `rumble-perforation-strip` | Original MIT; eligible | [Interactive demo](kits/loud/perforation-strip/index.html) | `npm install ./kits/loud/perforation-strip` |
| [Check Digit Stamp](kits/loud/check-digit-stamp/README.md) | `rumble-check-digit-stamp` | Original MIT; eligible | [Interactive demo](kits/loud/check-digit-stamp/index.html) | `npm install ./kits/loud/check-digit-stamp` |
| [Proof Reel](kits/loud/proof-reel/README.md) | `rumble-proof-reel` | Original MIT; eligible | [Interactive demo](kits/loud/proof-reel/index.html) | `npm install ./kits/loud/proof-reel` |
| [Ink Matrix](kits/loud/ink-matrix/README.md) | `rumble-ink-matrix` | Original MIT; eligible | [Interactive demo](kits/loud/ink-matrix/index.html) | `npm install ./kits/loud/ink-matrix` |
| [Find & Replace Press](kits/loud/replace-press/README.md) | `rumble-replace-press` | Original MIT; eligible | [Interactive demo](kits/loud/replace-press/index.html) | `npm install ./kits/loud/replace-press` |

## Install locally

```sh
git clone https://github.com/brajesh31-dev/rumble-press-ui.git
cd rumble-press-ui
npm run check
npm run serve
```

Open the root gallery from the HTTP server. Relative ES-module URLs and artwork references resolve against the served project path. Installing a local original control, such as `npm install ./kits/loud/registration-loupe`, uses the reviewed source folder, not an unverified public package. Confirm exact tag and attributes in that folder's README and `index.d.ts`.

The local umbrella package `@brajesh31-dev/rumble-press-ui` is a private development manifest. Its `index.mjs` supports `getCatalog()` and `createPreview(slug, options)` by loading the manifest and independently mounting a titled, sandboxed iframe; this is not the original-code-only registry entry.

```js
import {getCatalog, createPreview} from './index.mjs';
const catalog = await getCatalog();
console.log(Object.values(catalog).length);
const preview = await createPreview('registration-loupe', {title:'Registration proof',height:'360px'});
document.querySelector('#preview').append(preview);
```

Mount the actual reviewed standalone module for direct component use rather than reaching into an iframe or scraping gallery state. Older originals may have a local pure model import; keep the complete package folder or use an authorized verified archive. Latest eight one-file modules embed CSS and all original geometry, so their single runtime is independently usable without a gallery.

## Native integration and component contracts

```html
<script type="module" src="./kits/loud/registration-loupe/component.js"></script>
<rumble-registration-loupe x="7" y="-5"></rumble-registration-loupe>
```

```js
await customElements.whenDefined('rumble-registration-loupe');
const loupe = document.querySelector('rumble-registration-loupe');
loupe.addEventListener('registration-change', event => {
  const {x,y,distance,aligned,source} = event.detail;
  console.log({x,y,distance,aligned,source});
});
loupe.value = {x:3,y:4}; // read the actual component state
```

Registration Loupe offers bounded offsets, radial tolerance and keyboard/numeric alternatives to dragging. It is a local proof model, not calibrated equipment. Its event is registration-change, not a promise that every Rumble component uses this event. Refer to exact APIs, not guessed common properties or events.

The newer Find & Replace Press is a one-file native edit control:

```html
<script type="module" src="./kits/loud/replace-press/component.js"></script>
<form id="proof">
  <rumble-replace-press name="article" value="INK IN INK. PRINT INK."
    find="INK" replacement="PRINT"></rumble-replace-press>
  <button type="submit">Read draft</button>
  <button type="reset">Restore initial text</button>
</form>
```

Use the element's actual property and named FormData where documented. Latest original controls use form-associated custom element behavior, with native reset/restoration semantics described individually. Not all older original components are form-associated; some expose only semantic custom events and model values. Respect that boundary. Use native input/change for form-compatible state and custom events for control-specific details where available. Preserve semantic labels, native input, keyboard navigation and visible focus when styling. Do not treat local validation or a visual proof as trusted server-side authorization, a real press-control instruction, a calibrated color proof or professional production approval.

See [project architecture](docs/ARCHITECTURE.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING.md) and [expansion roadmap](docs/EXPANSION-PLAN.md). The 78 independent original guides and typed contracts are authoritative at the specific module revision. Existing reference components have independent attribution and the silent preview; their underlying upstream API may differ.

## Accessibility and motion

Keyboard alternatives are essential for expressive graphics. Native controls or labelled focusable semantic targets preserve the actual operation when drag is unavailable. Status text communicates numeric, selected, warning and empty states without relying solely on color. Inherited implementations are preserved; no claim of universal assistive-technology conformance is made without individual observation. Verify reduced motion, focus restoration after changes, keyboard behavior, hit areas and narrow-screen layout for the real consumer.

Use [accessibility guide](docs/ACCESSIBILITY.md) and each actual component guide. Ensure host labels apply to the consumer workflow, not just gallery art. For a form-associated module, native form reset returns documented defaults and disabled fields should not submit. For a model-only control, the host owns submission and persistence.

## Testing and deployment

```sh
npm run check
node --test kits/loud/registration-loupe/model.test.mjs
node --test kits/loud/ink-coverage-proof/model.test.mjs
```

The source gate reads all 102 manifest entries, ensures unique slugs/tags and required files, checks silent-source constraints and upstream notices, runs model tests for the 70 original controls with model files, and checks runtime JavaScript syntax. Hosted CI installs the locked development-only Playwright runtime, runs the actual gallery and isolated previews, exercises real native/keyboard/pointer APIs where appropriate, and verifies Pages. These gates are distinct from package publication and do not establish universal accessibility certification.

Pages is configured to deploy static files through GitHub Actions after source/browser checks. The historical verified run above corresponds to the documented 102-control baseline. Compare exact current workflow revision before stating a new change is live. Preserve test failures rather than skipping or fabricating checks. See [testing guide](docs/TESTING.md).

## Distribution and provenance

The source catalog and public gallery are broader than an original-only registry archive.

| Delivery route | Scope |
| --- | --- |
| GitHub source and Pages | 102 existing controls, original and retained licensed/reference previews |
| Original-code registry packages | 78 explicit original eligible individual controls plus an original-only umbrella, only after exact archive verification |
| npm personal/organization scope | Separate staged or public status per authorized package/version; staging is not public publication |
| GitHub Packages and Releases | Exact original-only package archive, version and release evidence; historical releases preserved |
| Source-backed CDN | Exact immutable source revision and actual allowed entry paths; verify bytes and provenance separately |

Registry inclusion follows `kits/manifest.json` explicit original provenance, not resemblance, title or mere existence in source. The 23 upstream implementations and one reference reconstruction remain gallery/reference-only under this distribution policy. Do not republish their visual assets or source as though wholly authored here. The 78 original components and their typed contracts can be packaged under MIT original-code policy; there is no permission to distribute protected music or unaudited media, including bundled or muted audio. This project intentionally preserves silent behavior. Source and gallery provenance are retained even if an artifact contains only original code.

- The 23 attributed implementations derive from Justin Finkelman's MIT-licensed loud-ui materials, commit `c73c05441e15af83542458f3d46ad6f6dfddc2f5`; original copyright and permission notices remain beside each source.
- Existing thumbnails derive from MIT-licensed ui-sets and retain [their notice](assets/reference-previews/LICENSE.txt).
- Push to Speak is a silent reference interpretation, not the unavailable original code or media. It does not access a microphone; it remains excluded from original-only archives.
- Original source, original code-rendered vector geometry and gallery integration may use the project's MIT terms; no third-party art, recordings or external brand rights are granted.

Read [NOTICE](NOTICE.md), [LICENSE](LICENSE), [release guide](docs/RELEASE.md) and the actual registry/release verification for current delivery. The current enhancement does not assert new package publication without completion evidence.

## Contributing and support

Read [contributing](CONTRIBUTING.md), [support](SUPPORT.md), [code of conduct](CODE_OF_CONDUCT.md) and [security reporting](SECURITY.md). For an issue supply exact commit, tag, concise reproduction, state expected/observed and actual browser evidence. Do not include sensitive production data. Keep main as the maintained branch, maintain original provenance and avoid manufactured file, component, issue or commit counts. Preserve the actual expressive independent interaction rather than replacing it with a generic dashboard or decorative-only variant.
