import { SITE_BASE_PATH } from "@/lib/site-config";

export type OrderedItem = { id?: number; display_order?: number };
export type Work = OrderedItem & {
  title: string;
  type?: string;
  role: string;
  result: string;
  description?: string;
  cover_url?: string;
  video_url?: string;
};
export type Account = OrderedItem & { platform: string; name: string; followers: string; note: string };
export type Skill = OrderedItem & { name: string; description?: string };
export type Photo = OrderedItem & { category: string; description: string };
export type Game = OrderedItem & { name: string; rank: string; focus: string };
export type Experience = OrderedItem & {
  type?: "overview" | "normal";
  time: string;
  title: string;
  meta?: string;
  text: string[];
  result?: string;
};
export type AbilityTag = OrderedItem & { name: string };
export type Contact = OrderedItem & { label: string; value: string };
export type SiteSetting = { key: string; value: string };
export type ProfileItem = OrderedItem & {
  section: "basic" | "interest" | "culture";
  label: string;
  value: string;
  icon: string;
};
export type ProfileGame = OrderedItem & { key: string; label: string; rank: string };
export type ProfileMedia = OrderedItem & {
  slot: "avatar" | "life" | "decor";
  title: string;
  caption: string;
  image_url: string;
};
export type ProfileTextBlock = OrderedItem & {
  key: "intro" | "outro";
  kicker: string;
  title: string;
  body: string;
};

export const siteSettingsMock: Record<string, string> = {
  entryTitle: "小哈的个人主页",
  entrySubtitle: "短视频编导 / 摄影师 / 游戏玩家的个人作品岛",
  sidebarTitle: "小哈的个人主页",
  sidebarFooter: "面试展示版",
  navHome: "我的小岛",
  navWorks: "小岛放映厅",
  navAccounts: "岛民账号",
  navSkills: "岛民技能",
  navPhoto: "小岛展厅",
  navGames: "小岛娱乐",
  homeEyebrow: "Personal Portfolio",
  homeTitle: "你好！我是小哈，这里是我的个人小岛。",
  homeIntro: "这里有我的职业介绍，个人喜好，个人技能，还有一些我爱好的展示，欢迎随意浏览。",
  homePrimaryCta: "查看作品",
  homeSecondaryCta: "摄影画廊",
  homeWorksTitle: "作品图鉴",
  homeNoticeTitle: "AI编导成长任务记录",
  contactTicketEyebrow: "DODO AIRLINES",
  contactTicketTitle: "联系登机牌",
  contactMailTitle: "给小哈寄一封信",
  contactMailText: "欢迎联系我聊作品、岗位机会、拍摄合作或游戏同好交流。",
  worksPageTitle: "短视频作品",
  accountsPageTitle: "过往账号",
  skillsPageTitle: "技能矩阵",
  photoPageTitle: "摄影作品",
  gamesPageTitle: "游戏爱好",
};

