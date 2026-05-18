const { Client } = require("pg");

const profileItems = [
  [1, "basic", "我的名字", "小哈", "icon-variant"],
  [2, "interest", "我的兴趣", "短视频、摄影、游戏、AI工具、数码科技", "icon-critterpedia"],
  [3, "basic", "我的性别", "男", "icon-miles"],
  [4, "basic", "我的年龄", "00后", "icon-map"],
  [5, "basic", "我的MBTI人格", "INFP / 内容探索型", "icon-chat"],
  [6, "basic", "我的星座", "待补充", "icon-design"],
  [7, "interest", "我的特长", "选题拆解、脚本策划、拍摄指导、剪辑复盘", "icon-camera"],
  [8, "basic", "我的家乡", "待补充", "icon-helicopter"],
  [9, "basic", "我喜欢的城市", "北京 / 成都 / 上海", "icon-map"],
  [10, "basic", "我的学校", "待补充", "icon-diy"],
  [11, "interest", "我的标签", "AI编导 / 摄影师 / 游戏玩家 / 科技内容创作者", "icon-shopping"],
  [12, "interest", "我的技能", "短视频编导、直播搭建、账号矩阵、AIGC内容策划", "icon-diy"],
  [13, "culture", "我喜欢的音乐", "流行、说唱、Live现场、电影原声", "icon-chat"],
  [14, "culture", "我喜欢的歌手", "周杰伦 / 林俊杰 / 陈奕迅", "icon-miles"],
  [15, "culture", "我喜欢的电影", "科幻、悬疑、成长向电影", "icon-design"],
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
  await client.query("begin");

  await client.query("delete from public.profile_items");
  for (const item of profileItems) {
    await client.query(
      "insert into public.profile_items (display_order, section, label, value, icon) values ($1, $2, $3, $4, $5)",
      item,
    );
  }

  await client.query("commit");
  const { rows } = await client.query(
    "select display_order, section, label, value from public.profile_items order by display_order",
  );
  await client.end();

  console.log(JSON.stringify(rows, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
