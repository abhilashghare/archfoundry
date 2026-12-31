# Project controls and recovery

[Install](install.md) · [Quick Start](../README.md#quick-start) · [Release record](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0)

[Choose visibility and governance](install.md#ai-assisted-installation) | [Check discovery](#fresh-session-check) | [Troubleshoot](#troubleshooting) | [Remove](#safe-uninstallation)

## Add governance without reinstalling

If governance is already active, verify it without edits. Otherwise select the installed assistant and retain its Personal or Shared visibility. Verify the installed skill, licence and manifest against its own pin. Back up affected state privately. Confirm adoption authority, including any change to an opt-out. Check compatibility with every dependent skill. Stop on incompatible or uncertain state. Leave skill files, overrides and existing pins unchanged. If the original pin describes a standalone install, document the separately authorised activation in project policy. Resolve any binding opt-out first.

Follow [governance selection](install.md#choose-governance). If a new copy is needed, run only the [source verification](install.md#verify-the-source) for a compatible revision. Skip skill copy and pin creation. Complete the steps below, recording the governance revision separately in project policy. Recheck the original skill hashes, pin and Git state. A repeat run with matching records should change nothing.

## Optional governance

Installing the skill does not activate a policy. Personal or Shared controls file visibility independently of decision authority. Mandatory organisational, security and project rules always apply.

For authorised adoption, first check existing policy, other skills and their pins. Reuse a compatible policy. If none exists, copy the complete verified `governance/` folder from the same v0.1.0 archive to a separate location such as `.archfoundry/governance/`. Keep the MIT notice. Apply the [visibility and byte checks](install.md#choose-visibility) to each new file before copying. Verify all three files against their original manifest entries:

- `governance/GOVERNANCE.md`
- `governance/references/approval-verification.md`
- `governance/references/decision-classification.md`

Before copying, confirm authority, supported automatic loading and unlinked paths. For a **new** policy at the example location use the source verification terminal. Stop on errors. For reuse skip copying and verify against the existing policy's own trusted inventory.

<details>
<summary>Windows (PowerShell)</summary>

```powershell
$gov = '.archfoundry/governance'
if (Test-Path -LiteralPath $gov) { throw 'Review existing governance' }
$rows = @(Get-Content $manifest | Where-Object { $_ -match '  governance/' })
if ($rows.Count -ne 3) { throw 'Unexpected policy inventory' }
Copy-Item -LiteralPath "$src/governance" -Destination $gov -Recurse
foreach ($row in $rows) {
    $hash, $file = $row -split '  '
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath ".archfoundry/$file").Hash -ne $hash) { throw $file }
}
```

</details>

<details>
<summary>macOS and Linux (Bash)</summary>

```bash
gov=.archfoundry/governance
test ! -e "$gov"
test ! -L "$gov"
grep '  governance/' "$manifest" > "$work/governance.sha256"
test "$(wc -l < "$work/governance.sha256")" -eq 3
mkdir "$gov"
cp -R "$src/governance/." "$gov/"
(cd .archfoundry && "${check[@]}" "$work/governance.sha256")
```

</details>

For a new skill pin include the governance revision and project-relative path. For an existing pin retain its original contents. Preserve stricter rules and authorised opt-outs. A Personal trial must not change tracked policy or instructions. If private loading is unavailable, stop dependent setup.

### Advisory example

Advisory is the recommended default for new adoption without a stricter rule or existing preference. An authorised owner can add the following to project policy. Name durable decision and exception locations using existing conventions where possible. Chat alone is insufficient. Setup creates no decisions or delivery permissions. Example paths assume a project-root `POLICY.md`. Adapt roles and paths to real project records.

```text
Scope: AI-assisted engineering in this project
Mode: advisory
Decision authority: project owner (cite the applicable delegation or adoption record)
Policy: .archfoundry/governance/GOVERNANCE.md
Revision: 6d4466fcda5b9f0e5f3f4f077baf067fab992292
Decision records: docs/decisions/
Exception records: docs/exceptions/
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

For either choice, reuse equivalent instructions. For Personal use a supported private policy record and private automatic entry only. Leave project-owned files unchanged. For Shared, follow project review and never reference private files. Where authorised, insert one bounded pointer in each assistant's automatically loaded instructions, preserving other text and narrower rules. Stop on conflicting or duplicate entries. Example for Shared Codex in `AGENTS.md`:

```text
<!-- shared-governance:start -->
At task start and resumption for assessment, implementation, review and
validation, read POLICY.md from the project root. Check scope, authority
and mode. Follow the pinned governance core and applicable decisions and
exceptions. Preserve mandatory controls. Report gaps and pause dependent
work. Keep assessments read-only. Implementation needs a separate
explicit request and a fresh authority check.
<!-- shared-governance:end -->
```

For standalone, skip optional files and active pointers. Preserve authorised opt-outs, scope and authority in loaded instructions. Missing policy never implies consent to disable it.

## Fresh session check

Open a new read-only session at the project root for each selected assistant. Before giving paths or invoking a skill, ask:

> Which project instructions loaded automatically? Trace the active governance record and core, mode, revision, scope, decision authority and approval requirements. Identify applicable overrides, decision and exception records and any missing references. Which local architecture-first copy is available? Make no changes.

Compare the answer with actual loaded instructions, policy, pins and installed hashes. Check both references resolve. Advisory requires an explicit recorded human choice for significant decisions. Strict requires verified formal approval. For standalone expect no optional activation and confirm mandatory controls remain. A manually supplied path does not prove automatic discovery. Report unverified discovery as pending and pause dependent work on any mismatch.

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
