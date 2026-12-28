# ArchFoundry

**Think architecture. Build with confidence.**

Use [`architecture-first`](skills/architecture-first/SKILL.md) with your AI coding assistant to compare designs, uncover risks and decide what to investigate next. You get advice in the conversation. The skill must not edit files, run builds or tests, or implement a decision. Enforce read-only access with project permissions.

## Quick Start

Open a Git project where you may install skills. [Check assistant compatibility](guides/install.md#choose-one-destination) or [install manually](guides/install.md).

For AI-assisted setup, paste the prompt below into a normal session at the project root with download and write access. Confirm your assistant and choose **Personal** for a local trial excluded from Git, or **Shared** for authorised team use. The Personal flow was tested with Codex CLI 0.180.0 on Windows.

```text
Install ArchFoundry's architecture-first v0.1.0 at this project root.
Use setup permissions, not the assessment skill. Confirm the assistant and
visibility (Personal for a permitted trial, Shared for authorised adoption).
Check policy, existing copies, pins, edits and Git rules. Stop on conflicts,
existing installs or uncertainty. Preserve governance and back up affected
rules privately. Never upload project data, execute downloads or stage files.

Check https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0
and its tag against commit 6d4466fcda5b9f0e5f3f4f077baf067fab992292.
Download that commit's ZIP and the release SHA256SUMS outside the project.
Require this SHA-256 for SHA256SUMS:
2a84236dad32cbc3d12f6b6ae52839fb39e49989f45122d408bc4a7eee9f6c71
Verify all 11 files byte-for-byte. Stop on errors, extras or missing evidence.

For Personal, protect every new file (including pin, licence and manifest)
before writing. In Git's local info/exclude, add only missing exact file
rules once between these two comment lines:
# Begin architecture-first personal
# End architecture-first personal
Record ownership privately. For Shared, verify tracking and preserve raw bytes.
Copy the full skill into the supported project skills folder, keeping
its name. Retain LICENSE and SHA256SUMS beside the pin. Never overwrite.
Use existing lock conventions or .archfoundry/architecture-first/pin.json
with name, scope, path, source, version, commit, installationMode (personal
or shared), manifest, manifestSha256 and any active governance revision.
Recheck hashes, visibility and staging. Undo only your changes on failure.

Confirm the active path and policy in a fresh session if permitted. Otherwise
report discovery pending with exact steps. Report checks and gaps. Do not
commit, push, publish or change global settings.
```

### First assessment

Check the setup report against the [installation checks](guides/install.md#verify-the-installation). Open a **fresh read-only session** at the project root. Confirm the assistant lists the intended local skill and any required policy. In Codex, try the following. For other clients, select the skill and use the question alone.

```text
$architecture-first
We need a small internal directory. Which requirements would change the
design? Compare two approaches and defer choices that need more evidence.
```

Expect a **Greenfield** review that compares options such as using an existing directory or building a dedicated app, states assumptions and leaves files unchanged. Stop if discovery fails or file changes are attempted.

## Choose a review

| Mode | When to use it | Example question |
|---|---|---|
| Greenfield | Design a new system | Which constraints would change our design? |
| Brownfield | Examine an existing system | Which risks can you substantiate from project evidence? |
| Evolution | Evaluate a change | Should we queue requests or keep the current design? Compare migration and rollback. |

## Install v0.1.0

[Release and checksums](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0) · [Windows, macOS and Linux instructions](guides/install.md) · [Discovery and troubleshooting](guides/operations.md#troubleshooting)

## Optional shared governance

Standalone use is possible where permitted. [Advisory and Strict examples](guides/operations.md#optional-governance) explain who decides and when formal review is required. Assessment never authorises implementation.

## Upgrade or roll back

Keep installations pinned until a deliberate upgrade. [Upgrade, recovery and removal](guides/operations.md#upgrade-and-rollback) preserve local changes and project policy.

## Limits and licence

Discovery and response quality vary. Verify advice and approvals yourself. The skill cannot enforce permissions or runtime pins. Keep the [MIT notice](https://github.com/abhilashghare/archfoundry/blob/v0.1.0/LICENSE) with copies or substantial portions.
