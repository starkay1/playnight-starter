# PlayNight Starter (MVP · Windsurf Ready)

This is a **starter package** for the PlayNight MVP (员工端+管理端完整，客人端轻量) with **monorepo** layout.

## What’s inside
- **apps/**
  - **console**: 管理端（任务编排、等级/权限、看板）
  - **staff**: 员工端（打卡、任务、收益、排行榜）
  - **member**: 客人端轻量（注册/签到/钱包/等级/存酒）
- **packages/**
  - **ui**: 统一 UI 组件（HUD、QuestCard、Leaderboard 等）
  - **config**: 设计 Tokens & Skins（夜店/音乐节/嘻哈/鸡尾酒吧）
  - **intl**: i18n 词条（en/th/zh）
  - **hooks**: 通用业务 hooks（useHUD/useQuest/useI18n）
- **server/**: Express + TS（API & hooks 接收器）
- **infra/**: docker-compose、SQL migrations、k6 压测占位

## Quick start
```bash
pnpm i
pnpm dev      # parallel dev: server + console + staff + member
docker compose -f infra/docker/docker-compose.yml up -d
```

## Env
Copy `.env.example` to `.env` (server & apps can read via Vite env)
```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgres://postgres:postgres@localhost:5432/playnight
REDIS_URL=redis://localhost:6379
JWT_SECRET=replace_me
X_API_KEYS=console_key,staff_key,member_key
DEFAULT_LOCALE=th-TH
DEFAULT_CURRENCY=THB
```

## MVP Scope
- 员工端/管理端 **不可阉割**
- 客人端 **轻量闭环**
- i18n (EN/TH/ZH), currency THB default
