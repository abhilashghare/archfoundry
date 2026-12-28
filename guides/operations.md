# Project controls and recovery

[Install](install.md) · [Quick Start](../README.md#quick-start) · [Release record](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0)

## Optional governance

The tested Codex Personal trial used standalone mode without optional governance. The Advisory and Strict examples below are configuration illustrations, not tested installation results. Installing the skill does not activate a policy. Personal or Shared controls file visibility independently of decision authority. Mandatory organisational, security and project rules always apply.

For authorised adoption, first check existing policy, other skills and their pins. Reuse a compatible policy. If none exists, copy the complete verified `governance/` folder from the same v0.1.0 archive to a separate location such as `.archfoundry/governance/`. Keep the MIT notice. Apply the [visibility and byte checks](install.md#choose-visibility) to each new file before copying. Verify all three files against their original manifest entries:

- `governance/GOVERNANCE.md`
- `governance/references/approval-verification.md`
- `governance/references/decision-classification.md`

Record the revision and project-relative path in your pin. Preserve stricter rules and authorised opt-outs. A Personal trial must not change tracked policy or instructions. If private loading is unavailable, stop dependent setup.

### Advisory example

For a new adoption with no stricter rule or established preference, an authorised owner can add this to the project's existing policy. Example paths assume a project-root `POLICY.md`. Adapt roles and paths to real project records.

```text
Scope: AI-assisted engineering in this project
Mode: advisory
Decision authority: project owner
Policy: .archfoundry/governance/GOVERNANCE.md
Revision: 6d4466fcda5b9f0e5f3f4f077baf067fab992292
Decision records: docs/decisions/
Significant decisions require an explicit owner choice and a record
before dependent delivery. Preserve all mandatory review requirements.
```

### Strict example

Keep the same scope, authority, policy path, revision and records. Replace the mode and significant-decision instruction with:

```text
Mode: strict
Significant decisions require verifiable formal owner approval for the
reviewed revision. Pause dependent work until scope and conditions match.
```

For either choice, add a pointer to each assistant's automatically loaded project instructions using the project's normal review process. For example, in an authorised Shared Codex project, append to `AGENTS.md`:

```text
At task start and resumption read POLICY.md, resolve its pinned governance
file and apply its decision process. Report missing or conflicting guidance
and pause dependent work.
```

Start a new session. Ask the assistant to identify the policy path, mode, revision and decision authority. Compare with the project records before relying on it. Missing policy is never consent to disable it.

## Troubleshooting

| Symptom | Check |
|---|---|
| Download or hash failure | Stop. Recheck the release, commit, attachment and raw bytes. Extract a fresh archive if Git converted line endings. Never change the expected hash to fit. |
| Skill missing | Open the project root in a new session. Check assistant support, project trust, folder nesting and duplicate local or global copies. Look for `architecture-first/SKILL.md` directly inside the skills directory. |
| Skill found but review stops | Verify the selected mode file under `references/`. A noninteractive client may reject a read approval. Retry interactively with permitted read access. Keep write restrictions in place. |
| Wrong version or policy | Compare active paths, hashes, mode and policy revision with the pin. Stop on ambiguity or silent fallback. |
| Personal files visible or Shared files hidden | Inspect exact paths with `git check-ignore -v --no-index -- <path>` and `git ls-files --stage -- <path>`. Restore prior isolation on failure. Never force-add or silently switch modes. |
| Response too broad | Ask for one recommendation, two alternatives and the most important unknown. Review evidence before acting. |

## Upgrade and rollback

1. Review the target release, changes and compatibility with every skill using the same policy. Upgrades are opt-in. Keep visibility changes separate.
2. Save a private verified recovery copy of current files, licence, pins, edits, settings, policy, pointers, attributes and exclusions, including prior absence. Check ownership and preserve unrelated state.
3. Verify the new revision and its own manifest separately. Compare inventories and test in isolation. Reconcile exact paths and rules before replacing only authorised files. Preserve overrides and legacy pin fields.
4. Recheck raw hashes, visibility, active policy and fresh discovery. On failure preserve intervening edits, restore prior rules first, then restore the verified files, pins and settings together. Repeat checks before relying on them.

## Safe uninstallation

Identify the exact installation from its pin and inventory. Check authorisation, local edits and other users of shared files. Back up as above. Stop if ownership is uncertain.

- Remove only verified, unchanged files belonging solely to this installation. Keep licences with any retained copies. Remove its pin only after accounting for all paths.
- For Personal, keep exclusions until private files are gone. Remove only proven, installation-owned entries no longer needed. Compare the private backup and recorded additions with the current block between `# Begin architecture-first personal` and `# End architecture-first personal`. A matching comment alone is insufficient.
- For Shared, use normal project review for tracked removals and retire only redundant owned attributes. Do not remove entire assistant directories.
- Leave shared governance, other skills and project instructions intact unless separately authorised after checking dependencies. Verify Git status and restart the assistant. Confirm the removed path is absent and no other copy silently takes over.
