# Leading Caliper — installation and integration

Compare actual CSS line-height against independently selected font size across a two-to-five-line editorial proof.

**Published code-only version:** `@brajesh31-dev/rumble-leading-caliper@0.1.0`. The 82-control [registry workflow](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51777452882) completed successfully; the package listing and integrity checks were verified. The package allowlist contains original component code and typed declarations only; HTML previews, model tests and reference media are source-tree material, not bundled runtime assets.

## GitHub Packages

Configure the scope in your authenticated npm environment:
```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```
After the exact version is visible in GitHub Packages, install it:
```sh
npm install @brajesh31-dev/rumble-leading-caliper@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```
Use authorized read:packages authentication as necessary. Never put a token in tracked configuration. This is **GitHub Packages**, not the public npmjs registry.

## In a module application
Use a bundler or another resolver for bare package names. The import registers the custom element; the markup mounts the local specimen:
```js
import '@brajesh31-dev/rumble-leading-caliper';
```
```html
<rumble-leading-caliper></rumble-leading-caliper>
```

In a checked-out source tree, open the component demo via the repository server, or use the relative ES module from the component folder:
```html
<script type="module" src="./component.js"></script>
<rumble-leading-caliper></rumble-leading-caliper>
```

## Local development and verification

From the repository root run `npm install ./kits/loud/leading-caliper`. From the component directory run `npm run check`; this checks source syntax and the deterministic model tests. In the browser, exercise the real user interaction in the [worked example](WORKED-EXAMPLE.md), then mount a second independent instance and confirm its separate state. [API and state](API-STATE.md) describes the contract; [accessibility](ACCESSIBILITY.md) lists manual keyboard checks.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/leading-caliper/index.html)
