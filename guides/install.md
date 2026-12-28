# Install architecture-first v0.1.0

[Quick Start](../README.md#quick-start) · [Windows](#windows-powershell) · [macOS and Linux](#macos-and-linux) · [Visibility](#choose-visibility) · [Pin](#record-the-pin) · [Verify](#verify-the-installation)

Use a permitted Git project, an assistant with project skills enabled and a fresh terminal at the project root. Run only the blocks for your shell, in order, in the same terminal. **Stop on any error or unexpected result.** Keep credentials and private project content out of downloads and prompts.

## Choose one destination

| Assistant | Project folder | Evidence and first check |
|---|---|---|
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `.agents/skills/architecture-first/` | Tested on Windows with Codex CLI 0.180.0. The AI-assisted Personal install, fresh-session discovery and explicit Greenfield review passed. Try `$architecture-first`. |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | `.github/skills/architecture-first/` or `.agents/skills/architecture-first/` | The [v0.1.0 release](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0) reports discovery in selected setups. This walkthrough is untested in Copilot. Check your client's skills list. |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/architecture-first/` | Vendor-documented path. ArchFoundry execution untested. Check for `/architecture-first`. |

Manual tests covered PowerShell Personal and Git Bash Shared setup on Windows. Linux checks used a downloaded archive for extraction, verification and copying. Native macOS, automatic skill selection and AI-assisted Shared setup remain untested.

Examples use `.agents`. For another destination replace **every** `.agents` in paths, rules and the pin with the chosen directory. Avoid duplicate copies. Project-local Personal visibility is different from an assistant's home-directory installation.

## Before writing

Run `git rev-parse --show-toplevel` and `git status --short --untracked-files=all`. Check local instructions, ignored files, other skill locations, governance, licences and lock records. Identify any existing installation even if excluded from Git. For an existing project with no installation the same steps apply. If already installed, [verify or upgrade](operations.md#upgrade-and-rollback) instead. Preserve a private recovery copy before changing anything. Preserve legacy pins, overrides and visibility. Never follow linked destinations outside the project or overwrite a file.

These commands assume new skill and metadata folders and no existing pin convention. Where a convention exists, use its paths and format in all steps instead. For standalone use leave governance unchanged. Resolve any missing required policy before proceeding.

Compare the commit and manifest digest below with the [published release](https://github.com/abhilashghare/archfoundry/releases/tag/v0.1.0) and its `SHA256SUMS` asset. Download the immutable source archive, not a moving branch. Use private temporary storage outside the project. Check that the source archive is from the trusted release. Verify all 11 files before installing, even when omitting governance. The 11 checksums apply only to the v0.1.0 archive. These newer onboarding instructions are separate.

## Windows PowerShell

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

Continue with [visibility](#choose-visibility).

## macOS and Linux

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

## Choose visibility

Use one option. Check `git ls-files --stage -- <path>`, `git check-ignore -v --no-index -- <path>` and `git check-attr -a -- <path>` for each proposed file, including parent rules. Replace `<path>` with the actual name. Expect no tracked destination, and review any matching rule. Back up affected rules and local state privately, including previously absent files. Check packaging and sync tools separately from Git.

### Personal trial

Leave tracked files untouched. Run `git rev-parse --git-path info/exclude`. In that local file append only uncovered entries from this block once, preserving existing rules. Use literal, Git-escaped root-relative paths. Never exclude a whole directory or a project instruction file.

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

### Shared team installation

Use only with project authority. All nine paths above must be eligible for tracking. Resolve blocking exclusions with the project owner. Never force-add. Keep the pin sanitised. For files pinned by raw hash, reuse effective byte-preserving attributes. Otherwise add one exact rule per uncovered file in a labelled block in the root `.gitattributes`, for example:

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

Confirm `git check-attr text -- <path>` reports `unset` for each example. Resolve conflicting filters, encoding or nested overrides first. Never change global Git settings.

## Copy the verified files

Check the extracted tree for unexpected links before copying. The skill contains six files. Keep the MIT notice and original hashes alongside the pin, separate from the project's licence.

**PowerShell**

```powershell
if ((Test-Path $skill) -or (Test-Path $meta)) { throw 'Existing installation' }
New-Item -ItemType Directory -Path $meta | Out-Null
New-Item -ItemType Directory -Path $skill | Out-Null
Copy-Item -Recurse -Path "$src/skills/architecture-first/*" -Destination $skill
Copy-Item -LiteralPath "$src/LICENSE", $manifest -Destination $meta
```

**Bash**

```bash
test ! -e "$skill" && test ! -e "$meta" || exit 1
mkdir -p "$(dirname "$meta")" "$(dirname "$skill")"
mkdir "$meta" "$skill"
cp -R "$src/skills/architecture-first/." "$skill/"
cp "$src/LICENSE" "$manifest" "$meta/"
```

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

**PowerShell**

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

**Bash**

```bash
printf '%s  %s\n' "$digest" "$meta/SHA256SUMS" | "${check[@]}"
sed -n -e "s|  skills/architecture-first/|  $skill/|p" -e "s|  LICENSE$|  $meta/LICENSE|p" "$meta/SHA256SUMS" > "$work/installed.sha256"
"${check[@]}" "$work/installed.sha256"
cat "$meta/pin.json"
```

Run `git status --short --untracked-files=all` and `git diff --cached --name-only`. Personal paths must remain ignored and unstaged. Recheck each with `git check-ignore -v -- <path>`. Shared files should be visible for later review with their attributes. Setup never stages or commits. After separately authorised staging, check cached attributes, index bytes and clean checkout hashes with automatic line-ending conversion both enabled and disabled.

Open a fresh session from the root. Check the loaded skill path, policy and version before using the [first assessment prompt](../README.md#first-assessment). Explicit discovery and automatic selection are separate checks. [Troubleshoot or remove the trial](operations.md).
