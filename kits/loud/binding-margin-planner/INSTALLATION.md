# Binding Margin Planner — installation and integration

Use for a facing-page editorial diagram that distinguishes symmetric content dimensions from physical gutter orientation.

**Published code-only version:** `@brajesh31-dev/rumble-binding-margin-planner@0.1.0`. The 76-control [registry workflow](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51772298446) completed successfully; the package inventory was verified as 52 original controls plus the umbrella. This release includes original component code and typed declarations only; HTML previews, model tests and reference media are source-tree material, not bundled runtime assets.

## GitHub Packages

Configure the scope in your authenticated npm environment:
```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```
Then install the exact verified version:
```sh
npm install @brajesh31-dev/rumble-binding-margin-planner@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```
Use authorized read:packages authentication as necessary. Never put a token in tracked configuration. This is **GitHub Packages**, not the public npmjs registry.

## In a module application
Use a bundler or another resolver for bare package names. The import registers the custom element; the markup mounts the local specimen:
```js
import '@brajesh31-dev/rumble-binding-margin-planner';
```
```html
<rumble-binding-margin></rumble-binding-margin>
```

In a checked-out source tree, open the component demo via the repository server, or use the relative ES module from the component folder:
```html
<script type="module" src="./component.js"></script>
<rumble-binding-margin></rumble-binding-margin>
```

## Local development and verification

From the repository root run `npm install ./kits/loud/binding-margin-planner`. From the component directory run `npm run check`; this checks source syntax and the deterministic model tests. In the browser, exercise the real user interaction in the [worked example](WORKED-EXAMPLE.md), then mount a second independent instance and confirm its separate state. [API and state](API-STATE.md) describes the contract; [accessibility](ACCESSIBILITY.md) lists manual keyboard checks.

[Source guide](README.md) · [Typed declarations](index.d.ts) · [Model fixtures](model.test.mjs) · [Live standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/binding-margin-planner/index.html)
