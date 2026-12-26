# Accessibility design and verification

The gallery uses a normal document heading structure, visible focus indicators, labeled search and filters, native links, and textual source and component counts. It exposes standalone previews with meaningful iframe titles. Motion transitions honor reduced-motion preferences in the gallery.

## Original components

Each new interaction must be usable through a non-drag path where practical. Native form controls and buttons are preferred over generic clickable containers. For custom behavior, provide explicit focus and keyboard alternatives. Numeric inputs can expose precise values in graphics-first interfaces. State must be represented by visible text, not color alone. Custom events should carry current semantic state across the shadow boundary, and components must clean up event listeners when disconnected.

- Registration Loupe: arrow movement, Shift accelerators, editable axes and explicit alignment.
- Ink Coverage Proof: native labeled channel ranges, limit input and fit action.
- Signature Imposition: ordinary select and previous/next/flip buttons, visible page numbers.
- Crop Window: direct arrows on crop and focused corners, numeric rectangle inputs.
- Bleed Calculator: labeled physical dimensions and units, textual derived sizes.
- Grain Direction Guide: independent native buttons, text relationship and reduced motion.
- Press Sheet Nesting: native dimension inputs and orientation select, readable exact count/utilization and reduced-motion layout transitions.
- Fold Route: independent fold axes, undo/reset buttons, textual panel layering and reduced-motion choreography.
- Dot Gain Curve: native labeled knot/sample ranges, text output and gain, graph label and motion-safe marker.
- Press Queue: drag alternatives through explicit move arrows, native lifecycle buttons, status text and focus restoration.

- Ink Density Gauge: native ranges with explicit labels, signed numeric offset, band verdict and motion-safe gauge needle.
- Spot Color Mixer: native selects/range/batch input with gram/hex outputs and complementary swap button.

- Knockout Proof: native coordinate sliders, explicit mode buttons, exact textual ink-area and overlap results.
- Halftone Screen: native labeled parameter sliders, shape selection with pressed state, vector proof label and text output.

- Proof Approval: native revision and status buttons, explicit pressed state, readable stamp and approved-revision output.
- Print Run Counter: native batch actions, accessible meter value, textual pending/overrun and separate good/rejected totals.

- Color Separation Viewer: native CMYK channel checkboxes, selectable regions/modes and exact independent channel/total output.
- Page Creep Estimator: keyboard sheet and caliper inputs, pressed compensation state and text displacement, reduced-motion anchor.

- Die-Cut Outline: labeled vertex buttons and numeric inputs, explicit selected state, arrow/Shift accelerators and pointer-capture cleanup.
- Binding Margin Planner: six native numeric fields, pressed binding direction and exact readable content dimensions.

- Letterpress Kerning Bench: native pair buttons and range inputs, explicit selected pair and spacing outputs without color dependence.
- Column Grid Composer: native column buttons with width/weight labels, pressed state, focus restoration and exact numeric track sizes.

- Type Scale Composer: labeled numeric inputs, exact semantic token text, pressed level buttons and reduced-motion font transitions.
- Footnote Index: two linked native reference/row button views, stable identities, focus restoration and live numbering.

- Page Map: native page buttons with current-page semantics, arrow-grid navigation, accessible count and mode and focus restoration.
- Baseline Grid: labeled interval/leading/offset ranges, pressed snap state, visible signed error differences and reduced-motion adjustment.

- Publication Calendar: native month/day buttons, pressed date state, cross-month keyboard navigation and ISO date/weekday text.
- Caption Anchor: labeled native controls, independently visible geometric boundary warning, safe text rendering and reduced-motion placement.

- Swatch Ledger: native swatch buttons with name/hex and pressed state, accessible color/name insertion, focus restoration and text-only safe names.
- Editorial Priority Matrix: labeled marker buttons, arrow key alternatives, pointer capture lifecycle, native ranges and textual quadrant.

- Proof Checklist: native checked state, explicit filters, group-specific actions and overall progressbar value.
- Drying Rack Timer: native slot/action buttons, exact status and remaining time, accessible completion meter and silent lifecycle cleanup.

- Trapping Inspector: two native numeric range controls, pressed extension-direction selection and readable gap/meet/overlap result.
- Sheet Stock Selector: native stock selector and bed fields, rotation action, text fit/clearance warning and reduced-motion rectangle.

- Registration Grid: four native independently labeled markers, arrow key controls, separate X/Y ranges, explicit point/global alignment and radial error.
- Plate Rotation Lock: native angle range, pressed lock state, explicit direction buttons, raw and effective angle text and motion reduction.

- Ink Inventory Tray: labeled reservoir buttons with exact quantity/low state, native batch/threshold fields and reduced-motion fill.
- Annotation Pinboard: native marker buttons and numeric controls, keyboard alternatives, safe text and pointer-capture cleanup.

- Headline Fit: native editable specimen, width/size ranges, pressed auto fit and actual measured fit text.
- Tab Stop Ruler: three independently labeled native handles, keyboard/numeric alternatives, pointer capture cleanup and readable exact stop positions.

- Glyph Specimen: native search and labeled glyph buttons, Unicode text, grid arrow keys and focus restoration.
- Line Break Editor: native individually labeled break buttons, pressed state, text warning and focus preservation.

- Optical Margin Switch: labeled sample selector/offset range, pressed hanging state, explicit pixel shift and motion reduction.
- Inline Markup Stamp: native word and mark buttons, explicit pressed states, text-only output and focus restoration.

