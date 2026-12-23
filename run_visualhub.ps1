# VisualHub local runner for Windows PowerShell.
#
# Usage:
#   .\run_visualhub.ps1                 # start the dev server
#   .\run_visualhub.ps1 build           # production build
#   .\run_visualhub.ps1 preview         # serve dist (builds it if missing)
#   .\run_visualhub.ps1 check           # run every content validator
#   .\run_visualhub.ps1 --stop          # stop the server started by this script
#   .\run_visualhub.ps1 dev --port 5173 # extra args go to the npm script
#
# If PowerShell blocks the file, run:
#   powershell -ExecutionPolicy Bypass -File .\run_visualhub.ps1
param(
  [ValidateSet("dev", "build", "preview", "check", "stop", "--stop")]
  [string]$Mode = "dev",
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$Rest = @()
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Webapp = Join-Path $Root "webapp"
$PidFile = Join-Path $Root ".visualhub-run.pid"

function Stop-RunningServer {
  if (-not (Test-Path $PidFile)) { Write-Host "No running VisualHub server."; return }
  $serverPid = Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1
  Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
  if (-not $serverPid) { Write-Host "No running VisualHub server."; return }
  $proc = Get-Process -Id ([int]$serverPid) -ErrorAction SilentlyContinue
  if (-not $proc) { Write-Host "No running VisualHub server (stale pid file removed)."; return }
  Write-Host "==> Stopping VisualHub server (pid $serverPid)..."
  & taskkill.exe /PID $serverPid /T /F | Out-Null
  Write-Host "Stopped."
}

if ($Mode -in @("stop", "--stop") -or $Rest -contains "--stop" -or $Rest -contains "-Stop") {
  Stop-RunningServer
  exit 0
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js is required (20+)." }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw "npm is required." }

if (-not (Test-Path (Join-Path $Webapp "node_modules"))) {
  Write-Host "==> Installing webapp dependencies..."
  Push-Location $Webapp
  try {
    if (Test-Path "package-lock.json") { npm ci } else { npm install }
  } finally {
    Pop-Location
  }
}

function Invoke-Npm([string]$ScriptName, [string[]]$Extra) {
  Push-Location $Webapp
  try {
    if ($Extra.Count -gt 0) { npm run $ScriptName -- @Extra } else { npm run $ScriptName }
  } finally {
    Pop-Location
  }
}

# Runs a server in the foreground and records this shell's pid so another
# terminal can stop the whole process tree.
function Start-NpmServer([string]$ScriptName, [string[]]$Extra) {
  if (Test-Path $PidFile) {
    $old = Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($old -and (Get-Process -Id ([int]$old) -ErrorAction SilentlyContinue)) {
      throw "VisualHub is already running (pid $old). Use --stop first."
    }
    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
  }
  Set-Content -Path $PidFile -Value $PID
  try {
    Invoke-Npm $ScriptName $Extra
  } finally {
    if (Test-Path $PidFile) {
      $now = Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1
      if ($now -eq "$PID") { Remove-Item $PidFile -Force -ErrorAction SilentlyContinue }
    }
  }
}

switch ($Mode) {
  "dev" {
    Write-Host "==> VisualHub dev server - Node $(node -v) - Ctrl+C to stop"
    Start-NpmServer "dev" $Rest
  }
  "build" {
    Invoke-Npm "build" $Rest
  }
  "preview" {
    if (-not (Test-Path (Join-Path $Webapp "dist"))) {
      Write-Host "==> No dist/ yet, building first..."
      Invoke-Npm "build" @()
    }
    Start-NpmServer "preview" $Rest
  }
  "check" {
    Push-Location $Root
    try {
      Write-Host "==> Lessons"; node tools/validate-lessons.mjs
      Write-Host "==> Widget indices"; node tools/check-widget-indices.mjs
      Write-Host "==> SQL"; node tools/validate-sql.mjs
      Write-Host "==> System Design"; node tools/validate-system-design.mjs
      Write-Host "==> All content checks passed"
    } finally {
      Pop-Location
    }
  }
}
