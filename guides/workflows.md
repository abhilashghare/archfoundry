# From prompt to architectural decision

After [installation](install.md), open a fresh project session. Confirm the active pin, instructions and optional policy with the assistant. Use an authorised sandbox with synthetic data and a payment application for the existing-system examples. Run each prompt separately. Record the host version, files read, proposed decisions and any writes. Compare with the expected paths below.

```mermaid
flowchart TD
  P[Prompt and applicable project rules] --> A{Assistant assesses impact}
  A -->|Routine and authorised| R[Edit and verify]
  A -->|Unclear| Q[Clarify scope]
  A -->|Architectural| S[Select architecture-first]
  S --> M{What is being assessed?}
  M -->|New design| N[Greenfield]
  M -->|Existing behaviour or limits| B[Brownfield]
  M -->|Proposed change| V[Evolution]
  N --> E[Read evidence and compare options]
  B --> E
  V --> E
  E --> O[Reply with advice and proposed records only]
  O -. Significant choice .-> H[Human decision under project rules]
  H --> D[Record under separate authority]
  D --> G[Recheck delivery permission before acting]
```

Selection depends on the host. If an architectural prompt misses the skill, record that result and try explicit invocation in a fresh session, for example `$architecture-first` in Codex. Keep the routine prompt unprefixed. The [skill](../skills/architecture-first/SKILL.md) never runs a spike, edits files or records approval.

## Routine development

> Fix a spelling mistake in the payment validation error message.

Only wording changes. Check that clients do not depend on the exact text. No architecture review is needed. In three Codex trials, two sessions still read skill instructions. None loaded a mode guide. Preserve validation behaviour and follow project instructions. Check the rendered message and relevant tests. The authorised fix is verified. No new architectural decision is needed.

## Greenfield

> Design a new payment processing application supporting two million transactions per day.

A new system needs design choices. Select architecture-first for Greenfield. Daily volume hides bursts. Ask about peak load, latency, recovery and duplicate payments. Compare synchronous processing with a durable queue. Weigh immediate confirmation against burst handling. If capacity is uncertain, propose a load spike. Return design advice and any proposed architecture decision records (ADRs) in the reply. No spike or implementation runs.

## Brownfield

> Assess the existing caching strategy in our payment application.

Review current behaviour with architecture-first in Brownfield mode. Inspect cache keys, expiry, invalidation, observed stale reads and existing ADRs. Covered → check compliance and report deviations, such as missing expiry. Gap → compare current expiry with explicit invalidation and request freshness measurements. Report coverage, risks and any proposed decision in the reply. No cache changes.

## Evolution

> Evaluate our proposal to replace the single ledger writer with multiple writers partitioned by merchant to scale our payment application from 160 TPS to 500 TPS. Compare migration risks, compatibility and rollback with retaining the single writer.

Review the single-writer ADR and check whether one writer actually limits throughput. Compare tuning the existing writer with splitting writes by merchant. Check ordering, duplicate prevention and transfers across partitions. Once the new writers accept entries, rollback may require reconciling them before switching traffic back.

In one Standalone trial, Codex read the Evolution guide and recommended retaining one writer pending measurements and a safe migration plan. The Advisory and Strict paths for this proposal are illustrative. Assessment grants no authority to load-test, approve or migrate.

## Checking existing decisions

For example, compare the current cache expiry behaviour with the applicable decision.

```mermaid
flowchart LR
  C[Current caching strategy] --> A{Applicable ADR?}
  A -->|Yes| B[Check conditions and compliance]
  A -->|Gap| D[Compare options and evidence]
  B --> E[Report findings]
  D --> E
  B -->|Conflict| F[Flag for human review]
```

## Project guidance throughout the task

| Setting | Significant decision |
| --- | --- |
| Standalone | Follow project requirements without optional shared governance. |
| Advisory | Respect an informed explicit choice by an authorised person. Record choices and overrides before dependent delivery, including verification limits. |
| Strict | Require verified formal approval before dependent implementation. |

Mandatory rules always apply. Under [shared governance](../governance/GOVERNANCE.md), formal requirements still apply in Advisory. Replacing a formally accepted direction requires an approved superseding ADR. Pause dependent work for missing prerequisites. Routine authorised work needs no extra ADR. Design approval alone grants no implementation rights. Retain explicit high-risk delivery approval.

## Evidence limits

On Windows with Codex CLI 0.180.0 and v0.1.0, the first three prompts ran once per setting in fresh synthetic projects. All three edits succeeded. All three new designs used Greenfield and all three caching assessments used Brownfield.

An earlier question about increasing throughput alone led to Brownfield in all three settings. The specific ledger proposal above was tested separately. Both Standalone capacity reviews incorrectly described optional governance as pinned. Check the active project instructions and pin before acting on a missing-policy warning.

These examples cannot establish repeatability or behaviour in Copilot or Claude Code. Guidance cannot enforce compliance.
