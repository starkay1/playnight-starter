# fix-environment.ps1 - 完整环境修复脚本
param(
  [int]$ConsolePort = 55173,
  [int]$MemberPort  = 55174,
  [int]$StaffPort   = 55175,
  [int]$ApiPort     = 55301
)

$root = "D:\开发专用\PLAYNIGHT\playnight-starter"
Set-Location $root

Write-Host "=== 1) 修复 package.json 中的 packageManager ===" -ForegroundColor Green
$pkgPath = "$root\package.json"
$pkg = Get-Content $pkgPath -Raw | ConvertFrom-Json
$pkg.packageManager = "pnpm@9.12.0"
$pkg | ConvertTo-Json -Depth 10 | Set-Content $pkgPath -Encoding UTF8
Write-Host "✓ 已修复 packageManager 版本号"

Write-Host "`n=== 2) 强制重新安装 pnpm ===" -ForegroundColor Green
npm install -g pnpm@9.12.0 --force
Write-Host "✓ pnpm 重新安装完成"

Write-Host "`n=== 3) 修复各应用的端口配置 ===" -ForegroundColor Green
# Console
$consolePkg = "$root\apps\console\package.json"
if (Test-Path $consolePkg) {
    $content = Get-Content $consolePkg -Raw
    $content = $content -replace '"dev": "vite[^"]*"', ('"dev": "vite --host 0.0.0.0 --port ' + $ConsolePort + '"')
    Set-Content $consolePkg -Value $content -Encoding UTF8
    Write-Host "✓ Console 端口配置: $ConsolePort"
}

# Member
$memberPkg = "$root\apps\member\package.json"
if (Test-Path $memberPkg) {
    $content = Get-Content $memberPkg -Raw
    $content = $content -replace '"dev": "vite[^"]*"', ('"dev": "vite --host 0.0.0.0 --port ' + $MemberPort + '"')
    Set-Content $memberPkg -Value $content -Encoding UTF8
    Write-Host "✓ Member 端口配置: $MemberPort"
}

# Staff
$staffPkg = "$root\apps\staff\package.json"
if (Test-Path $staffPkg) {
    $content = Get-Content $staffPkg -Raw
    $content = $content -replace '"dev": "vite[^"]*"', ('"dev": "vite --host 0.0.0.0 --port ' + $StaffPort + '"')
    Set-Content $staffPkg -Value $content -Encoding UTF8
    Write-Host "✓ Staff 端口配置: $StaffPort"
}

Write-Host "`n=== 4) 配置服务器环境变量 ===" -ForegroundColor Green
$envContent = @"
NODE_ENV=development
PORT=$ApiPort
DATABASE_URL=postgres://postgres:postgres@localhost:5432/playnight
REDIS_URL=redis://localhost:6379
JWT_SECRET=replace_me_with_secure_secret
X_API_KEYS=console_key,staff_key,member_key
DEFAULT_LOCALE=th-TH
DEFAULT_CURRENCY=THB
"@
Set-Content "$root\server\.env" -Value $envContent -Encoding UTF8
Write-Host "✓ 服务器环境变量已配置"

Write-Host "`n=== 5) 启动基础服务 ===" -ForegroundColor Green
docker compose -f infra\docker\docker-compose.yml up -d
Write-Host "✓ Docker 服务已启动"

Write-Host "`n=== 6) 重新安装项目依赖 ===" -ForegroundColor Green
# 使用 npx 确保能找到 pnpm
npx pnpm@9.12.0 install
Write-Host "✓ 依赖安装完成"

Write-Host "`n=== 修复完成！===" -ForegroundColor Yellow
Write-Host "请重新启动 PowerShell 窗口，然后运行以下命令："
Write-Host ""
Write-Host "# 启动 API 服务器" -ForegroundColor Cyan
Write-Host "cd `"$root`""
Write-Host "npx pnpm --filter @playnight/server dev"
Write-Host ""
Write-Host "# 启动前端应用（在新窗口中）" -ForegroundColor Cyan
Write-Host "cd `"$root`""
Write-Host "npx pnpm --filter @playnight/console dev"
Write-Host "npx pnpm --filter @playnight/member dev"
Write-Host "npx pnpm --filter @playnight/staff dev"
Write-Host ""
Write-Host "服务地址:" -ForegroundColor Green
Write-Host "Console: http://localhost:$ConsolePort"
Write-Host "Member:  http://localhost:$MemberPort"
Write-Host "Staff:   http://localhost:$StaffPort"
Write-Host "API:     http://localhost:$ApiPort/health"
