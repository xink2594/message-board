-- 需求收集留言板表结构
-- 在 Supabase SQL Editor 中执行此脚本

-- 1. 创建需求表
create table posts (
  id          bigint generated always as identity primary key,
  software    text        not null,  -- 软件/网页名称
  problem     text        not null,  -- 遇到的问题
  improvement text        not null,  -- 希望改进的方面
  author      text        not null,  -- 提交者大名
  created_at  timestamptz not null default now()
);

-- 2. 创建评论表
create table comments (
  id          bigint generated always as identity primary key,
  post_id     bigint      not null references posts(id) on delete cascade,
  author      text        not null,
  content     text        not null,
  reply_floor int,                    -- 回复的楼层号，null 表示不是回复
  created_at  timestamptz not null default now()
);

-- 3. 开启行级安全
alter table posts enable row level security;
alter table comments enable row level security;

-- 4. Posts 策略
create policy "公开读取" on posts for select using (true);
create policy "公开提交" on posts for insert with check (true);
create policy "公开删除" on posts for delete using (true);

-- 5. Comments 策略
create policy "公开读取评论" on comments for select using (true);
create policy "公开提交评论" on comments for insert with check (true);

-- 6. 索引
create index idx_posts_created_at on posts (created_at desc);
create index idx_comments_post_id on comments (post_id, created_at asc);
