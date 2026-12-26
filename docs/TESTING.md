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

## Verified baseline and exact inventory

At commit 1637ef2733e50d182f273b5a9d7d42248b89bfb0, [source/browser contract run 51877034015](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51877034015) and [Pages run 51877033995](https://github.com/brajesh31-dev/rumble-press-ui/actions/runs/51877033995) succeeded. This is a 102-entry inventory: 24 reference gallery controls and 78 explicitly original. Of the originals, 70 include an isolated model.test.mjs and model.mjs; the eight newer self-contained modules have no separate model dependency. Specific browser interactions live in tools/browser-check.cjs. Do not count the unimplemented 177 roadmap as tested; a later documentation or distribution commit requires its own observed workflow outcome.

### Independent native-editor scenarios

| Control | Required observed behaviors | Form or model boundary |
| --- | --- | --- |
| [Composing Stick](../kits/loud/composing-stick/README.md) | actual insertion/backspace, cursor movement, explicit impression | read actual committed proof value/events |
| [Case Flip](../kits/loud/case-flip/README.md) | four text conversions using real source values, Unicode cases | current transformed output, not artwork |
| [Proof Wipe](../kits/loud/proof-wipe/README.md) | real range at endpoints, native keyboard and pointer | numeric reveal where named |
| [Perforation Strip](../kits/loud/perforation-strip/README.md) | deplete actual item, undo restores, disabled/bounds | remaining stable local IDs |
| [Check Digit Stamp](../kits/loud/check-digit-stamp/README.md) | actual check-digit calculation, invalid claim and form validity | does not fabricate approved proof |
| [Proof Reel](../kits/loud/proof-reel/README.md) | draft/commit distinction, undo/redo, branch truncation | actual committed text |
| [Ink Matrix](../kits/loud/ink-matrix/README.md) | keyboard and pointer cells, inversion/rotation, actual pixel matrix | normalized local bitmap |
| [Find & Replace Press](../kits/loud/replace-press/README.md) | literal query, next/all, case, special punctuation, oversized edit rejection | actual source text, query change not mutation |

This table is a regression contract, not a claim that every scenario was freshly repeated on every platform. Use two independent instances, document actual DOM/typed values and events, check responsive layout and no external requests. Record error and focus behavior. For a model-based control separately run its real model test and compare the browser event/result with deterministic expected values where metrics allow. Text-size measurement fixtures use deterministic measurement stubs; actual canvas/font metrics must be verified in the consumer browser, not assumed identical.

### Registry delivery checks are separate

The 78 explicit original code candidates and umbrella require exact archive allowlists, typed declarations, original-only provenance, no attributed previews or audio, offline install and separately observed package visibility/version. npm stage is distinct from public npm publication. GitHub Pages source success does not itself establish registry or release success. Verify CDN byte equality from an immutable source revision. Document exactly what failed and preserve output; no dummy results or duplicate releases.
