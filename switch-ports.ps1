# switch-ports.ps1
param(
  [int]$ConsolePort = 55173,
  [int]$MemberPort  = 55174,
  [int]$StaffPort   = 55175,
  [int]$ApiPort     = 55301
)

function Test-Port([int]$p){
  try {
    $conn = Get-NetTCPConnection -LocalPort $p -ErrorAction SilentlyContinue
    if ($conn) { return $true } else { return $false }
  } catch { return $false }
}

function Replace-InFile($path, $from, $to){
  if (!(Test-Path $path)) { throw "File not found: $path" }
  $txt = Get-Content -Raw -LiteralPath $path
  $new = $txt -replace [regex]::Escape($from), $to
  if ($txt -ne $new) {
    Set-Content -LiteralPath $path -Value $new -Encoding UTF8
    Write-Host "  ✓ Patched: $path"
  } else {
    Write-Host "  (no change): $path"
  }
}

$root = "D:\开发专用\PLAYNIGHT\playnight-starter"
if (!(Test-Path $root)) { throw "路径不存在：$root" }
Set-Location $root

Write-Host "=== 1) 端口占用检测 ==="
$map = @{
  "Console" = $ConsolePort
  "Member"  = $MemberPort
  "Staff"   = $StaffPort
  "API"     = $ApiPort
}
$used = @{}
foreach($k in $map.Keys){
  $p = $map[$k]
  $busy = Test-Port $p
  Write-Host (" - {0} -> {1} {2}" -f $k, $p, ($(if($busy){"[占用]"}else{"[可用]"})))
  $used[$k] = $busy
}
if ($used.Values -contains $true){
  Write-Host "`n提示：如果有占用，脚本仍会强制改成这些端口；请自行关闭冲突进程后再启动 dev。" -ForegroundColor Yellow
}

Write-Host "`n=== 2) 修改前端 Vite 端口 ==="
Replace-InFile "$root\apps\console\package.json" '"dev": "vite --port 5173"'    ('"dev": "vite --port ' + $ConsolePort + '"')
Replace-InFile "$root\apps\member\package.json"  '"dev": "vite --port 5174"'    ('"dev": "vite --port ' + $MemberPort + '"')
Replace-InFile "$root\apps\staff\package.json"   '"dev": "vite --port 5175"'    ('"dev": "vite --port ' + $StaffPort + '"')

Write-Host "`n=== 3) 写入后端 API 端口（server/.env） ==="
$envPath = "$root\server\.env"
@"
NODE_ENV=development
PORT=$ApiPort
DATABASE_URL=postgres://postgres:postgres@localhost:5432/playnight
REDIS_URL=redis://localhost:6379
JWT_SECRET=replace_me
X_API_KEYS=console_key,staff_key,member_key
DEFAULT_LOCALE=th-TH
DEFAULT_CURRENCY=THB
"@ | Set-Content -LiteralPath $envPath -Encoding UTF8
Write-Host "  ✓ Wrote $envPath"

Write-Host "`n=== 4) 重启依赖服务（Docker + dev） ==="
docker compose -f infra\docker\docker-compose.yml up -d
if ($LASTEXITCODE -ne 0) { throw "Docker compose 启动失败" }

# 提示：请在单独的终端运行 pnpm dev，避免脚本阻塞。
Write-Host "`n请在新的 PowerShell 窗口执行："
Write-Host "cd `"$root`"; pnpm dev" -ForegroundColor Cyan

Write-Host "`n=== 5) 自检命令（可选） ==="
Write-Host ("Console : http://localhost:{0}" -f $ConsolePort)
Write-Host ("Member  : http://localhost:{0}" -f $MemberPort)
Write-Host ("Staff   : http://localhost:{0}" -f $StaffPort)
Write-Host ("API     : http://localhost:{0}/health" -f $ApiPort)
