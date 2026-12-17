# Stage project changes only (never node_modules or local secrets)
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$exclude = @(
  "node_modules",
  ".env.local",
  ".next",
  "_boot_started.flag"
)

git add -A
foreach ($path in $exclude) {
  git reset -- $path 2>$null
}

$staged = git diff --cached --name-only
if (-not $staged) {
  Write-Host "Nothing to commit."
  exit 0
}

Write-Host "Staged files:"
$staged | ForEach-Object { Write-Host "  $_" }

git commit -m "Add Next.js 15 Hallmark Scholars landing page" -m @"
- Marketing site for research mentoring with hero, services, packages, FAQ, and CTA sections
- English and Arabic i18n with RTL-aware layout and shared content module
- Tailwind v4 design tokens, global styles, and reusable section components
- Calendly booking via env config (.env.example); privacy and terms pages
- Dev restart scripts and package-lock.json for reproducible installs
"@

git push origin main
git log -1 --oneline