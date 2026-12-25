# Proof Approval

Three original drawn press proof revisions share a local comparison desk. The selected state changes poster composition and revision note. Approve, request changes, or return the selected version to review. Only one version may be approved: approving another returns the prior approved version to review without discarding any other revision's changes status.

The selected attribute accepts A, B or C, default B. The value property is a state object {selected, records}; records map each revision to review, approved or changes. Invalid revision values normalize to B and duplicate imported approvals normalize to at most one. The readonly result adds currently approved revision (or null) and the selected current status. The approval-change event bubbles across the shadow boundary for actual user interactions; detail includes the result and source. Programmatic property and attribute updates do not dispatch synthetic user events.

Native buttons work by keyboard and expose active revision via aria-pressed. Revision-specific text, a stamped status and live output are redundant cues. The proof shadow part exposes the illustration for layout customization. The component cleans up listeners on detach and reduces stamp motion when requested.

The model tests verify mutual exclusion, revocation and imported duplicate handling. Hosted browser checks exercise independent revision state, approval replacement and return to review. It is a local example, not a service that signs, authorizes or submits external production approval.

## Install and use

From the source root, `npm install ./kits/loud/proof-approval`. Import directly in a native browser:

```html
<script type="module" src="./component.js"></script>
<rumble-proof-approval></rumble-proof-approval>
```

The local package includes source and types. Registry publication is original code only and depends on the verified workflow. Run `npm run check` from the component folder. The standalone HTML preview is silent and does not contact a service.

Original Brajesh Kumar code, MIT. No external image or audio assets.
