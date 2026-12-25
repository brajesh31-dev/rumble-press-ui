# Annotation Pinboard

Add a plain-text local annotation to an original print-proof pinboard. Up to eight pins independently retain position and stable ID. Select a marker, move via pointer drag, arrow keys or native numeric coordinates, and remove selected notes. The drawing is an original abstract print proof; no source document or external annotation service is required.

The value property returns or replaces {pins, selected}. Each note has a stable ID, text up to 70 characters and normalized x/y positions independently clamped 5–95. Invalid/duplicate IDs and blank text are excluded. The readonly result adds current or null. annotation-change bubbles and is composed on actual changed user inputs, details include result and source. Programmatic changes are silent; no attributes are required.

Native marker buttons have stable identity, explicit note/coordinate labels and pressed selection. Keyboard arrows move by one unit; pointer drag captures pointer and clears state on release, cancel and detach. Native select and editable number fields provide a non-drag route. Text is rendered safely through native textContent/output, and marker nodes remain stable during movement. The board is a documented shadow part. Model tests cover independent coordinates, insertion/removal, bounds and safe identity. Browser tests move a selected marker by keyboard, add a note, edit coordinates and remove.

All notes are local in-memory examples; this is not a shared commenting or publishing integration.

## Install and use

From the source root, `npm install ./kits/loud/annotation-pinboard`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-annotation-pinboard></rumble-annotation-pinboard>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
