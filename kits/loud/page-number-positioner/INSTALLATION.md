# Page Number Positioner — installation and integration

Place an illustrative folio on a conventional left-to-right bound page, resolving inside/outside positions from recto/verso while keeping number, vertical edge and inset independent.

**Original-code package coordinate:** `@brajesh31-dev/rumble-page-number-positioner@0.1.0`. Check the repository release and actual GitHub Packages listing for availability before installing. The coordinate is from the reviewed source manifest; it does not attest to publication. The package allowlist contains original component code and typed declarations only; HTML previews, model tests and reference media are source-tree material, not bundled runtime assets.

## GitHub Packages

Configure the scope in your authenticated npm environment:
```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```
After the exact version is visible in GitHub Packages, install it:
```sh
npm install @brajesh31-dev/rumble-page-number-positioner@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```
Use authorized read:packages authentication as necessary. Never put a token in tracked configuration. This is **GitHub Packages**, not the public npmjs registry.

## In a module application
Use a bundler or another resolver for bare package names. The import registers the custom element; the markup mounts the local specimen:
```js
import '@brajesh31-dev/rumble-page-number-positioner';
```
```html
<rumble-page-number></rumble-page-number>
```

In a checked-out source tree, open the component demo via the repository server, or use the relative ES module from the component folder:
```html
<script type="module" src="./component.js"></script>
<rumble-page-number></rumble-page-number>
```

## Local development and verification

From the repository root run `npm install ./kits/loud/page-number-positioner`. From the component directory run `npm run check`; this checks source syntax and the deterministic model tests. In the browser, exercise the real user interaction in the [worked example](WORKED-EXAMPLE.md), then mount a second independent instance and confirm its separate state. [API and state](API-STATE.md) describes the contract; [accessibility](ACCESSIBILITY.md) lists manual keyboard checks.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Local standalone preview](index.html)
