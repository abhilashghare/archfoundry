# Install architecture-first v0.1.0

[Quick Start](../README.md#quick-start) | [Manual installation](#manual-installation) | [Verify](#verify-the-installation) | [Troubleshooting](operations.md#troubleshooting)

## AI-assisted installation

Use this guide in a regular setup session outside the read-only assessment skill. Inspect the project [before writing](#before-writing). **Explain the choices below before asking for confirmation.** Identify the assistant and destination, describe Git visibility and decision requirements, and show the proposed paths and changes. Wait for explicit confirmation of assistant, visibility and governance before changing anything. Stop on uncertainty, conflicts or missing authority.

| Personal | Shared |
|---|---|
| Individual use in this project | Authorised team adoption |
| Local Git exclusions keep setup files out of tracking | Files are eligible for Git tracking after review |

Both are project-local. Neither stages, commits or pushes. Visibility is independent of governance.

## Choose governance

Check [existing policy and authority](operations.md#optional-governance) first.

- **Advisory** is recommended for new adoption absent a stricter rule or existing preference. Record explicit human choices for significant decisions in durable project records.
- **Strict** requires verifiable formal approval for significant decisions.
- **Standalone** skips optional governance where permitted. Preserve any authorised opt-out and mandatory controls.

For active governance, plan the [policy files, record and instruction entry](operations.md#optional-governance) before copying. Verify automatic loading is supported for your scope. Check all dependent skills. Reuse compatible policy and verify its three files against its own trusted manifest. Preserve narrower rules and existing instructions. Personal requires private loading without project-owned edits. Shared requires authorised additions without private dependencies.

- **Already governed?** Verify the current setup without changing it.
- **Already Standalone?** Offer only [adding governance](operations.md#add-governance-without-reinstalling). Preserve the skill, pin and visibility.
- **New installation?** Follow the manual sequence below, including Git protection, integrity checks, policy activation where selected and pinning.

Never upload project data, execute downloaded content, change global settings, stage, commit, push or publish. On failure [undo only your changes](operations.md#upgrade-and-rollback). Report paths, revisions, choices, checks and gaps. Verify discovery in a fresh session if permitted, otherwise mark it pending and provide the [exact check](operations.md#fresh-session-check).

## Manual installation

1. Choose your assistant below and [governance](#choose-governance) above. Check existing files first.
2. [Verify the download](#verify-the-source), then [protect Personal files or prepare Shared tracking](#choose-visibility).
3. [Copy the skill](#copy-the-verified-files), configure any governance, [save the pin](#record-the-pin) and [verify](#verify-the-installation).

Enable project skills and open a fresh terminal at the Git project root. Expand only your shell and visibility option. Run the steps in order in the same terminal. **Stop on any error or unexpected result.** Keep credentials and private project content out of downloads and prompts.

## Choose one destination

| Assistant | Project folder | Evidence and first check |
|---|---|---|
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `.agents/skills/architecture-first/` | Tested on Windows with Codex CLI 0.180.0. The AI-assisted Personal install, fresh-session discovery and explicit Greenfield review passed. Try `$architecture-first`. |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | `.github/skills/architecture-first/` or `.agents/skills/architecture-first/` | The [v0.1.0 release](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0) reports discovery in selected setups. This walkthrough is untested in Copilot. Check your client's skills list. |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/architecture-first/` | Vendor-documented path. ArchFoundry execution untested. Check for `/architecture-first`. |

Examples use `.agents`. For another destination replace **every** `.agents` in paths, rules and the pin with the chosen directory. Avoid duplicate copies. Project-local Personal visibility is different from an assistant's home-directory installation.

## Before writing

Run `git rev-parse --show-toplevel` and `git status --short --untracked-files=all`. Check local instructions, ignored files, other skill locations, governance, licences and lock records. Identify any existing installation even if excluded from Git. For existing installations, follow the [existing setup options](#choose-governance). Handle [upgrades](operations.md#upgrade-and-rollback) separately. Preserve a private recovery copy before changing anything. Preserve legacy pins, overrides and visibility. Never follow linked destinations outside the project or overwrite a file.

These commands assume new skill and metadata folders and no existing pin convention. Where a convention exists, use its paths and format in all steps instead. For standalone use leave governance unchanged. Resolve any missing required policy before proceeding.

## Verify the source

Confirm the v0.1.0 tag points to the commit below. Compare the commit and manifest digest below with the [published release](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0) and its `SHA256SUMS` asset. Download the immutable source archive, not a moving branch. Use private temporary storage outside the project. Check that the source archive is from the trusted release. Verify all 11 files before installing, even when omitting governance. The 11 checksums apply only to the v0.1.0 archive. These newer onboarding instructions are separate.

## Windows PowerShell

<details>
<summary>Download and verify with PowerShell</summary>

Use PowerShell 5.1 or later. Download and authenticate the manifest first.

```powershell
$ErrorActionPreference = 'Stop'
$rev = '6d4466fcda5b9f0e5f3f4f077baf067fab992292'
$repo = 'https://github.com/abhilashghare/archfoundry'
$work = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $work | Out-Null
$manifest = Join-Path $work SHA256SUMS
Invoke-WebRequest -UseBasicParsing "$repo/releases/download/v0.1.0/SHA256SUMS" -OutFile $manifest
$digest = '2a84236dad32cbc3d12f6b6ae52839fb39e49989f45122d408bc4a7eee9f6c71'
if ((Get-FileHash -Algorithm SHA256 $manifest).Hash -ne $digest) { throw 'Manifest mismatch' }
Invoke-WebRequest -UseBasicParsing "$repo/archive/$rev.zip" -OutFile "$work/source.zip"
Expand-Archive -LiteralPath "$work/source.zip" -DestinationPath $work
$src = Join-Path $work "archfoundry-$rev"
$entries = Get-Content $manifest
foreach ($row in $entries) {
    $hash, $file = $row -split '  '
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $src $file)).Hash -ne $hash) { throw $file }
}
if ((Get-ChildItem -Force -Recurse -File $src).Count -ne 11) { throw 'Unexpected inventory' }
$skill = '.agents/skills/architecture-first'
$meta = '.archfoundry/architecture-first'
```

</details>

## macOS and Linux

<details>
<summary>Download and verify with Bash</summary>

Use Bash with Git, curl, tar and either macOS `shasum` or Linux `sha256sum`. Run in a fresh Bash shell so an error stops the sequence.

```bash
set -eu
rev=6d4466fcda5b9f0e5f3f4f077baf067fab992292
repo=https://github.com/abhilashghare/archfoundry
work=$(mktemp -d)
manifest="$work/SHA256SUMS"
curl -fsSL "$repo/releases/download/v0.1.0/SHA256SUMS" -o "$manifest"
digest=2a84236dad32cbc3d12f6b6ae52839fb39e49989f45122d408bc4a7eee9f6c71
if command -v sha256sum >/dev/null; then check=(sha256sum -c); else check=(shasum -a 256 -c); fi
printf '%s  %s\n' "$digest" "$manifest" | "${check[@]}"
curl -fsSL "$repo/archive/$rev.tar.gz" -o "$work/source.tar.gz"
tar -xzf "$work/source.tar.gz" -C "$work"
src="$work/archfoundry-$rev"
(cd "$src" && "${check[@]}" "$manifest")
test "$(find "$src" -type f | wc -l)" -eq 11
test -z "$(find "$src" ! -type f ! -type d -print)"
skill=.agents/skills/architecture-first
meta=.archfoundry/architecture-first
```

</details>

## Choose visibility

Use one option. The examples cover the skill only. Include every new governance file, notice, record and pointer in the same visibility checks. For Personal protect new framework files with exact exclusions and use only a supported private entry. For Shared extend the attribute rules to each new byte-pinned governance file and notice. Check `git ls-files --stage -- <path>`, `git check-ignore -v --no-index -- <path>` and `git check-attr -a -- <path>` for each proposed file, including parent rules. Replace `<path>` with the actual name. Expect no tracked destination, and review any matching rule. Back up affected rules and local state privately, including previously absent files. Check packaging and sync tools separately from Git.

### Personal trial

<details>
<summary>Protect individual files with local Git exclusions</summary>

Leave tracked files untouched. Run `git rev-parse --git-path info/exclude`. In that local file append only uncovered entries from this block once, preserving existing rules. Use literal, Git-escaped root-relative paths. Never exclude a whole directory or project-owned instructions. In an empty Codex project the tested Personal setup used a new, locally excluded `AGENTS.override.md`. Use a private entry only if it cannot mask project instructions. Stop if you cannot verify this.

```gitignore
# Begin architecture-first personal
/.agents/skills/architecture-first/SKILL.md
/.agents/skills/architecture-first/assets/README.md
/.agents/skills/architecture-first/references/README.md
/.agents/skills/architecture-first/references/greenfield.md
/.agents/skills/architecture-first/references/brownfield.md
/.agents/skills/architecture-first/references/evolution.md
/.archfoundry/architecture-first/LICENSE
/.archfoundry/architecture-first/SHA256SUMS
/.archfoundry/architecture-first/pin.json
# End architecture-first personal
```

Record the exact paths and newly owned rules in private installation metadata, including the metadata itself. For example, keep a copy of the added block with the private backup outside the worktree. Keep the `# Begin architecture-first personal` and `# End architecture-first personal` lines around the new rules. The markers alone do not prove ownership. Never claim pre-existing rules. Verify every planned file is ignored and untracked **before** copying. Stop and restore the prior state if isolation fails.

</details>

### Shared team installation

<details>
<summary>Check tracking and preserve original bytes</summary>

Use only with project authority. The six skill files, LICENSE, SHA256SUMS and pin.json must be eligible for tracking. Resolve blocking exclusions with the project owner. Never force-add. Keep the pin sanitised. For files pinned by raw hash, reuse effective byte-preserving attributes. Otherwise add one exact rule per uncovered file in a labelled block in the root `.gitattributes`, for example:

```gitattributes
# Begin architecture-first shared
/.agents/skills/architecture-first/SKILL.md -text
/.agents/skills/architecture-first/assets/README.md -text
/.agents/skills/architecture-first/references/README.md -text
/.agents/skills/architecture-first/references/greenfield.md -text
/.agents/skills/architecture-first/references/brownfield.md -text
/.agents/skills/architecture-first/references/evolution.md -text
/.archfoundry/architecture-first/LICENSE -text
/.archfoundry/architecture-first/SHA256SUMS -text
# End architecture-first shared
```

Confirm `git check-attr text -- <path>` reports `unset` for each byte-pinned file. Resolve conflicting filters, encoding or nested overrides first. Never change global Git settings.

</details>

## Copy the verified files

Reject links in the extracted tree and destination paths before copying. The skill contains six files. Keep the MIT notice and original hashes alongside the pin, separate from the project's licence.

<details>
<summary>Windows (PowerShell)</summary>

```powershell
if ((Test-Path $skill) -or (Test-Path $meta)) { throw 'Existing installation' }
New-Item -ItemType Directory -Path $meta | Out-Null
New-Item -ItemType Directory -Path $skill | Out-Null
Copy-Item -Recurse -Path "$src/skills/architecture-first/*" -Destination $skill
Copy-Item -LiteralPath "$src/LICENSE", $manifest -Destination $meta
```

</details>

<details>
<summary>macOS and Linux (Bash)</summary>

```bash
test ! -e "$skill" && test ! -e "$meta" || exit 1
mkdir -p "$(dirname "$meta")" "$(dirname "$skill")"
mkdir "$meta" "$skill"
cp -R "$src/skills/architecture-first/." "$skill/"
cp "$src/LICENSE" "$manifest" "$meta/"
```

</details>

## Configure governance

For Advisory or Strict, [install or reuse the policy and connect the assistant](operations.md#optional-governance) using the verified source above. Return here to finish the skill pin. For standalone skip this step.

## Record the pin

Prefer your existing lock format and preserve unknown fields. If none exists, save this example as `.archfoundry/architecture-first/pin.json` at the project root. For Shared use `"shared"`. The manifest contains the per-file hashes. Paths are project-relative.

```json
{
  "name": "architecture-first",
  "scope": "project",
  "path": ".agents/skills/architecture-first",
  "source": "https://github.com/abhilashghare/archfoundry",
  "version": "v0.1.0",
  "commit": "6d4466fcda5b9f0e5f3f4f077baf067fab992292",
  "installationMode": "personal",
  "manifest": ".archfoundry/architecture-first/SHA256SUMS",
  "manifestSha256": "2a84236dad32cbc3d12f6b6ae52839fb39e49989f45122d408bc4a7eee9f6c71"
}
```

If governance is active, record its actual revision and location too. This is a record for verification. Assistants do not necessarily enforce it. Stop if the active copy cannot be matched to the pin.

## Verify the installation

From the same terminal, verify the saved manifest, six skill files and licence. Check the pin against the release, chosen mode and actual paths.

<details>
<summary>Windows (PowerShell)</summary>

```powershell
if ((Get-FileHash -Algorithm SHA256 "$meta/SHA256SUMS").Hash -ne $digest) { throw 'Manifest mismatch' }
foreach ($row in Get-Content "$meta/SHA256SUMS") {
    $hash, $file = $row -split '  '
    if ($file -eq 'LICENSE') { $target = "$meta/LICENSE" }
    elseif ($file.StartsWith('skills/architecture-first/')) { $target = "$skill/" + $file.Substring('skills/architecture-first/'.Length) }
    else { continue }
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath $target).Hash -ne $hash) { throw $target }
}
Get-Content "$meta/pin.json"
```

</details>

<details>
<summary>macOS and Linux (Bash)</summary>

```bash
printf '%s  %s\n' "$digest" "$meta/SHA256SUMS" | "${check[@]}"
sed -n -e "s|  skills/architecture-first/|  $skill/|p" -e "s|  LICENSE$|  $meta/LICENSE|p" "$meta/SHA256SUMS" > "$work/installed.sha256"
"${check[@]}" "$work/installed.sha256"
cat "$meta/pin.json"
```

</details>

Run `git status --short --untracked-files=all` and `git diff --cached --name-only`. Personal paths must remain ignored and unstaged. Recheck each with `git check-ignore -v -- <path>`. Shared files should be visible for later review with their attributes. Setup never stages, commits or pushes. After separately authorised staging, check cached attributes, index bytes and clean checkout hashes with automatic line-ending conversion both enabled and disabled.

Open a fresh session from the root. Run the [fresh-session check](operations.md#fresh-session-check) before using the [first assessment prompt](../README.md#first-assessment). Explicit discovery and automatic selection are separate checks. [Troubleshoot or remove the trial](operations.md).

## Tested combinations

Windows tests with Codex CLI 0.180.0 used the short prompt against the earlier public guide. Fresh sessions found the skill after Personal Advisory, Shared Strict and Shared Standalone setup. Adding Shared Advisory preserved the skill and pin. Repeating Shared Strict preserved instructions, policy and pin. Some assistants listed choices without fully explaining them. Ask for clarification before confirming.

Windows manual command checks covered PowerShell Personal setup, Git Bash Shared setup and the Git Bash governance copy and hash checks. Earlier Linux checks covered extraction, verification and copying from a downloaded archive only. Full onboarding on Linux, native macOS, Copilot and Claude Code remains unverified. Discovery does not guarantee automatic skill selection.
