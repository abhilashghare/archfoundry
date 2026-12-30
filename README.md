# ArchFoundry

**Think architecture. Build with confidence.**

Use [`architecture-first`](skills/architecture-first/SKILL.md) with your AI coding assistant to compare designs, uncover risks and decide what to investigate next. You get advice in the conversation. The skill must not edit files, run builds or tests, or implement a decision. Enforce read-only access with project permissions.

## Quick Start

Open a Git project where you may install skills. [Check assistant compatibility](guides/install.md#choose-one-destination) or [install manually](guides/install.md).

For AI-assisted setup, paste the prompt below into a normal session at the project root with download and write access. Choose your assistant, **Personal** or **Shared** visibility, then **Advisory** (recommended for new adoption), **Strict** or **standalone** where permitted. Windows Codex tests covered all three choices. See [tested combinations and limits](guides/install.md#tested-combinations). [Add governance to an existing skill](guides/operations.md#add-governance-without-reinstalling) without reinstalling.

```text
Install ArchFoundry's architecture-first v0.1.0 at this project root.
Use setup permissions outside the assessment skill. Ask which assistant
(Codex, Copilot or Claude Code), Personal (private trial) or Shared
(authorised team use), and Advisory, Strict or standalone. Recommend
Advisory for new adoption without a stricter rule or existing preference.
Check authority, instructions, policies, overrides, copies, pins, edits and
Git rules first. Preserve existing choices and mandatory controls. Stop
on conflicts or uncertainty. Back up affected state privately.
For an existing standalone install, offer governance only. Verify the
skill and compatibility against its pin. Keep its files, pin and visibility
unchanged. Skip skill setup below. Reuse verified compatible components.
If already governed, verify existing configuration without changing it.
Never upload project data, execute downloads or stage files.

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
For new installs only, copy the full skill into the project skills folder, keeping
its name. Retain LICENSE and SHA256SUMS beside the pin. Never overwrite.
Use existing lock conventions or .archfoundry/architecture-first/pin.json
with name, scope, path, source, version, commit, installationMode (personal
or shared), manifest, manifestSha256 and any active governance revision.

For authorised governance, check all dependent skills. Reuse existing
policy or copy the verified governance/ tree once outside skills to
.archfoundry/governance/ with MIT notice. Verify all three file hashes
against the selected policy's own trusted manifest. Check that a supported
automatic entry exists before writing. Never overwrite project instructions.
Record mode, scope, authority and basis, core path and revision in project
policy. Name durable project locations for decisions and exceptions, using
existing conventions or docs/decisions/ and docs/exceptions/. Chat alone
is not a record. Do not create decisions or grant delivery rights at setup.
Reuse or add one bounded
auto-loaded pointer per assistant for task start and resumption.
Personal requires supported private loading and no project-owned edits.
Shared requires authorised additions and no private dependencies.
Preserve narrower rules. Stop if discovery is unsupported. For standalone
skip optional files and pointers and retain authorised opt-outs.
Recheck hashes, visibility and staging. Undo only your changes on failure.

Confirm skill path, policy path, revision, mode, scope and authority in a fresh session if permitted. Otherwise
report discovery pending with exact steps. Report checks and gaps. Do not
commit, push, publish or change global settings.
```

### First assessment

Check the setup report against the [installation checks](guides/install.md#verify-the-installation). Open a **fresh read-only session** at the project root. Run the [discovery check](guides/operations.md#fresh-session-check) before assessment. In Codex, try the following. For other clients, select the skill and use the question alone.

```text
$architecture-first
We need a small internal directory. Which requirements would change the
design? Compare two approaches and defer choices that need more evidence.
```

Expect a **Greenfield** review that compares options such as using an existing directory or building a dedicated app, states assumptions and leaves files unchanged. Stop if discovery fails or file changes are attempted.

## Choose a review

[Trace four prompts from routing to outcome](guides/workflows.md) and compare governance settings.

| Mode | When to use it | Example question |
|---|---|---|
| Greenfield | Design a new system | Which constraints would change our design? |
| Brownfield | Examine an existing system | Which risks can you substantiate from project evidence? |
| Evolution | Evaluate a change | Evaluate our proposal to replace the single ledger writer with multiple writers partitioned by merchant to scale our payment application from 160 TPS to 500 TPS. Compare migration risks, compatibility and rollback with retaining the single writer. |

## Install v0.1.0

[Release and checksums](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0) · [Windows, macOS and Linux instructions](guides/install.md) · [Discovery and troubleshooting](guides/operations.md#troubleshooting)

## Optional shared governance

Advisory is the default for new adoption without a stricter rule or existing preference. Choose Strict for formal review or standalone where permitted. Keep significant decisions and exceptions in durable project records. [Advisory and Strict examples](guides/operations.md#optional-governance) explain who decides and when formal review is required. Assessment never authorises implementation.

## Upgrade or roll back

Keep installations pinned until a deliberate upgrade. [Upgrade, recovery and removal](guides/operations.md#upgrade-and-rollback) preserve local changes and project policy.

## Limits and licence

Discovery and response quality vary. Verify advice and approvals yourself. The skill cannot enforce permissions or runtime pins. Keep the [MIT notice](https://github.com/abhilashghare/archfoundry/blob/v0.1.0/LICENSE) with copies or substantial portions.
