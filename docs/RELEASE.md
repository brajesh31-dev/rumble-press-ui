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
