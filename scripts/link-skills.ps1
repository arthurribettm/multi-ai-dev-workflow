<#
.SYNOPSIS
Creates NTFS directory junctions to share skills from ~/.claude/skills across Antigravity and Codex.

.DESCRIPTION
Links either a single skill (-SkillName) or every skill directory (-All) from SourceRoot
into each TargetRoot on Windows using NTFS directory junctions. Existing targets are skipped.

.EXAMPLE
.\scripts\link-skills.ps1 -SkillName handoff -DryRun

.EXAMPLE
.\scripts\link-skills.ps1 -All
#>
[CmdletBinding(DefaultParameterSetName = 'Single')]
param(
    [Parameter(Mandatory, Position = 0, ParameterSetName = 'Single')]
    [ValidateNotNullOrEmpty()]
    [string]$SkillName,

    [Parameter(Mandatory, ParameterSetName = 'All')]
    [switch]$All,

    [string]$SourceRoot = (Join-Path $HOME '.claude\skills'),

    [string[]]$TargetRoots = @(
        (Join-Path $HOME '.gemini\config\skills'),
        (Join-Path $HOME '.agents\skills')
    ),

    [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

if (-not (Test-Path -LiteralPath $SourceRoot -PathType Container)) {
    throw "Source skills directory not found: $SourceRoot"
}

$skillDirs = if ($PSCmdlet.ParameterSetName -eq 'All') {
    @(Get-ChildItem -LiteralPath $SourceRoot -Directory | Sort-Object Name)
} else {
    $singlePath = Join-Path $SourceRoot $SkillName
    if (-not (Test-Path -LiteralPath $singlePath -PathType Container)) {
        throw "Skill directory not found: $singlePath"
    }
    @(Get-Item -LiteralPath $singlePath)
}

if (@($skillDirs).Count -eq 0) {
    Write-Warning "No skill directories found in $SourceRoot"
    return
}

foreach ($skillDir in $skillDirs) {
    $skillFile = Join-Path $skillDir.FullName 'SKILL.md'
    if (-not (Test-Path -LiteralPath $skillFile -PathType Leaf)) {
        Write-Warning "Missing SKILL.md in $($skillDir.FullName)"
    }

    foreach ($targetRoot in $TargetRoots) {
        if (-not (Test-Path -LiteralPath $targetRoot -PathType Container)) {
            if ($DryRun) {
                Write-Host "[DRY-RUN] Create target directory: $targetRoot"
            } else {
                New-Item -ItemType Directory -Path $targetRoot -Force | Out-Null
            }
        }

        $linkPath = Join-Path $targetRoot $skillDir.Name
        if (Test-Path -LiteralPath $linkPath) {
            Write-Host "[SKIP] Target already exists: $linkPath"
            continue
        }

        if ($DryRun) {
            Write-Host "[DRY-RUN] Junction: $linkPath -> $($skillDir.FullName)"
        } else {
            New-Item -ItemType Junction -Path $linkPath -Target $skillDir.FullName | Out-Null
            Write-Host "[OK] Junction: $linkPath -> $($skillDir.FullName)"
        }
    }
}
