# Security policy

Report security defects privately through GitHub's private vulnerability reporting interface if available. Include impacted component, reproduction steps, browser/version, an explanation of impact, and a minimal proof; avoid posting credentials, private data, or exploit payloads publicly. We will validate, assess severity, patch affected components, verify regression coverage and issue an advisory where appropriate.

## Scope

The repository is a local-first static interface library. The gallery hosts sandboxed visual previews; demos neither request microphone access nor contact external services. Inherited graphic implementations include preserved upstream MIT licenses. Audio data is omitted, and previews disable playback. Do not interpret visual effects as production authentication, payment or security mechanisms.

## Supported versions

The current main branch is the active development line. Each package is an independently versioned source folder; check the package's README before integration. No unsupported release is represented as secure.

## Before publishing

Verify source manifests, relative URL behavior, JavaScript syntax, licenses, browser behavior and absence of embedded audio payloads using repository tests. Keep third-party dependencies minimal. Do not alter protections or expose access credentials in source, screenshots, build artifacts or issue comments.

## Main-only maintenance

Dependency alerts and scheduled read-only audits should flag actionable vulnerabilities. Because this repository is intentionally maintained with a single main branch, routine version-update PR generation is not configured to spawn automated branches. Review advisory details, test meaningful fixes and commit verified changes according to the repository's one-file history policy. Do not disable security scanning or reduce existing protections.
