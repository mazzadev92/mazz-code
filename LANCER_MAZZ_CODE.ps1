<#
.SYNOPSIS
  Lanceur Windows MAZZ Code (passerelle locale MAZZ Control + Studio Web ou Desktop Electron).
.DESCRIPTION
  Démarre automatiquement services/mazz_control sur 127.0.0.1:7070 en arrière-plan si Python et
  FastAPI sont disponibles et si le port 7070 est libre, attend la santé (max 5 secondes, non bloquant),
  puis lance MAZZ Code en mode Web (:3080) ou Desktop Electron (-Desktop).
  Tous les chemins sont résolus dynamiquement depuis $PSScriptRoot.
#>
[CmdletBinding()]
param(
  [switch]$Desktop,
  [int]$Port = 3080,
  [int]$ControlPort = 7070,
  [switch]$NoBrowser,
  [switch]$SkipControl
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$Root = $PSScriptRoot
Set-Location -LiteralPath $Root

function Test-LocalPortOpen {
  param([Parameter(Mandatory = $true)][int]$TargetPort)
  $client = New-Object System.Net.Sockets.TcpClient
  try {
    $async = $client.BeginConnect('127.0.0.1', $TargetPort, $null, $null)
    if ($async.AsyncWaitHandle.WaitOne(250, $false)) {
      $client.EndConnect($async)
      return $true
    }
    return $false
  } catch {
    return $false
  } finally {
    $client.Dispose()
  }
}

function Resolve-MazzPython {
  param([Parameter(Mandatory = $true)][string]$ControlDirectory)
  $candidates = New-Object System.Collections.Generic.List[string]
  if (-not [string]::IsNullOrWhiteSpace($env:MAZZ_PYTHON) -and (Test-Path -LiteralPath $env:MAZZ_PYTHON)) {
    $candidates.Add($env:MAZZ_PYTHON)
  }
  foreach ($rel in @(
    (Join-Path $ControlDirectory '.venv\Scripts\python.exe'),
    (Join-Path $Root '.venv\Scripts\python.exe')
  )) {
    if (Test-Path -LiteralPath $rel) { $candidates.Add($rel) }
  }
  foreach ($cmdName in @('python', 'python3', 'py')) {
    $cmd = Get-Command $cmdName -ErrorAction SilentlyContinue
    if ($null -ne $cmd -and -not [string]::IsNullOrWhiteSpace($cmd.Source)) {
      $candidates.Add($cmd.Source)
    }
  }
  foreach ($candidate in ($candidates | Select-Object -Unique)) {
    try {
      $args = if ([System.IO.Path]::GetFileNameWithoutExtension($candidate) -ieq 'py') {
        @('-3', '-c', 'import fastapi, uvicorn')
      } else {
        @('-c', 'import fastapi, uvicorn')
      }
      & $candidate @args 2>$null | Out-Null
      if ($LASTEXITCODE -eq 0) {
        return $candidate
      }
    } catch {
      continue
    }
  }
  return $null
}

function Wait-ControlHealth {
  param(
    [Parameter(Mandatory = $true)][int]$TargetPort,
    [int]$TimeoutSeconds = 5
  )
  $deadline = [DateTime]::UtcNow.AddSeconds($TimeoutSeconds)
  $healthUrls = @(
    "http://127.0.0.1:$TargetPort/api/status",
    "http://127.0.0.1:$TargetPort/api/quotas",
    "http://127.0.0.1:$TargetPort/"
  )
  while ([DateTime]::UtcNow -lt $deadline) {
    if (Test-LocalPortOpen -TargetPort $TargetPort) {
      foreach ($url in $healthUrls) {
        try {
          $resp = Invoke-WebRequest -Uri $url -Method Get -TimeoutSec 1 -UseBasicParsing -ErrorAction Stop
          if ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 500) {
            return $true
          }
        } catch [System.Net.WebException] {
          $webResp = $_.Exception.Response
          if ($null -ne $webResp) {
            $code = [int]$webResp.StatusCode
            if ($code -ge 200 -and $code -lt 500) {
              return $true
            }
          }
        } catch {
          continue
        }
      }
    }
    Start-Sleep -Milliseconds 250
  }
  return $false
}