export const worksMock: Work[] = [
  {
    title: "AI Hermes 产品演示",
    type: "AI产品 / 品牌宣传",
    role: "策划 / 编导 / 剪辑",
    result: "AI产品内容案例",
    description: "AI 产品功能演示与内容表达。",
    video_url: `${SITE_BASE_PATH}/assets/videos/Ai-HERMES.mp4`,
  },
  {
    title: "Nano Banana AI 内容",
    type: "AI产品 / AIGC",
    role: "策划 / 编导 / 剪辑",
    result: "AI工具内容案例",
    description: "Nano Banana AI 工具的内容演示。",
    video_url: `${SITE_BASE_PATH}/assets/videos/Ai-Nanobanana.mp4`,
  },
  {
    title: "服务器产品宣传 · 三角州版 1",
    type: "服务器 / 品牌宣传",
    role: "策划 / 拍摄 / 剪辑",
    result: "服务器宣传案例",
    description: "服务器产品宣传内容之一。",
    video_url: `${SITE_BASE_PATH}/assets/videos/FuWuQi-sanjiaozhou1.mp4`,
  },
  {
    title: "服务器产品宣传 · 三角州版 2",
    type: "服务器 / 品牌宣传",
    role: "策划 / 拍摄 / 剪辑",
    result: "服务器宣传案例",
    description: "服务器产品宣传内容之二。",
    video_url: `${SITE_BASE_PATH}/assets/videos/FuWuQi-sanjiaozhou2.mp4`,
  },
  {
    title: "服务器产品宣传片",
    type: "服务器 / 品牌宣传",
    role: "策划 / 拍摄 / 剪辑",
    result: "服务器宣传案例",
    description: "服务器产品综合宣传片。",
    video_url: `${SITE_BASE_PATH}/assets/videos/FuWuQi-Xuanchuan1.mp4`,
  },
  {
    title: "AI 工作站宣传片",
    type: "AI工作站 / 品牌宣传",
    role: "策划 / 编导 / 剪辑",
    result: "工作站宣传案例",
    description: "AI 工作站产品宣传内容。",
    video_url: `${SITE_BASE_PATH}/assets/videos/GongZuoZhan-AI.mp4`,
  },
  {
    title: "显卡性能测评",
    type: "显卡 / 测评内容",
    role: "策划 / 拍摄 / 剪辑",
    result: "硬件测评案例",
    description: "显卡性能实测与内容包装。",
    video_url: `${SITE_BASE_PATH}/assets/videos/XianKa-ceping.mp4`,
  },
  {
    title: "显卡公版产品展示",
    type: "显卡 / 产品展示",
    role: "拍摄 / 剪辑",
    result: "产品展示案例",
    description: "显卡公版产品外观与细节展示。",
    video_url: `${SITE_BASE_PATH}/assets/videos/Xianka-gongban.mp4`,
  },
  {
    title: "显卡入门科普",
    type: "显卡 / 科普内容",
    role: "脚本 / 剪辑",
    result: "知识科普案例",
    description: "显卡基础知识和选购入门内容。",
    video_url: `${SITE_BASE_PATH}/assets/videos/Xianka-renshi.mp4`,
  },
  {
    title: "显卡游戏性能测试",
    type: "显卡 / 游戏测试",
    role: "测试 / 拍摄 / 剪辑",
    result: "游戏测试案例",
    description: "显卡游戏性能和帧率表现测试。",
    video_url: `${SITE_BASE_PATH}/assets/videos/XianKa-youxiceshi.mp4`,
  },
  {
    title: "英伟达新闻内容",
    type: "科技资讯 / 新闻内容",
    role: "编导 / 剪辑",
    result: "资讯内容案例",
    description: "英伟达相关科技新闻内容制作。",
    video_url: `${SITE_BASE_PATH}/assets/videos/Xinwen-yingweida.mp4`,
  },
  {
    title: "企业宣传片",
    type: "企业 / 品牌宣传",
    role: "策划 / 编导 / 统筹",
    result: "品牌宣传案例",
    description: "企业品牌宣传片样片。",
    video_url: `${SITE_BASE_PATH}/assets/videos/XuanChuanPian1.mp4`,
  },
  {
    title: "渲染测试样片",
    type: "渲染 / 作品样片",
    role: "渲染 / 剪辑",
    result: "渲染样片案例",
    description: "渲染效果与剪辑节奏测试样片。",
    video_url: `${SITE_BASE_PATH}/assets/videos/XuanRan-11.mp4`,
  },
  {
    title: "医疗内容样片",
    type: "医疗 / 短视频",
    role: "策划 / 拍摄 / 剪辑",
    result: "医疗内容案例",
    description: "医疗类内容制作样片。",
    video_url: `${SITE_BASE_PATH}/assets/videos/YiLiao-JieJiu.mp4`,
  },
];

export const accountsMock: Account[] = [
  { platform: "抖音", name: "导演实验室", followers: "18.2w", note: "剧情+知识向" },
  { platform: "小红书", name: "拍摄笔记", followers: "6.4w", note: "摄影与创作幕后" },
  { platform: "B站", name: "短片工坊", followers: "3.1w", note: "案例拆解" },
];

export const skillsMock: Skill[] = [
  {
    name: "短视频脚本",
    description:
      "从选题、钩子到结构收尾，按平台节奏拆解脚本。擅长把产品卖点或人物故事压缩进 30–90 秒，先抓住注意力，再给信息和情绪落点。",
  },
  {
    name: "分镜与节奏",
    description:
      "把脚本拆成可拍摄的镜头清单，控制景别、机位和剪辑点。习惯用节奏表对齐画面与音乐，让成片在前 3 秒立住、后面不塌。",
  },
  {
    name: "AI",
    description:
      "熟悉主流 AI 工具在内容生产中的实际用法：选题发散、脚本辅助、素材生成与效率优化。重点不是工具本身，而是把 AI 接进稳定的工作流。",
  },
  {
    name: "调色",
    description:
      "根据题材和平台风格做基础校正与风格化调色，统一肤色、环境和画面情绪。能做清新日系、胶片感、商业质感等常见方向。",
  },
  {
    name: "剪映",
    description:
      "熟练使用剪映完成短视频剪辑、字幕、音效、转场和导出。适合快速出片和矩阵化内容生产，能在效率和质量之间找平衡。",
  },
  {
    name: "DaVinci",
    description:
      "用 DaVinci Resolve 做精剪、调色和交付，适合对画面质感和色彩一致性要求更高的项目。熟悉节点调色、示波器和多版本输出。",
  },
  {
    name: "AIGC 提效",
    description:
      "把 AIGC 接进选题、脚本、分镜、配音、素材和后期环节，搭可复用的生产流程。目标是在保证风格统一的前提下，把单条内容的生产时间压下来。",
  },
  {
    name: "灯光布置",
    description:
      "根据人物、产品和场景设计基础布光，控制主光、辅光、轮廓光和背景层次。能在有限设备条件下做出干净、有质感的画面。",
  },
];

