# Test and verification guide

Rumble Press uses a layered approach. A passing source gate is an early checkpoint, not a substitute for a browser interaction test.

## Source and package checks

Run `npm run check` from the root. The check parses the exact kit manifest, verifies required paths, detects duplicate slugs and custom-element tags, checks local install commands, confirms optional preview artwork exists, preserves upstream notices, rejects embedded audio data, parses JavaScript and runs model tests wherever present.

Run `node tools/prepare-code-packages.cjs` to stage only explicitly original MIT code for GitHub Packages. The tool checks allowed files, confirms attribution, validates each offline package manifest and generates an original-only umbrella. Inherited code, thumbnail artwork and unavailable/reconstructed references do not appear in this registry staging set. The staging command never publishes.

## Hosted browser verification

The managed GitHub Actions workflow installs the integrity-locked Playwright development runtime, audits that lockfile and downloads Chromium headless shell in the CI environment. It starts a temporary loopback HTTP server under a project-like URL path. Tests block external requests and load the actual gallery and every independent component preview. The original controls also receive direct interactive checks using native keyboard and mouse operations as appropriate.

## Deployment verification

A successful test job builds the static Pages artifact, then the Pages deployment action publishes it. Confirm the actual remote workflow succeeded and the live gallery loads from the repository base path. Distinguish source counts from deployed counts. A new source folder is not a live component until the deployed manifest/browser are checked.

## Handling failures

Preserve genuine failing evidence and fix the defect rather than weakening assertions. If the local browser runtime is missing, use hosted CI rather than retrying denied installer workarounds. Security advisories, accessibility findings, changed upstream notices and missing files should block publication until reconciled.
