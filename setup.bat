@echo off
chcp 65001 >nul
setlocal

cd /d "D:\开发专用\PLAYNIGHT\playnight-starter"

echo [1/4] Installing dependencies with pnpm...
pnpm install || goto :error

echo [2/4] Starting Docker services (Postgres + Redis)...
docker compose -f infra\docker\docker-compose.yml up -d || goto :error

echo [3/4] Initializing database schema (001_init.sql)...
FOR /F "tokens=*" %%i IN ('docker compose -f infra\docker\docker-compose.yml ps --services --status=running ^| findstr /i "postgres"') DO set PG_SVC=%%i
FOR /F "tokens=*" %%i IN ('docker compose -f infra\docker\docker-compose.yml ps --format "{{.Name}}" ^| findstr /i "%PG_SVC%"') DO set PG_NAME=%%i
docker exec -i %PG_NAME% psql -U postgres -d playnight < infra/sql/001_init.sql || goto :error

echo [4/4] Starting dev servers (server + console + staff + member)...
pnpm dev || goto :error

echo.
echo ✅ Setup Complete!
echo Console:  http://localhost:5173
echo Member:   http://localhost:5174
echo Staff:    http://localhost:5175
echo API:      http://localhost:3001/health
echo.
pause
exit /b 0

:error
echo ❌ Something went wrong. Check the logs above.
pause
exit /b 1