export const photosMock: Photo[] = [
  { category: "人像", description: "虚拟样片占位，后续替换真实图片与拍摄说明。" },
  { category: "街拍", description: "虚拟样片占位，后续替换真实图片与拍摄说明。" },
  { category: "商业静物", description: "虚拟样片占位，后续替换真实图片与拍摄说明。" },
  { category: "旅拍风光", description: "虚拟样片占位，后续替换真实图片与拍摄说明。" },
  { category: "活动纪实", description: "虚拟样片占位，后续替换真实图片与拍摄说明。" },
  { category: "胶片风实验", description: "虚拟样片占位，后续替换真实图片与拍摄说明。" },
];

export const gamesMock: Game[] = [
  { name: "Valorant", rank: "Ascendant", focus: "战术沟通" },
  { name: "CS2", rank: "Faceit Lv8", focus: "定位与协作" },
  { name: "原神", rank: "深渊通关", focus: "角色养成" },
];

export const experiencesMock: Experience[] = [
  {
    type: "overview",
    time: "4年短视频与新媒体运营经验",
    title: "个人履历概览",
    text: [
      "经历覆盖AI科技产品、医疗新媒体、自媒体账号增长等方向。",
      "擅长从运营结果反推内容创作，能够完成账号定位、选题拆解、脚本策划、拍摄指导、剪辑思路、矩阵发布、直播搭建、数据复盘与转化闭环。",
      "具备较强网感和内容拆解能力，习惯把爆款视频拆解成「选题-脚本-镜头-剪辑-发布-复盘」的可复制模板。",
      "目前重点发展方向为AI编导 / AIGC内容策划，希望将短视频运营经验与AI工具结合，提升内容生产效率与创意表达。",
    ],
  },
  {
    time: "2025.05 - 2026.05",
    title: "AI科技产品经历",
    meta: "某科技产品公司｜编导",
    text: [
      "负责公司新媒体内容从0-1搭建，围绕AI、服务器、IT、电子产品和高客单价产品进行账号定位、内容策划与品牌宣传。",
      "独立完成脚本编写、拍摄指导、剪辑整合，并带领小团队进行线上线下宣传内容创作。",
      "搭建直播间，完成设备调试、灯光场景布置、直播话术设计与主播培训。",
    ],
    result: "1个月涨粉5000+，多条自然流视频获得十万级播放，爆款视频达到百万级播放，创意内容被知名博主借鉴。",
  },
  {
    time: "2024.09 - 2025.02",
    title: "医疗新媒体经历",
    meta: "某医疗机构｜新媒体运营主管 / 经理",
    text: [
      "负责医疗新媒体部门从0-1搭建，完成账号定位、平台选择、内容方向规划、剪辑规范制定和多平台矩阵搭建。",
      "打造医生IP、素人种草矩阵、企业蓝V矩阵，并围绕不同科室制定线上宣传策略。",
      "负责团队分工、绩效考核、新人培训、医生镜头培训、直播话术培训和客服转化流程衔接。",
    ],
    result: "3个月开始稳定产出；新人一周可上手产出；矩阵直播场均约200人，单直播号留资5-10条；搜索优化后相关词条曝光明显提升。",
  },
  {
    time: "2023.04 - 2024.08",
    title: "医疗运营增长经历",
    meta: "某中医医疗机构｜运营经理 / 主管",
    text: [
      "从0开始搭建团队、配置器材、制定绩效考核，并探索医疗行业短视频平台规则与内容边界。",
      "负责白号矩阵、医生IP矩阵、患者案例内容、社群运营、评论私信维护、活动策划与舆情处理。",
      "通过医生培训、患者采访、病例整理和优秀案例包装，完成医疗内容的持续产出与品牌口碑建设。",
    ],
    result: "来诊到诊提升约40%；完成账号从0-1、1-100增长；搭建小红书矩阵、微信社群与口碑管理闭环；部分内容思路被竞品模仿。",
  },
  {
    time: "2022.09 - 2024.06",
    title: "自媒体账号经历",
    meta: "自媒体项目｜视频运营",
    text: [
      "负责母婴儿童赛道短视频账号运营，前期学习剪辑，后期探索自然流增长、账号矩阵和商业变现。",
      "参与5个账号的内容剪辑、选题规划、账号运营和变现探索，沉淀可复制、可量产的内容打法。",
    ],
    result: "1年内全账号全平台粉丝累计300W+，月均变现1W+，并将账号方法整理为知识付费教学内容。",
  },
];

