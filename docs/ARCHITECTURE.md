# Project architecture

The gallery entrypoint reads kits/manifest.json and turns each item into a discoverable card. Each source entry preserves the original kit slug, the standalone preview path, source filename, npm install command, element tag, provenance, optional thumbnail and required file list. The catalog does not replace component logic with images: a card opens a local, sandboxed interactive preview.

The inherited visual implementations are preserved under kits/loud/{component}; their preview documents disable audio and block remote connectivity. Original components may use ES modules and isolated pure models. A folder's package metadata identifies all deliverable source and documentation. Its README defines the public interface.

Pages is built as static files under a project-level base path. Internally resolved catalog assets use relative paths; component previews also use relative script and style paths so that deployment under /rumble-press-ui/ does not accidentally load the domain root.

The verification layer validates file existence, input integrity through expected paths and tags, source syntax and attribution. The hosted browser exercises the gallery, independent registrations and interactive states. Browser test dependencies are isolated from deployable source, and the site artifact contains no node_modules or credentials.

## Manifest freshness

The gallery requests the current manifest with a per-load version parameter and no-store cache policy. GitHub Pages caches static files; this keeps component counts consistent with the actual latest deployed artifact, while the gallery script entrypoint has a versioned URL for intentional frontend changes. Failed deployment does not change the public artifact or list unverified components.
