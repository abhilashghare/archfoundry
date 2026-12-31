# ArchFoundry

**Think architecture. Build with confidence.**

Use [`architecture-first`](skills/architecture-first/SKILL.md) with your AI coding assistant to compare designs, uncover risks and decide what to investigate next. You get advice in the conversation. The skill must not edit files, run builds or tests, or implement a decision. Enforce read-only access with project permissions.

## Quick Start

Open an authorised Git project at its root. Paste this into a regular assistant session with download and write access.

```text
Install ArchFoundry from https://github.com/abhilashghare/archfoundry into this project. Follow the repository's installation guide and ask me to confirm the required installation choices.
```

| Personal | Shared |
|---|---|
| Individual use in this project | Authorised team adoption |
| Local Git exclusions keep setup files out of tracking | Files are eligible for Git tracking after review |

Neither option stages, commits or pushes. Choose governance independently. Start with **Advisory** for recorded human decisions unless existing rules or preferences apply. **Strict** requires formal approval. **Standalone** skips optional governance where permitted.

[Install manually on Windows, macOS or Linux](guides/install.md#manual-installation) | [Add governance without reinstalling](guides/operations.md#add-governance-without-reinstalling) | [Test coverage](guides/install.md#tested-combinations)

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
