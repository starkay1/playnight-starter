# repair-and-run.ps1
param(
  [int]$ConsolePort = 55173,
  [int]$MemberPort  = 55174,
  [int]$StaffPort   = 55175,
  [int]$ApiPort     = 55301
)

function Patch($file, $from, $to) {
  if (!(Test-Path $file)) { throw "找不到文件: $file" }
  $t = Get-Content -Raw -LiteralPath $file
  $n = $t -replace [regex]::Escape($from), $to
  if ($t -ne $n) { Set-Content -LiteralPath $file -Value $n -Encoding UTF8; Write-Host "Patched: $file" }
}

$root = "D:\开发专用\PLAYNIGHT\playnight-starter"
Set-Location $root

# 写死 Vite 端口和 host（避免绑定 127.0.0.1/IPv6 的差异）
Patch "$root\apps\console\package.json" '"dev": "vite --port 5173"' ('"dev": "vite --host 0.0.0.0 --port ' + $ConsolePort + '"')
Patch "$root\apps\member\package.json"  '"dev": "vite --port 5174"' ('"dev": "vite --host 0.0.0.0 --port ' + $MemberPort + '"')
Patch "$root\apps\staff\package.json"   '"dev": "vite --port 5175"' ('"dev": "vite --host 0.0.0.0 --port ' + $StaffPort + '"')

# 写 server .env（API 端口）
@"
NODE_ENV=development
PORT=$ApiPort
DATABASE_URL=postgres://postgres:postgres@localhost:5432/playnight
REDIS_URL=redis://localhost:6379
JWT_SECRET=replace_me
X_API_KEYS=console_key,staff_key,member_key
DEFAULT_LOCALE=th-TH
DEFAULT_CURRENCY=THB
"@ | Set-Content -LiteralPath "$root\server\.env" -Encoding UTF8

# 确保依赖 & 基础服务
pnpm install
docker compose -f infra\docker\docker-compose.yml up -d
Write-Host "`n修复完成。下一步请用多窗口分别启动四个服务（见下）。"
