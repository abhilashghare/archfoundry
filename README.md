# AI Engineering Skills

Use [architecture-first](skills/architecture-first/SKILL.md) to review a design before you commit to it. The skill helps an AI coding assistant identify missing requirements, compare options and explain risks. It returns advice in the conversation. It must leave project files unchanged and must not run builds, tests or implementation work.

## Try a review

Choose the question closest to your situation. Include the constraints that could change the answer.

| Mode | Example request |
|---|---|
| Greenfield | “We need a small internal directory. Which requirements would change the design? Compare two approaches and defer choices that depend on missing answers.” |
| Brownfield | “Review the current application against its documented decisions. Rank the risks, cite evidence and flag anything you could not verify.” |
| Evolution | “We plan to add asynchronous processing. Compare it with keeping the current design. Explain compatibility, migration and rollback.” |

Ask for more detail on one decision at a time. Review the evidence and assumptions before acting. A design choice alone does not authorise changes. Start separately authorised implementation outside this assessment.

## Install v0.1.0

Use an assistant that supports project-local skills. Check that the project permits the assistant and the material it can read. Avoid sending secrets or confidential inputs. The instructions guide assistant behaviour. Use actual access controls for read-only work.

1. **Verify the source.** Use the full public commit ID in the trusted release record for `v0.1.0`. Obtain the tree at that revision and the corresponding `SHA256SUMS` release attachment. Avoid a moving branch. If either the revision or manifest cannot be verified, stop.
2. **Verify the files.** From the extracted root, compare the raw SHA-256 of every listed file with the trusted manifest. For example, on a system with GNU coreutils, run `sha256sum --check ../SHA256SUMS` with the attachment in the parent directory. On Windows, use `Get-FileHash -Algorithm SHA256 -LiteralPath .\skills\architecture-first\SKILL.md` for the entry file and repeat for every listed path. Resolve mismatches before copying. Git checkout can convert line endings.
3. **Choose visibility.** First inspect existing installations, pins, instructions and local edits. For a new team installation, prefer **Shared** when the project permits tracking the reviewed files. For a permitted **Personal** trial, use local exclusions for the exact untracked files and verify they remain ignored and absent from staging. Keep tracked instructions untouched. Preserve existing visibility unless a migration is explicitly authorised.
4. **Copy the entire folder** `skills/architecture-first/` into your assistant’s supported skill directory. For example, a project using [Codex skills](https://developers.openai.com/codex/skills/) can use `.agents/skills/architecture-first/SKILL.md` with the sibling `references/` and `assets/` directories intact. Keep the supplied MIT notice with the installed material without replacing the project’s own licence. Do not overwrite an existing installation.
5. **Record and check the pin.** In the project’s existing pin or lock format, record the skill name, location, source, version, full public commit, hashes and `installationMode` (`shared` or `personal`). Include the governance revision if used. Keep sensitive metadata private. For Shared files, check applicable Git attributes and preserve exact bytes across clones, using reviewed exact-path `-text` rules where needed. Compare installed bytes with the manifest again.
6. **Check discovery.** Start a fresh session at the project root. Confirm that the assistant finds the intended skill and policy before relying on them. In Codex, try `$architecture-first` followed by an example above. If it is missing, check the workspace root, folder nesting, assistant support and duplicate installations. Explicit invocation and automatic selection are separate checks.

## Optional shared governance

Visibility and governance are independent. Preserve existing project decisions, stricter rules and authorised opt-outs. For a new adoption with no stricter rule or preference, use **advisory**. The assistant advises and an authorised human decides. **Strict** requires verifiable formal review for significant decisions. Mandatory controls apply in both modes.

For active governance, reuse a compatible installation or copy the whole [governance directory](governance/GOVERNANCE.md) from the same pinned release once outside the skill directory. Record the mode, scope, authority, policy revision, project-relative core path and decision records in the project’s policy. Have each assistant’s automatically loaded project instructions point to that policy at task start and resumption. Keep private paths out of shared instructions. Verify discovery from a fresh session.

An authorised standalone installation can omit the optional files. If an expected policy is missing, ambiguous or incompatible, pause dependent work and resolve the gap. A missing file cannot establish an opt-out.

## Upgrade or roll back

Review the release notes and all skills using a shared policy before upgrading. Keep a verified recovery copy of the prior files, pins, settings, local edits and tracking rules. Test the new revision separately, then deliberately update only the chosen installation. Recheck hashes, visibility and discovery. On failure, restore the prior verified state together, preserve intervening edits and repeat verification. Never fall back silently to a different version.

## Limits and licence

Discovery varies by client and workspace. Reviews can be verbose or suggest technology too early. Check assumptions and required approvals yourself. The skill does not enforce file permissions, approval gates or runtime version selection.

The v0.1.0 distribution uses the MIT licence. Keep the copyright and permission notices in the release’s `LICENSE` with copies or substantial portions.
