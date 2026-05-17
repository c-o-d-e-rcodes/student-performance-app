# run_all.ps1 - automates venv, install, train, and start server
# Usage: Open PowerShell in this folder and run: `powershell -ExecutionPolicy Bypass -File .\run_all.ps1`

$ErrorActionPreference = 'Stop'

Write-Host "Running automated setup (venv -> install -> train -> run)"

$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
$venvPath = Join-Path $root 'venv'
$pythonExe = Join-Path $venvPath 'Scripts\python.exe'

# 1. Create venv if missing
if (-not (Test-Path $venvPath)) {
    Write-Host "Creating virtual environment..."
    python -m venv $venvPath
} else {
    Write-Host "Virtual environment already exists."
}

# Validate python in venv
if (-not (Test-Path $pythonExe)) {
    Write-Error "Python executable not found in venv (expected: $pythonExe). Ensure 'python' is on PATH to create venv."
    exit 1
}

# 2. Upgrade pip and install requirements
Write-Host "Upgrading pip and installing requirements..."
& $pythonExe -m pip install --upgrade pip
& $pythonExe -m pip install -r (Join-Path $root 'requirements.txt')

# 3. Train the model
Write-Host "Training model (this may take a few minutes)..."
& $pythonExe (Join-Path $root 'train_model.py')

# 4. Start the Flask server in a new PowerShell window so this script can finish
Write-Host "Starting Flask server in a new PowerShell window..."
$startCmd = "& '$pythonExe' '$root\app.py'"
Start-Process powershell -ArgumentList "-NoExit","-Command",$startCmd -WorkingDirectory $root

Write-Host "All done — Flask server started in a new window. Visit http://localhost:5000"