- Text Wrap Ruler: native textarea and width/font ranges with actual measured line count, explicit overflow and widow text.
- Grid Snap Tool: native draggable tile with keyboard/numeric alternatives, exact coordinates, pressed snap state and pointer cleanup.

- Job Waste Ratio: native labeled accepted/reject/limit inputs, textual empty/threshold result and reduced-motion direct bar.
- Asset Contact Sheet: native search/category/order controls, explicit preview pressed state, stable selection, text count and focus restoration.

- Spread Divider: focusable separator with actual orientation/value, arrows and Home/End, pointer capture cleanup and visible complementary percentages.
- Print Label Maker: labeled native title/code/format, exact per-field budgets, explicit validity and safe text rendering.

- Color Contrast Proof: two native color fields, explicit ratio and threshold status, keyboard-accessible swap and text-size controls.
- Paper Texture Sampler: independently labeled stock, pattern and native range controls, explicit numerical surface status.

- Press Temperature Band: three independently labeled native sliders with explicit band membership, limits and deviation.
- Leading Caliper: native size, leading and line-count controls; explicit measurements, potential overlap warning and reduced-motion proof.

- Column Balance: labeled native split slider, accessible optimize button, explicit column height totals and current/best absolute difference.
- Word Spacing Proof: local labeled text input and two native ranges, explicit separate spacing contributions with actual typographic samples.

- Hanging Indent: labeled native continuation and hanging offsets, edge selector, signed first-line and outside-edge status.
- Drop Cap Composer: labeled letter, integer line-span, gutter and print treatment, explicit cap dimension and reduced-motion transitions.

- Citation Marker: synchronized native inline and sidebar buttons, aria-pressed/current state, named previous/next and explicit local source detail.
- Epigraph Layout: native quote, alignment and width fields, attribution toggle exposes pressed state, semantic figure/blockquote and reduced-motion transitions.

- Story Deck Sorter: native sort/filter selects, stable selection, visible selected state, pressed reverse/card controls and explicit filtered selection status.
- Headlines Compare: independent editable strings, shared native size range, explicit measurable comparison, non-destructive selection buttons and inspectable overflow.

- Masthead Alignment: keyboard and pointer parity, native position ranges, named anchors, explicit snap state and real actual coordinate output.
- Page Number Positioner: keyboard-native page/edge/alignment/inset controls and explicit recto-verso resolved placement output, reduced-motion transitions.

- Image Focal Position: native x/y focal ranges and aspect selector, keyboard reset, original image alternative text and explicit positioning.
- Safe Area Overlay: native margin and content coordinates, guide toggle pressed state, explicit all-edge validation and reduced-motion proof.

- Sticker Placement: native selection/ranges and keyboard/pointer movement, independent pressed state, explicit collision count and reset.
- Ruler Units: labeled numeric and unit controls with three explicit converted outputs, common physical bound and reduced-motion capped illustration.

- Issue Number Selector: labeled year/season/issue controls, named season navigation and disabled range endpoints, pressed format state and explicit identifier.
- Pagination Marker: native page buttons, aria-current page state, inert text gaps, endpoint disablement, retained focus and explicit current/total output.

## Latest one-file controls: native editing and keyboard behavior

The 102-control baseline now includes eight independent native-editor modules beyond the 94 milestone. Their interaction contracts are distinct:

- [Composing Stick](../kits/loud/composing-stick/README.md): native text-sort and caret actions, backspace, committed imprint event and visible current draft/caret state. Do not hide labelled output or the keyboard alternative.
- [Case Flip](../kits/loud/case-flip/README.md): actual source text and mode selection; expose the transformed text in literal readable output, not solely paper motion.
- [Proof Wipe](../kits/loud/proof-wipe/README.md): real numeric reveal and pointer/keyboard range; verify endpoints and cancellation/reset in the consuming form.
- [Perforation Strip](../kits/loud/perforation-strip/README.md): native proof ticket depletion and undo; verify depleted/available states and remaining IDs independently of torn-paper appearance.
- [Check Digit Stamp](../kits/loud/check-digit-stamp/README.md): actual body and claimed-digit inputs; incorrect claims remain explicit, and native form validity must not treat a visual stamp as successful.
- [Proof Reel](../kits/loud/proof-reel/README.md): editable draft, explicit commit and history controls, undo/redo and visible branch/boundary states.
- [Ink Matrix](../kits/loud/ink-matrix/README.md): real bitmap and keyboard-operable grid, active-cell focus, fill/transform controls and textual pixel state.
- [Find & Replace Press](../kits/loud/replace-press/README.md): native text/search/replacement/case fields, actual match count, and disabled or refused edit states; a query is not a committed text change.

For form-associated modules, verify enabled named FormData, disabled omission, native form reset and restoration independently. Read state after the real operation rather than inferring it from animation. Older original model-based controls may not participate in forms; do not add a fake input to satisfy an accessibility checklist. Keep keyboard focus visible at browser zoom and small device widths, and ensure reduced motion removes nonessential interpolation without changing actual state.

## Inherited components

Original licensed behavior is preserved. This preservation does not establish complete assistive-technology conformance. Use the documented element names, provide accessible labels as supported, and verify each element in its actual consuming context. If an upstream component has an inaccessible interaction, document the issue and propose a specific verified repair without erasing provenance.

## Test matrix

Check keyboard-only navigation; visible focus; pointer and keyboard parity; alternate input methods; resizing; high contrast; reduced motion; browser zoom; initial and terminal states; error, disabled or reset behavior as applicable; exposed names and status. Do not claim certification based only on static source or a visual screenshot.
