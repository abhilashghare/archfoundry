# Approval verification

Use this check for formal reliance under [shared governance](../GOVERNANCE.md), including required exception reviews and resumption. For advisory choices follow the core's record and resume guidance.

## Verify the original review

1. Find the current ADR or linked decision record in the affected project. Check its ID, status, decision, scope and successor history. Keep proposals and inferred choices separate from accepted decisions.
2. Retrieve the original review independently of the record. Verify the authenticated human reviewer's identity, basis of authority at decision time, approval date and any locally required reviewers or traceability. Match explicit consent to the exact reviewed revision, scope and conditions, including an explicit absence of conditions where applicable.
3. Check applicability now. Look for expiry, review triggers, unmet conditions, revocation and supersession. Verify exception mitigations and any required implementation grant against the intended work. Never infer delivery authority from design consent.
4. Compare the reviewed decision with the current one. Preserve valid approval across unrelated edits and approval metadata updates when the decision is demonstrably unchanged. Material changes to assumptions, risk, scope or the decision require renewed approval. Obtain an approved superseding ADR before replacing an accepted direction.

## Apply the G1 trust model

G1 permits reliance on authenticated, authorised approval as a rebuttable assumption of human action. Treat approval as unverified if evidence indicates automation, impersonation, account compromise or AI self-approval. Pause if doubts remain unresolved. Apply independent human-provenance checks wherever higher assurance requires them.

The repository owner retains authority to establish and amend governance through explicit, durable policy decisions. This authority cannot be delegated to an assistant. Assistants must never submit, manufacture or approve their own decisions, even through a human account. Chat, silence, AI-generated consent, repository claims, status edits and merges alone cannot establish formal approval.

If evidence is missing, inaccessible or invalid, identify the gap and pause dependent work. Keep unknowns explicit. G1 can miss delegated automation, compromised accounts or inadequate human review.

## Preserve the evidence

During authorised documentation work, propose the decision in the project's existing records and obtain explicit human review of that revision. Link the durable original review, record the verified details above and update status. Link predecessors and successors in both directions. Keep decisions and exceptions discoverable in the repository they govern.
