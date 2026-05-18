# Personal Portfolio Site (Animal Style)

## 1) 配置环境变量
复制 `.env.example` 为 `.env.local`，填入：

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 2) Supabase 建表与种子
在 Supabase SQL Editor 依次执行：

1. `supabase/schema.sql`
2. `supabase/seed.sql`

## 3) 本地运行
```powershell
npm.cmd install
npm.cmd run dev
```

## 4) 生产构建
```powershell
npm.cmd run build
npm.cmd run start
```

## 5) Vercel 部署
当前机器的 token 无效，请先登录后执行：

```powershell
npx.cmd vercel login
npx.cmd vercel --prod --yes
```

如果你有 Vercel Token，也可：

```powershell
npx.cmd vercel --prod --yes --token <YOUR_VERCEL_TOKEN>
```
