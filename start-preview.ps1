param(
  [int]$Port = 4173
)

$env:PORT = $Port
& 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' (Join-Path $PSScriptRoot 'server.js')
