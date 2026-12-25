# Big menu — local-only installation

This local inherited visual component retains the upstream source's custom-element tag. Original author: Justin Finkelman; [exact upstream MIT source](https://github.com/finktheartist/loud-ui/blob/c73c05441e15af83542458f3d46ad6f6dfddc2f5/dropdown/dropdown.js). Preserve [the upstream license](LICENSE-UPSTREAM.txt) and attribution. Rumble Press renames its display label and removes audio payloads/playback. It is intentionally excluded from public code-only registry publication.

## Local source install

From an authorized checkout of this repository root:
```sh
npm install ./kits/loud/big-menu
```

Serve the source tree and open the [standalone preview](https://brajesh31-dev.github.io/rumble-press-ui/kits/loud/big-menu/index.html). The component folder also supports the local classic-script example:
```html
<script src="./component.js"></script>
<loud-dropdown label="Sort by" options="Newest,Oldest,Price,Name"></loud-dropdown>
```

The exact local package metadata is `@brajesh31-dev/braj-loud-big-menu@0.1.0`. No public npm or GitHub Packages install command is claimed for this excluded component; use the checked-out local source and its license terms.

## Verify the local specimen

Open dropdown and select Newest then Name; observe displayed selection. No external product catalog is queried.

From this component directory run `npm run check`. In a separate local browser preview, exercise the actual supported controls using the keyboard and pointer where appropriate, inspect focus and responsive behavior, and compare a second instance. Do not infer real external actions from a fictional preview.

[Existing component guide](README.md) · [Source demo](index.html)
