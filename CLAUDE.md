# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

需求收集留言板 — 朋友提交有缺陷/广告繁多的软件、网页、工具，主人来重写优化。UI 全部中文。

## 常用命令

```bash
npm run dev        # 启动开发服务器
npm run build      # TypeScript 编译 + Vite 生产构建
npm run lint       # ESLint 检查
npm run preview    # 预览生产构建
```

## 环境配置

复制 `.env.example` 为 `.env`，填入 Supabase 凭据：
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

数据库表结构在 `supabase/schema.sql`，需在 Supabase SQL Editor 中执行。

## 技术栈

React 19 + TypeScript + Vite 8 + TailwindCSS v4（通过 `@tailwindcss/vite` 插件集成）+ Supabase（数据库/后端）+ React Router v7

## 架构说明

**路由**：`src/App.tsx` 配置 BrowserRouter，两个路由：`/`（首页）和 `/post/:id`（详情页）。

**数据层**：`src/lib/supabase.ts` 创建 Supabase 客户端并导出 `Post` 和 `Comment` 类型接口。所有数据库操作直接在组件内调用 supabase client，无独立 API 层或状态管理库。

**跨组件刷新**：HomePage 用 `refreshKey` 递增 + React key 变化来强制 PostGrid 重新获取数据，而非使用全局状态。

**评论回复**：回复时在 content 前自动拼接 `回复#N：` 前缀，`reply_floor` 字段记录被回复的楼层数。评论不收集昵称（author 传空字符串）。

**分页**：PostGrid 使用 Supabase 的 `.range()` 做偏移分页，每页 9 条（3×3 网格）。

**无认证系统**：RLS 策略全部公开（select/insert/delete），任何人可增删。

**注意**：`formatTime` 函数在 PostCard、PostDetail、CommentSection 中各有一份，PostDetail 版本多一个 year 参数。
