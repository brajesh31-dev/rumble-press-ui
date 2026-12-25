# Contributing to Rumble Press

Rumble Press emphasizes expressive and purposeful print interaction: physical motion, bold contrast, halftone detail and independent state without sacrificing accessibility.

## Development workflow

1. Read the component's README and inspect its actual behavior in the gallery.
2. Make one meaningful change; avoid generated filler and duplicate controls.
3. Give each independent component its own folder, package metadata, preview, source, tests and API documentation.
4. Use stable native semantics and labels, clear keyboard interactions, visible focus, no hover-only actions and a reduced-motion alternative.
5. Preserve the 23 attributed MIT implementations and their notices. Original code must be separately identified. Do not introduce protected audio or recordings.
6. Run npm run check and interactive browser tests before publication. Document genuine limitations, actual changes, and test evidence.
7. Keep source paths relative to the gallery so Pages deployments under a project URL work without rewriting.

## Design review

Show the initial, interaction, selected, disabled, reset and small-screen states when applicable. Explain why the interaction improves usability rather than simply increasing visual complexity. Any new control must solve a distinct problem; changing colors or labels alone does not count as a new component.

## Commit policy

The maintained branch is main. Each commit changes one real file, and uploads are grouped in tested batches. External contributions can be reviewed through GitHub pull requests; maintainers merge genuine improvements only after verification.
