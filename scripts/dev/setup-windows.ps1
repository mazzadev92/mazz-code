<#
.SYNOPSIS
    Vérifie les prérequis de développement MAZZ CODE sous Windows et installe les dépendances Node si nécessaire.
.DESCRIPTION
    Script idempotent : ne touche à aucun secret et n'écrit rien hors du dépôt mazz-code.
#>

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
Set-Location $RepoRoot

Write-Host "=== Vérification de l'environnement MAZZ CODE ===" -ForegroundColor Cyan

$missing = @()

# 1. Node.js >= 24.9.0
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVer = (node -v).TrimStart('v')
    Write-Host "[OK] Node.js : v$nodeVer" -ForegroundColor Green
    if ([version]$nodeVer -lt [version]"24.9.0") {
        Write-Host "[ATTENTION] Node.js >= 24.9.0 requis (actuel : v$nodeVer)." -ForegroundColor Yellow
        $missing += "Node.js >= 24.9.0 (https://nodejs.org/)"
    }
} else {
    Write-Host "[MANQUANT] Node.js introuvable." -ForegroundColor Red
    $missing += "Node.js >= 24.9.0 (https://nodejs.org/)"
}

# 2. pnpm
if (Get-Command pnpm -ErrorAction SilentlyContinue) {
    $pnpmVer = (pnpm -v).Trim()
    Write-Host "[OK] pnpm : $pnpmVer" -ForegroundColor Green
} else {
    Write-Host "[MANQUANT] pnpm introuvable." -ForegroundColor Red
    $missing += "pnpm 11.x (exécuter : corepack enable ; corepack prepare pnpm@11.28.5 --activate)"
}

# 3. Python
if (Get-Command python -ErrorAction SilentlyContinue) {
    $pyVer = (python --version 2>&1).ToString().Trim()
    Write-Host "[OK] $pyVer" -ForegroundColor Green
} else {
    Write-Host "[MANQUANT] Python introuvable." -ForegroundColor Red
    $missing += "Python 3.11+ (https://www.python.org/)"
}

# 4. Git
if (Get-Command git -ErrorAction SilentlyContinue) {
    $gitVer = (git --version).Trim()
    Write-Host "[OK] $gitVer" -ForegroundColor Green
} else {
    Write-Host "[MANQUANT] Git introuvable." -ForegroundColor Red
    $missing += "Git for Windows (https://git-scm.com/)"
}

if ($missing.Count -gt 0) {
    Write-Host "`nOutils à installer ou mettre à jour :" -ForegroundColor Yellow
    foreach ($m in $missing) {
        Write-Host " - $m" -ForegroundColor Yellow
    }
    exit 1
}

# 5. Dépendances Node (idempotent)
if (-not (Test-Path (Join-Path $RepoRoot "node_modules"))) {
    Write-Host "`nnode_modules absent : lancement de pnpm install..." -ForegroundColor Cyan
    pnpm install
} else {
    Write-Host "`n[OK] node_modules déjà présent." -ForegroundColor Green
}

# 6. Environnement virtuel Python du Control Plane (vérification uniquement)
$venvPython = Join-Path $RepoRoot "services\mazz_control\.venv\Scripts\python.exe"
if (Test-Path $venvPython) {
    Write-Host "[OK] Environnement virtuel Python détecté : services/mazz_control/.venv" -ForegroundColor Green
} else {
    Write-Host "[INFO] services/mazz_control/.venv absent. Créez-le si vous lancez le Control Plane :" -ForegroundColor Yellow
    Write-Host "       python -m venv services/mazz_control/.venv" -ForegroundColor Yellow
}

Write-Host "`nEnvironnement prêt." -ForegroundColor Cyan
