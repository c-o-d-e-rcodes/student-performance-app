# publish_to_github.ps1
# Usage: Open PowerShell in this folder and run: `powershell -ExecutionPolicy Bypass -File .\publish_to_github.ps1`
# This script will initialize git (if needed), create a GitHub repo using `gh` if available,
# or ask for a remote URL to push to. It will not store credentials.

$ErrorActionPreference = 'Stop'

function Read-Choice($prompt, $options, $default) {
    $opts = $options -join "/"
    $choice = Read-Host "$prompt [$opts] (default: $default)"
    if ([string]::IsNullOrWhiteSpace($choice)) { return $default }
    return $choice
}

Write-Host "Publish to GitHub helper"
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $root

# Check git
try {
    git --version | Out-Null
} catch {
    Write-Error "Git is not installed or not on PATH. Install Git first: https://git-scm.com/downloads"
    exit 1
}

# Determine repo name default
$defaultName = Split-Path -Leaf $root
$repoName = Read-Host "Repository name" -Prompt "Repository name (default: $defaultName)"
if ([string]::IsNullOrWhiteSpace($repoName)) { $repoName = $defaultName }
$description = Read-Host "Repository description (optional)"
$visibility = Read-Choice "Visibility" @("public","private") "public"

# Initialize git if necessary
if (-not (Test-Path (Join-Path $root ".git"))) {
    Write-Host "Initializing git repository..."
    git init
} else {
    Write-Host "Git repository already initialized."
}

# Add files and commit
git add --all
$commitMessage = "Initial commit"
# Only commit if there are changes staged
$changes = git status --porcelain
if ($changes) {
    git commit -m $commitMessage
} else {
    Write-Host "No changes to commit."
}

# Prefer GitHub CLI if available
$useGH = $false
try {
    gh --version | Out-Null
    $useGH = $true
} catch {}

if ($useGH) {
    Write-Host "GitHub CLI detected — creating repo with gh..."
    $createCmd = "gh repo create `"$repoName`" --$visibility"
    if (-not [string]::IsNullOrWhiteSpace($description)) { $createCmd += " --description `"$description`"" }
    # Use --source to push current folder and --push to push
    $createCmd += " --source . --remote origin --push"
    Write-Host "Running: $createCmd"
    iex $createCmd
    Write-Host "Repository created and pushed."
    # Get URL
    $url = gh repo view --json url -q .url
    Write-Host "Repo URL: $url"
    exit 0
}

# If gh not available, ask for remote URL
Write-Host "GitHub CLI not found. You can create a repo on GitHub.com and paste the remote URL, or choose to open GitHub to create one now."
$openNow = Read-Choice "Open GitHub new repo page in your browser?" @("y","n") "y"
if ($openNow -eq 'y') {
    Start-Process "https://github.com/new"
    Write-Host "Please create a repository named '$repoName' (visibility: $visibility), then return here and paste the remote URL."
}

$remoteUrl = Read-Host "Enter the remote URL (e.g. https://github.com/username/$repoName.git)"
if ([string]::IsNullOrWhiteSpace($remoteUrl)) {
    Write-Error "No remote URL provided. Exiting."
    exit 1
}

# Add remote and push
try {
    # Set main branch name to main
    git branch -M main
    git remote add origin $remoteUrl
} catch {
    Write-Host "Remote may already exist; setting URL to provided value."
    git remote set-url origin $remoteUrl
}

Write-Host "Pushing to remote..."
git push -u origin main

Write-Host "Done. Repository pushed to: $remoteUrl"
Write-Host "Share this URL with your teacher."

exit 0
