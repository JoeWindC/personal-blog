param(
  [string]$RepoName = "personal-blog",
  [switch]$Private
)

$ErrorActionPreference = "Stop"
$repoOwner = "JoeWindC"

function Require-Command {
  param([string]$Name)

  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Missing required command: $Name"
  }
}

function Run-Native {
  param(
    [string]$Command,
    [string[]]$Arguments
  )

  & $Command @Arguments
  if ($LASTEXITCODE -ne 0) {
    throw "Command failed: $Command $($Arguments -join ' ')"
  }
}

Require-Command git
Require-Command gh

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$safeRoot = $root.Replace("\", "/")

gh auth status | Out-Host

$previousErrorActionPreference = $ErrorActionPreference
$ErrorActionPreference = "Continue"
git config --global --add safe.directory $safeRoot
$ErrorActionPreference = $previousErrorActionPreference

$previousErrorActionPreference = $ErrorActionPreference
$ErrorActionPreference = "Continue"
git rev-parse --is-inside-work-tree 1>$null 2>$null
$isGitRepo = $LASTEXITCODE -eq 0
$ErrorActionPreference = $previousErrorActionPreference

if (-not $isGitRepo) {
  if (Test-Path ".git") {
    Remove-Item -LiteralPath ".git" -Recurse -Force
  }
  git init -b main
}

git config user.name $repoOwner
git config user.email "$repoOwner@users.noreply.github.com"

$repoVisibility = if ($Private) { "--private" } else { "--public" }

$repoExists = $true
$ErrorActionPreference = "Continue"
gh repo view "$repoOwner/$RepoName" 1>$null 2>$null
if ($LASTEXITCODE -ne 0) {
  $repoExists = $false
}
$ErrorActionPreference = $previousErrorActionPreference

if (-not $repoExists) {
  Run-Native gh @("repo", "create", $RepoName, $repoVisibility, "--source", ".", "--remote", "origin")
}
else {
  git remote get-url origin 1>$null 2>$null
  if ($LASTEXITCODE -ne 0) {
    Run-Native git @("remote", "add", "origin", "https://github.com/$repoOwner/$RepoName.git")
  }
}

Run-Native git @("add", ".github", ".gitignore", "404.html", "README.md", "article.html", "article.js", "index.html", "netlify.toml", "posts-data.js", "script.js", "server.js", "start-preview.ps1", "styles.css", "vercel.json", "deploy-github-pages.ps1")

if (-not (git diff --cached --quiet)) {
  Run-Native git @("commit", "-m", "Create personal blog")
}

Run-Native git @("branch", "-M", "main")
Run-Native git @("push", "-u", "origin", "main")

Write-Host "Push complete. GitHub Actions will deploy Pages from .github/workflows/deploy-pages.yml."

Write-Host ""
Write-Host "Deployment started."
Write-Host "Repository: https://github.com/$repoOwner/$RepoName"
Write-Host "Pages URL: https://$($repoOwner.ToLower()).github.io/$RepoName/"
