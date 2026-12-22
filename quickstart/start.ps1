#!/usr/bin/env pwsh
# Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
#
# Choreo Labs licenses this file to you under the Apache License,
# Version 2.0 (the "License"); you may not use this file except
# in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied. See the License for the
# specific language governing permissions and limitations
# under the License.

# Quickstart start: starts the two deployments that setup.ps1 prepared: the Data Plane and the
# Control Plane. Run setup.ps1 once first.
#
# The PowerShell counterpart of start.sh.

$ErrorActionPreference = "Stop"

if ($PSVersionTable.PSVersion.Major -lt 7) {
    Write-Host "[ERROR] The quickstart requires PowerShell 7 (Core) or later." -ForegroundColor Red
    Write-Host "        Install it from https://github.com/PowerShell/PowerShell" -ForegroundColor Yellow
    exit 1
}

$PRODUCT_NAME = "Choreo Identity & Access Manager"

$SCRIPT_DIR = $PSScriptRoot
Set-Location $SCRIPT_DIR

if (-not (Test-Path -LiteralPath ".quickstart-setup-done")) {
    Write-Host "[ERROR] The quickstart has not been set up yet. Run .\setup.ps1 first." -ForegroundColor Red
    exit 1
}

. (Join-Path $SCRIPT_DIR "quickstart-bootstrap.ps1")

function Stop-Quickstart {
    Write-Host ""
    Write-Host "Stopping the Control Plane and the Data Plane..."
    Stop-PortListener -Port $CP_PORT
    Stop-PortListener -Port $DP_PORT
    Write-Host "[OK] Stopped."
}

Stop-PortListener -Port $CP_PORT
Stop-PortListener -Port $DP_PORT

Write-Host "========================================="
Write-Host "   $PRODUCT_NAME Quickstart"
Write-Host "========================================="
Write-Host ""

$processes = @()
try {
    Write-Host "Starting the Data Plane..."
    $processes += Start-Plane -Directory "dp" -Script "start.ps1"

    Write-Host "Starting the Control Plane..."
    $processes += Start-Plane -Directory "cp" -Script "start-cp.ps1"

    Start-Sleep -Seconds 2

    Write-Host ""
    Write-Host "Quickstart running:"
    Write-Host "  Control Plane Console: https://localhost:$CP_PORT/console"
    Write-Host "  Data Plane (the default gateway): https://localhost:$DP_PORT"
    Write-Host ""
    Write-Host "  Sign into the Control Plane's console as the admin: you sign in at the Data Plane, and the"
    Write-Host "  console authors on it. Capture a version of what you built there on the Control Plane, and"
    Write-Host "  populate any other gateway you register from that version."
    Write-Host ""
    Write-Host "Press Ctrl+C to stop both."

    Wait-Process -Id ($processes | ForEach-Object { $_.Id })
}
finally {
    Stop-Quickstart
    foreach ($process in $processes) {
        if ($process -and -not $process.HasExited) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
    }
}