Write-Host '[MAZZ Code] Initialisation...'

$controlProcess = $null
$controlDir = Join-Path $Root 'services\mazz_control'
$controlApp = Join-Path $controlDir 'app.py'

if (-not $SkipControl) {
  if (Test-LocalPortOpen -TargetPort $ControlPort) {
    Write-Host "[MAZZ Control] Passerelle deja active sur http://127.0.0.1:$ControlPort"
  } elseif (Test-Path -LiteralPath $controlApp) {
    $pythonExe = Resolve-MazzPython -ControlDirectory $controlDir
    if ($null -eq $pythonExe) {
      Write-Host '[MAZZ Control] Python + FastAPI/Uvicorn introuvables : demarrage sans passerelle locale.'
    } else {
      $logDir = Join-Path $env:LOCALAPPDATA 'MAZZ-Code\logs'
      New-Item -ItemType Directory -Path $logDir -Force | Out-Null
      $outLog = Join-Path $logDir 'mazz-control.out.log'
      $errLog = Join-Path $logDir 'mazz-control.err.log'
      $pyArgs = if ([System.IO.Path]::GetFileNameWithoutExtension($pythonExe) -ieq 'py') {
        @('-3', $controlApp)
      } else {
        @($controlApp)
      }
      $prevPort = $env:MAZZ_PORT
      try {
        $env:MAZZ_PORT = "$ControlPort"
        $controlProcess = Start-Process `
          -FilePath $pythonExe `
          -ArgumentList $pyArgs `
          -WorkingDirectory $controlDir `
          -WindowStyle Hidden `
          -RedirectStandardOutput $outLog `
          -RedirectStandardError $errLog `
          -PassThru
      } finally {
        if ($null -eq $prevPort) { Remove-Item Env:\MAZZ_PORT -ErrorAction SilentlyContinue }
        else { $env:MAZZ_PORT = $prevPort }
      }
      if (Wait-ControlHealth -TargetPort $ControlPort -TimeoutSeconds 5) {
        Write-Host "[MAZZ Control] Passerelle prete sur http://127.0.0.1:$ControlPort (PID $($controlProcess.Id))"
      } else {
        Write-Host "[MAZZ Control] Demarrage en arriere-plan (delai 5s depasse, poursuite du lancement). Journaux : $logDir"
      }
    }
  } else {
    Write-Host '[MAZZ Control] services/mazz_control/app.py absent : poursuite sans passerelle locale.'
  }
}

$env:MAZZ_CONTROL_URL = "http://127.0.0.1:$ControlPort"

try {
  if ($Desktop) {
    $pnpmCmd = Get-Command pnpm -ErrorAction SilentlyContinue
    if ($null -eq $pnpmCmd) {
      throw 'pnpm est requis pour lancer le mode Desktop Electron.'
    }
    $desktopMain = Join-Path $Root 'apps\desktop\lib\main.js'
    $scriptName = if (Test-Path -LiteralPath $desktopMain) { 'start:desktop' } else { 'dev:desktop' }
    Write-Host "[MAZZ Code] Lancement de l'application Desktop Electron ($scriptName)..."
    & $pnpmCmd.Source run $scriptName
    exit $LASTEXITCODE
  } else {
    $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
    if ($null -eq $nodeCmd) {
      throw 'Node.js (>= 24.9) est requis pour lancer MAZZ Code.'
    }
    $cliEntry = Join-Path $Root 'apps\cli\src\bin.ts'
    if (-not (Test-Path -LiteralPath $cliEntry)) {
      throw "Point d'entree CLI introuvable : $cliEntry"
    }
    $cliArgs = @('--import', 'tsx/esm', $cliEntry, 'web', '--port', "$Port")
    if ($NoBrowser) {
      $cliArgs += '--no-open'
    }
    Write-Host "[MAZZ Code] Lancement du Studio Web sur http://127.0.0.1:$Port ..."
    & $nodeCmd.Source @cliArgs
    exit $LASTEXITCODE
  }
} finally {
  if ($null -ne $controlProcess -and -not $controlProcess.HasExited) {
    Stop-Process -Id $controlProcess.Id -Force -ErrorAction SilentlyContinue
  }
}
