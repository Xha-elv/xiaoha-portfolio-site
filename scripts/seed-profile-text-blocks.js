const { Client } = require("pg");

const blocks = [
  [
    1,
    "intro",
    "Island Passport",
    "你好，我是小哈",
    "这里是一张竖向浏览的岛民资料卡。它会把我的基本信息、兴趣、技能和作品气质穿插在一条小岛路线里，后续可以继续替换成真实照片、摄影图或游戏截图。",
  ],
  [
    2,
    "outro",
    "Construction",
    "小岛告示牌",
    "正在施工扩建中。。。",
  ],
];

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required.");
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();
  await client.query(`
    create table if not exists public.profile_text_blocks (
      id bigint generated always as identity primary key,
      display_order integer,
      key text not null unique check (key in ('intro', 'outro')),
      kicker text not null,
      title text not null,
      body text not null,
      created_at timestamptz not null default now()
    );

    alter table public.profile_text_blocks enable row level security;
    drop policy if exists "public can read profile_text_blocks" on public.profile_text_blocks;
    create policy "public can read profile_text_blocks" on public.profile_text_blocks for select to anon, authenticated using (true);
  `);

  await client.query("begin");
  await client.query("delete from public.profile_text_blocks");
  for (const block of blocks) {
    await client.query(
      "insert into public.profile_text_blocks (display_order, key, kicker, title, body) values ($1, $2, $3, $4, $5)",
      block,
    );
  }
  await client.query("commit");

  const { rows } = await client.query(
    "select display_order, key, kicker, title, body from public.profile_text_blocks order by display_order",
  );
  await client.end();

  console.log(JSON.stringify(rows, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