export const abilityTagsMock: AbilityTag[] = [
  { name: "AI编导" },
  { name: "AIGC内容策划" },
  { name: "短视频编导" },
  { name: "爆款拆解" },
  { name: "账号矩阵" },
  { name: "医生IP打造" },
  { name: "直播间搭建" },
  { name: "SEO搜索优化" },
  { name: "团队搭建" },
  { name: "内容SOP" },
  { name: "自然流增长" },
  { name: "品牌宣传" },
];

export const contactsMock: Contact[] = [
  { label: "邮箱", value: "xiaohahere@example.com" },
  { label: "微信", value: "XiaoHa-Island" },
  { label: "GitHub", value: "1014414695" },
];

export const profileItemsMock: ProfileItem[] = [
  { section: "basic", label: "我的名字", value: "小哈", icon: "icon-variant" },
  { section: "interest", label: "我的兴趣", value: "短视频、摄影、游戏、AI工具、数码科技", icon: "icon-critterpedia" },
  { section: "basic", label: "我的性别", value: "男", icon: "icon-miles" },
  { section: "basic", label: "我的年龄", value: "00后", icon: "icon-map" },
  { section: "basic", label: "我的MBTI人格", value: "INFP / 内容探索型", icon: "icon-chat" },
  { section: "basic", label: "我的星座", value: "待补充", icon: "icon-design" },
  { section: "interest", label: "我的特长", value: "选题拆解、脚本策划、拍摄指导、剪辑复盘", icon: "icon-camera" },
  { section: "basic", label: "我的家乡", value: "待补充", icon: "icon-helicopter" },
  { section: "basic", label: "我喜欢的城市", value: "北京 / 成都 / 上海", icon: "icon-map" },
  { section: "basic", label: "我的学校", value: "待补充", icon: "icon-diy" },
  { section: "interest", label: "我的标签", value: "AI编导 / 摄影师 / 游戏玩家 / 科技内容创作者", icon: "icon-shopping" },
  { section: "interest", label: "我的技能", value: "短视频编导、直播搭建、账号矩阵、AIGC内容策划", icon: "icon-diy" },
  { section: "culture", label: "我喜欢的音乐", value: "流行、说唱、Live现场、电影原声", icon: "icon-chat" },
  { section: "culture", label: "我喜欢的歌手", value: "周杰伦 / 林俊杰 / 陈奕迅", icon: "icon-miles" },
  { section: "culture", label: "我喜欢的电影", value: "科幻、悬疑、成长向电影", icon: "icon-design" },
];

export const profileGamesMock: ProfileGame[] = [
  { key: "valorant", label: "Valorant", rank: "Ascendant，偏战术沟通和团队协作" },
  { key: "cs2", label: "CS2", rank: "Faceit Lv8，偏枪法定位和残局处理" },
  { key: "genshin", label: "原神", rank: "深渊通关，偏角色养成和探索收集" },
];

export const profileMediaMock: ProfileMedia[] = [
  {
    slot: "avatar",
    title: "小哈动森形象",
    caption: "小哈的动森风格形象",
    image_url: `${SITE_BASE_PATH}/assets/profile/xiaoha-animal-character.webp`,
  },
  {
    slot: "life",
    title: "生活照片",
    caption: "现实世界采样，可以替换成生活照或摄影作品",
    image_url: `${SITE_BASE_PATH}/assets/profile/xiaoha-reference.webp`,
  },
  {
    slot: "decor",
    title: "小岛装饰",
    caption: "中间可以继续穿插项目截图、摄影作品或游戏战绩图",
    image_url: `${SITE_BASE_PATH}/assets/animal_icon-DLUazIlq.webp`,
  },
];

export const profileTextBlocksMock: ProfileTextBlock[] = [
  {
    key: "intro",
    kicker: "Island Passport",
    title: "你好，我是小哈",
    body: "这里是我的个人小岛，也是一份动态作品集。岛上记录着我的职业介绍、短视频编导和 AI 内容策划经历、摄影与游戏兴趣，以及一路积累下来的选题、脚本、拍摄、剪辑和运营思路。欢迎沿着岛民资料长卷慢慢逛，也欢迎去小岛放映厅和技能区看看我最近在做的事。",
  },
  {
    key: "outro",
    kicker: "Construction",
    title: "小岛告示牌",
    body: "小岛还在持续扩建。下一步会继续补充更多真实作品、摄影样片和项目复盘，欢迎常回来看看。",
  },
];
