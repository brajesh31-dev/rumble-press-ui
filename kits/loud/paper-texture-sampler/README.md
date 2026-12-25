# Paper Texture Sampler

An original printable stock specimen renders actual local vector patterns over cream, newsprint, bright stock, or rose stock. The selected stock changes base color, while fiber, speckle, and laid patterns use independently selected geometry. Density adjusts both pattern spacing and opacity; angle rotates the surface pattern without changing the stock material. The SVG is generated solely from fixed authored shapes rather than downloaded images or textures.

The paper, texture, density and angle attributes supply initial state. The value property normalizes independent state; result additionally provides color, spacing and opacity. Density is bounded to whole numbers 0–100, angle to 0–180. The model maps density to spacing 12–3 units and opacity 0–0.6. texture-change is composed and bubbles with the result and actual changed field. Programmatic updates remain silent.

Labeled selects expose the stock and pattern choices; native ranges have visible numeric values and keyboard adjustment. The preview is labeled, with its material result reported outside the texture to avoid relying on pattern recognition alone. A zero-density specimen intentionally has no visible pattern. Tests verify that material and pattern choices remain independent, that spacing/opacity change with density, and that invalid inputs are normalized. This is a local visual approximation: actual production texture varies with substrate, coating, lighting, and physical ink conditions.

## Install and use

From the source root, `npm install ./kits/loud/paper-texture-sampler`. Import in a browser:

```html
<script type="module" src="./component.js"></script>
<rumble-paper-texture></rumble-paper-texture>
```

The local package includes source and typed API. Run `npm run check` in its folder. Registry publication contains original code only and is verified separately. No network service or audio is used.

Original Brajesh Kumar code, MIT.
