$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
if ($nodeCommand) {
    $visionNode = $nodeCommand.Source
} else {
    $runtimePaths = Get-ChildItem -Path "$env:ProgramFiles/WindowsApps/OpenAI.CodexPrimaryRuntime.*/dependencies/node/bin/node.exe" -ErrorAction SilentlyContinue | Sort-Object FullName -Descending
    $visionNode = $runtimePaths | Select-Object -First 1 -ExpandProperty FullName
}
if (-not $visionNode) {
    Write-Host 'Node.js 18+ was not found. Install Node.js and run: node server.cjs' -ForegroundColor Yellow
    exit 1
}
& $visionNode (Join-Path $PSScriptRoot 'server.cjs') --open
exit $LASTEXITCODE
