@echo off
chcp 65001 >nul
cd /d "D:\开发专用\PLAYNIGHT\playnight-starter"

echo 正在配置环境...

echo NODE_ENV=development > server\.env
echo PORT=55301 >> server\.env
echo DATABASE_URL=postgres://postgres:postgres@localhost:5432/playnight >> server\.env
echo REDIS_URL=redis://localhost:6379 >> server\.env
echo JWT_SECRET=replace_me >> server\.env

echo 启动 Docker 服务...
docker compose -f infra\docker\docker-compose.yml up -d

echo.
echo 请在4个新的命令提示符窗口中分别运行以下命令：
echo.
echo 窗口1 - API服务器：
echo cd "D:\开发专用\PLAYNIGHT\playnight-starter\server"
echo npx tsx src/index.ts
echo.
echo 窗口2 - Console：
echo cd "D:\开发专用\PLAYNIGHT\playnight-starter"
echo npx pnpm --filter @playnight/console dev
echo.
echo 窗口3 - Member：
echo cd "D:\开发专用\PLAYNIGHT\playnight-starter"
echo npx pnpm --filter @playnight/member dev
echo.
echo 窗口4 - Staff：
echo cd "D:\开发专用\PLAYNIGHT\playnight-starter"
echo npx pnpm --filter @playnight/staff dev
echo.
pause
