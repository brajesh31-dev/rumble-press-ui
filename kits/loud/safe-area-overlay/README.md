# Safe Area Overlay

An original geometric content box moves on a page preview with an adjustable symmetric safe area. The sample box occupies 28% width and 22% height. Native x/y controls move it anywhere within page bounds, while the safe margin ranges 5–30%. All four signed edge clearances are independently calculated. Contact with a boundary is allowed; a negative clearance records the corresponding violation. A separate toggle hides or shows the actual safe guide while all geometric checks continue unchanged.

The margin, x, y and guides attributes initialize local state. value returns/replaces normalized inputs. result includes box dimensions, four signed clearances, violated edge names and inside status. safe-area-change bubbles and is composed for actual user changes with a changed field source. Programmatic updates are silent. Results are copies and each instance is isolated. Unlike the bleed size calculator, this is a placement validation proof relative to existing page bounds, not physical trim dimensions or prepress instructions.

Labeled native sliders and a pressed guide toggle provide keyboard access; the visual proof is supplementary and hidden from assistive technology because explicit output reports within/outside and violated edge names. The object color adds a redundant visual warning. Reduced motion disables placement transitions. Model tests cover all four edges, inclusive contact, bounds and guide independence. Hosted browser checks boundary violations and guide visibility without altering the result. No file export or printing service is involved.

## Install locally

From the source root, `npm install ./kits/loud/safe-area-overlay`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-safe-area></rumble-safe-area>
```

Run `npm run check` in its folder. The package includes original source and types; public registry publication is verified separately. The standalone preview is silent and local.

Original Brajesh Kumar code, MIT.
