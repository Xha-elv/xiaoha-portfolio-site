# Supabase 内容管理说明

当前网站已经支持从 Supabase 读取内容。没有配置 Supabase 时，会自动使用 `src/lib/mock-data.ts` 里的本地占位内容。

## 1. 创建数据库表

进入 Supabase 项目后台：

1. 打开 `SQL Editor`
2. 粘贴并运行 `supabase/schema.sql`
3. 粘贴并运行 `supabase/seed.sql`

## 2. 配置环境变量

在项目根目录新建 `.env.local`：

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

这两个值在 Supabase 后台的 `Project Settings > API` 里复制。

## 3. 可编辑内容表

- `site_settings`: 入口页、首页、各页面标题、按钮文案
- `works`: 作品区内容
- `experiences`: 首页经历公告栏内容
- `ability_tags`: 能力关键词
- `contacts`: 联系方式
- `accounts`: 过往账号
- `skills`: 技能
- `photos`: 摄影作品分类
- `games`: 游戏爱好

列表顺序由 `display_order` 控制，数字越小越靠前。
