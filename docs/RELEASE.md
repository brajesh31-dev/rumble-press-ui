# Maintainer release checklist

A release represents an actually verified snapshot. Do not create tags, releases or public package claims for arbitrary commit counts.

1. Reconcile component manifest against actual independent files and package commands.
2. Run source syntax, model, attribution and documentation checks.
3. Confirm interactive browser tests against the candidate artifact with external requests blocked and no audio payloads.
4. Confirm that Pages deploys correctly at the project base path and that the expected gallery count matches the verified source.
5. Review the original-only package staging set; no upstream visuals, thumbnails or unlicensed reconstructions belong in that registry release.
6. Update the changelog with genuine capabilities and limitations.
7. Use the manually invoked release workflow with a legitimate semantic version after the preceding checks pass.
8. Use the package workflow with its explicit publish input only when intended. Confirm package creation and visibility from GitHub; do not describe the dry-run as a published artifact.
9. Verify the actual public repository, live demo and package links. Maintain the original kit provenance and the one-file commit history.

## Incremental package versions

New independent original packages may start at 0.1.0; the umbrella follows the root package version and must receive a genuine version increase when its contents change. Re-running publication checks existing registry integrity and skips only verified identical versions. An existing tag with different bytes is a blocker, not permission to overwrite. The publish workflow refuses ambiguous registry responses.

## Exact existing-control preview delivery

Rumble Press has 102 existing interactive gallery entries, including 78 independently authored original-code controls and 24 attributed inherited or reconstructed reference entries. The historical 177-control roadmap is separate. The reference controls remain available in the source gallery only; the original-code-only registry package pipeline expressly excludes all inherited and reference implementations, their preview images, unrelated assets and any audio. Copyright and license notices for inherited software remain with the source. The original-code MIT grant applies to the explicitly identified original implementations.

The existing 28 source releases are preserved. A new labelled preview version, 1.0.0-preview.1, is separate from an eventual production version and from existing 0.1.0 component versions. The original-code umbrella name remains rumble-press-code, while original individual names remain rumble-<slug>. The new manifests are generated in isolated archive directories and do not change the committed private development manifests.

| Surface | Intended scope | Verification |
| --- | --- | --- |
| GitHub Packages | 78 original individual versions plus one umbrella | Exact archive checks, actual public package visibility, existing versions untouched |
| GitHub Releases | 79 named v1.0.0-preview.1 prereleases | Exact commit, archive, SHA-256 checksum, evidence per release |
| Personal npm | 79 stages under the existing personal scope | Stage IDs, version, archive hash and actual registry validation |
| Organization npm | 79 stages under the existing organization scope | Same independent registry proof |
| GitHub-backed jsDelivr | 78 original runtime entry URLs and required original models | Immutable source byte comparisons |
| npm-backed jsDelivr | Verified public npm versions only | Requires separate owner approval and registry/CDN verification |

[Preview package directory](DELIVERY-MATRIX.md) lists the actual names. All new distribution work remains code-only; no registry artifact is counted solely because a source manifest, preview link or planned tag exists. The maintainer must separately approve npm stages through npm's normal review/authentication process. No direct npm publication is part of the GitHub workflow or staging task.

~~~mermaid
flowchart TD
    A[Verified source with 102 gallery entries] --> B[78 original implementations]
    A --> C[24 attributed reference demos]
    C --> D[Gallery/source only]
    B --> E[Original code, types, local model and docs]
    E --> F[Archive inventory and offline install]
    F --> G[Public GitHub registry and named prerelease]
    F --> H[Personal and organization npm stages]
    H --> I[Separate owner approval before public npm version]
    B --> J[Immutable GitHub-backed CDN]
~~~

Existing single-file and model-based components retain their actual runtime structure: the former require only component.js, while older modules import their adjacent original model.mjs. Do not present an older module as dependency-free from its own adjacent source; the runtime has no third-party dependencies, but may include that local model. The package's generated exports expose the exact code and declaration, and the umbrella has a lazy module loader and original-only catalog.

Archive evidence records the exact revision, copied source checksums, generated umbrella entry checksums, package file inventory and excluded reference count. The read-only preview integrity workflow must not publish. The separate manual publication workflow requires exact successful CI, Pages and archive verification at the intended main revision before creating public GitHub packages or new release tags. Failed or ambiguous registry operations stop rather than being retried blindly. Preserve tags and versions once published.


## Actual preview delivery checkpoint and npm restriction

The [successful original-code-only preview workflow](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51905514172) published 79 v1.0.0-preview.1 GitHub Packages versions with independently matching 79 named prerelease archives and checksums. The 28 historical releases were not modified. Public GitHub package visibility was checked across the three filtered package-list pages. The source is 79a4d5eca8a24efc9c6d8596b4a1c71ad8f7e3c2.

Of the 158 requested npm stages, 50 were accepted (25 per scope). The registry then refused both workflows' next reservation for Page Map because the account's pending package-reservation limit was reached. The remaining 108 are not submitted; no old or failed stage will be blindly retried. The maintainer can review and approve existing stages with normal 2FA, freeing capacity. See [npm staged publishing](https://docs.npmjs.com/staged-publishing/) and [the delivery matrix](DELIVERY-MATRIX.md). Check actual registry capacity and artifact identity again before proceeding. The exact code archives remain unchanged and are locally verified.
