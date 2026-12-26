# Project architecture

The gallery entrypoint reads kits/manifest.json and turns each item into a discoverable card. Each source entry preserves the original kit slug, the standalone preview path, source filename, npm install command, element tag, provenance, optional thumbnail and required file list. The catalog does not replace component logic with images: a card opens a local, sandboxed interactive preview.

The inherited visual implementations are preserved under kits/loud/{component}; their preview documents disable audio and block remote connectivity. Original components may use ES modules and isolated pure models. A folder's package metadata identifies all deliverable source and documentation. Its README defines the public interface.

Pages is built as static files under a project-level base path. Internally resolved catalog assets use relative paths; component previews also use relative script and style paths so that deployment under /rumble-press-ui/ does not accidentally load the domain root.

The verification layer validates file existence, input integrity through expected paths and tags, source syntax and attribution. The hosted browser exercises the gallery, independent registrations and interactive states. Browser test dependencies are isolated from deployable source, and the site artifact contains no node_modules or credentials.

## Manifest freshness

The gallery requests the current manifest with a per-load version parameter and no-store cache policy. GitHub Pages caches static files; this keeps component counts consistent with the actual latest deployed artifact, while the gallery script entrypoint has a versioned URL for intentional frontend changes. Failed deployment does not change the public artifact or list unverified components.

## Two runtime families and package boundaries

The manifest is the source of truth for 102 actual source/demo pairs. The reference layer (23 attributed upstream plus one separate silent reference interpretation) remains in the gallery and is excluded from the original-only package policy. The 78 explicitly original entries have module-level provenance, a typed native contract and their own MIT source license. The first 70 use a local model.mjs and separate model.test.mjs; the eight newer modules implement their complete original state, styles and vector geometry in component.js with no external runtime import. Do not copy only a wrapper from a model-based module without its required import.

```mermaid
flowchart TD
  M[Manifest 102 entries] --> G[Isolated gallery previews]
  M --> P{Explicit original provenance?}
  P -->|Yes 78| O[Independent ESM and optional local model]
  P -->|No 24| R[Reference source and gallery only]
  O --> A[Typed code-only archive candidate]
  A --> V[Independent archive and registry verification]
```

The local gallery and original-only registry bundle are separate deliverables. The root index.mjs reads manifest data using a base-relative URL, supplies titled sandboxed previews, and intentionally stays distinct from the original code-only umbrella. A consumer should import the exact component.js (and keep adjacent model.mjs where applicable) and await custom-element definition before assigning properties. The 70 model-based originals generally expose a normalized value and source-specific composed events, not native form association. The eight one-file native editors support ElementInternals where implemented; consult each exact API/typed declaration instead of inferring form participation or event names.

## State ownership and security

State, active selections and visual changes are local to the element. A property assignment may normalize and render silently; explicit action methods can be event-generating. Derived model values and returned arrays/objects should not be interpreted as authenticated or externally persisted results. Native input and form serialization, where provided, use browser semantics. Keys, labels, numeric bounds and text normalization are part of component-specific contracts. A host owns trusted validation, authorization, storage and any external action. Do not depend on private shadow DOM details as a public API; supported parts, properties, methods and typed events are documented independently. No protected music or recordings are included in the runtime design; keep existing silent-source constraints and exact attribution.
