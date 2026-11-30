truncate table
  public.site_settings,
  public.works,
  public.accounts,
  public.skills,
  public.photos,
  public.games,
  public.experiences,
  public.ability_tags,
  public.contacts
restart identity;

insert into public.site_settings (key, value) values
('entryTitle', '小哈的个人主页'),
('entrySubtitle', '短视频编导 / 摄影师 / 游戏玩家的个人作品岛'),
('sidebarTitle', '小哈的个人主页'),
('sidebarFooter', '面试展示版'),
('navHome', '我的小岛'),
('navWorks', '小岛放映厅'),
('navAccounts', '岛民账号'),
('navSkills', '岛民技能'),
('navPhoto', '小岛展厅'),
('navGames', '小岛娱乐'),
('homeEyebrow', 'Personal Portfolio'),
('homeTitle', '你好！我是小哈，这里是我的个人小岛。'),
('homeIntro', '这里有我的职业介绍，个人喜好，个人技能，还有一些我爱好的展示，欢迎随意浏览。'),
('homePrimaryCta', '查看作品'),
('homeSecondaryCta', '摄影画廊'),
('homeWorksTitle', '作品图鉴'),
('homeNoticeTitle', 'AI编导成长任务记录'),
('contactTicketEyebrow', 'DODO AIRLINES'),
('contactTicketTitle', '联系登机牌'),
('contactMailTitle', '给小哈寄一封信'),
('contactMailText', '欢迎联系我聊作品、岗位机会、拍摄合作或游戏同好交流。'),
('worksPageTitle', '短视频作品'),
('accountsPageTitle', '过往账号'),
('skillsPageTitle', '技能矩阵'),
('photoPageTitle', '摄影作品'),
('gamesPageTitle', '游戏爱好');

insert into public.works (display_order, title, type, role, result, description, cover_url, video_url) values
(1, '医院新媒体矩阵案例', '医生IP / 短视频', '脚本 / 拍摄 / 剪辑', '单周多号出爆款', '围绕医生IP、科室科普和矩阵账号搭建的短视频案例。', null, null),
(2, 'AI科技产品宣传片', 'AI产品 / 品牌宣传', '策划 / 编导 / 统筹', '自然流十万级播放', '围绕AI、服务器、IT产品卖点进行内容包装和品牌表达。', null, null),
(3, '直播间搭建复盘', '直播 / 转化链路', '场景 / 话术 / 培训', '完成从0-1搭建', '包含设备调试、灯光布置、直播话术和主播培训流程。', null, null),
(4, '自媒体账号增长案例', '母婴儿童 / 自然流', '剪辑 / 选题 / 运营', '全平台粉丝300W+', '从内容量产、账号矩阵到商业变现的方法沉淀。', null, null);

insert into public.accounts (display_order, platform, name, followers, note) values
(1, '抖音', '导演实验室', '18.2w', '剧情+知识向'),
(2, '小红书', '拍摄笔记', '6.4w', '摄影与创作幕后'),
(3, 'B站', '短片工坊', '3.1w', '案例拆解');

insert into public.skills (display_order, name, description) values
(1, '短视频脚本', '从选题、钩子到结构收尾，按平台节奏拆解脚本。擅长把产品卖点或人物故事压缩进 30–90 秒，先抓住注意力，再给信息和情绪落点。'),
(2, '分镜与节奏', '把脚本拆成可拍摄的镜头清单，控制景别、机位和剪辑点。习惯用节奏表对齐画面与音乐，让成片在前 3 秒立住、后面不塌。'),
(3, 'AI', '熟悉主流 AI 工具在内容生产中的实际用法：选题发散、脚本辅助、素材生成与效率优化。重点不是工具本身，而是把 AI 接进稳定的工作流。'),
(4, '调色', '根据题材和平台风格做基础校正与风格化调色，统一肤色、环境和画面情绪。能做清新日系、胶片感、商业质感等常见方向。'),
(5, '剪映', '熟练使用剪映完成短视频剪辑、字幕、音效、转场和导出。适合快速出片和矩阵化内容生产，能在效率和质量之间找平衡。'),
(6, 'DaVinci', '用 DaVinci Resolve 做精剪、调色和交付，适合对画面质感和色彩一致性要求更高的项目。熟悉节点调色、示波器和多版本输出。'),
(7, 'AIGC 提效', '把 AIGC 接进选题、脚本、分镜、配音、素材和后期环节，搭可复用的生产流程。目标是在保证风格统一的前提下，把单条内容的生产时间压下来。'),
(8, '灯光布置', '根据人物、产品和场景设计基础布光，控制主光、辅光、轮廓光和背景层次。能在有限设备条件下做出干净、有质感的画面。');

insert into public.photos (display_order, category, description) values
(1, '人像', '虚拟样片占位，后续替换真实图片与拍摄说明。'),
(2, '街拍', '虚拟样片占位，后续替换真实图片与拍摄说明。'),
(3, '商业静物', '虚拟样片占位，后续替换真实图片与拍摄说明。'),
(4, '旅拍风光', '虚拟样片占位，后续替换真实图片与拍摄说明。'),
(5, '活动纪实', '虚拟样片占位，后续替换真实图片与拍摄说明。'),
(6, '胶片风实验', '虚拟样片占位，后续替换真实图片与拍摄说明。');

insert into public.games (display_order, name, rank, focus) values
(1, 'Valorant', 'Ascendant', '战术沟通'),
(2, 'CS2', 'Faceit Lv8', '定位与协作'),
(3, '原神', '深渊通关', '角色养成');

insert into public.experiences (display_order, type, time, title, meta, "text", result) values
(1, 'overview', '4年短视频与新媒体运营经验', '个人履历概览', null, array[
  '经历覆盖AI科技产品、医疗新媒体、自媒体账号增长等方向。',
  '擅长从运营结果反推内容创作，能够完成账号定位、选题拆解、脚本策划、拍摄指导、剪辑思路、矩阵发布、直播搭建、数据复盘与转化闭环。',
  '具备较强网感和内容拆解能力，习惯把爆款视频拆解成「选题-脚本-镜头-剪辑-发布-复盘」的可复制模板。',
  '目前重点发展方向为AI编导 / AIGC内容策划，希望将短视频运营经验与AI工具结合，提升内容生产效率与创意表达。'
], null),
(2, 'normal', '2025.05 - 2026.05', 'AI科技产品经历', '某科技产品公司｜编导', array[
  '负责公司新媒体内容从0-1搭建，围绕AI、服务器、IT、电子产品和高客单价产品进行账号定位、内容策划与品牌宣传。',
  '独立完成脚本编写、拍摄指导、剪辑整合，并带领小团队进行线上线下宣传内容创作。',
  '搭建直播间，完成设备调试、灯光场景布置、直播话术设计与主播培训。'
], '1个月涨粉5000+，多条自然流视频获得十万级播放，爆款视频达到百万级播放，创意内容被知名博主借鉴。'),
(3, 'normal', '2024.09 - 2025.02', '医疗新媒体经历', '某医疗机构｜新媒体运营主管 / 经理', array[
  '负责医疗新媒体部门从0-1搭建，完成账号定位、平台选择、内容方向规划、剪辑规范制定和多平台矩阵搭建。',
  '打造医生IP、素人种草矩阵、企业蓝V矩阵，并围绕不同科室制定线上宣传策略。',
  '负责团队分工、绩效考核、新人培训、医生镜头培训、直播话术培训和客服转化流程衔接。'
], '3个月开始稳定产出；新人一周可上手产出；矩阵直播场均约200人，单直播号留资5-10条；搜索优化后相关词条曝光明显提升。'),
(4, 'normal', '2023.04 - 2024.08', '医疗运营增长经历', '某中医医疗机构｜运营经理 / 主管', array[
  '从0开始搭建团队、配置器材、制定绩效考核，并探索医疗行业短视频平台规则与内容边界。',
  '负责白号矩阵、医生IP矩阵、患者案例内容、社群运营、评论私信维护、活动策划与舆情处理。',
  '通过医生培训、患者采访、病例整理和优秀案例包装，完成医疗内容的持续产出与品牌口碑建设。'
], '来诊到诊提升约40%；完成账号从0-1、1-100增长；搭建小红书矩阵、微信社群与口碑管理闭环；部分内容思路被竞品模仿。'),
(5, 'normal', '2022.09 - 2024.06', '自媒体账号经历', '自媒体项目｜视频运营', array[
  '负责母婴儿童赛道短视频账号运营，前期学习剪辑，后期探索自然流增长、账号矩阵和商业变现。',
  '参与5个账号的内容剪辑、选题规划、账号运营和变现探索，沉淀可复制、可量产的内容打法。'
], '1年内全账号全平台粉丝累计300W+，月均变现1W+，并将账号方法整理为知识付费教学内容。');

insert into public.ability_tags (display_order, name) values
(1, 'AI编导'),
(2, 'AIGC内容策划'),
(3, '短视频编导'),
(4, '爆款拆解'),
(5, '账号矩阵'),
(6, '医生IP打造'),
(7, '直播间搭建'),
(8, 'SEO搜索优化'),
(9, '团队搭建'),
(10, '内容SOP'),
(11, '自然流增长'),
(12, '品牌宣传');

insert into public.contacts (display_order, label, value) values
(1, '邮箱', 'xiaohahere@example.com'),
(2, '微信', 'XiaoHa-Island'),
(3, 'GitHub', '1014414695');

insert into public.profile_items (display_order, section, label, value, icon) values
(1, 'basic', '我的名字', '小哈', 'icon-variant'),
(2, 'interest', '我的兴趣', '短视频、摄影、游戏、AI工具、数码科技', 'icon-critterpedia'),
(3, 'basic', '我的性别', '男', 'icon-miles'),
(4, 'basic', '我的年龄', '00后', 'icon-map'),
(5, 'basic', '我的MBTI人格', 'INFP / 内容探索型', 'icon-chat'),
(6, 'basic', '我的星座', '待补充', 'icon-design'),
(7, 'interest', '我的特长', '选题拆解、脚本策划、拍摄指导、剪辑复盘', 'icon-camera'),
(8, 'basic', '我的家乡', '待补充', 'icon-helicopter'),
(9, 'basic', '我喜欢的城市', '北京 / 成都 / 上海', 'icon-map'),
(10, 'basic', '我的学校', '待补充', 'icon-diy'),
(11, 'interest', '我的标签', 'AI编导 / 摄影师 / 游戏玩家 / 科技内容创作者', 'icon-shopping'),
(12, 'interest', '我的技能', '短视频编导、直播搭建、账号矩阵、AIGC内容策划', 'icon-diy'),
(13, 'culture', '我喜欢的音乐', '流行、说唱、Live现场、电影原声', 'icon-chat'),
(14, 'culture', '我喜欢的歌手', '周杰伦 / 林俊杰 / 陈奕迅', 'icon-miles'),
(15, 'culture', '我喜欢的电影', '科幻、悬疑、成长向电影', 'icon-design');

insert into public.profile_games (display_order, key, label, rank) values
(1, 'valorant', 'Valorant', 'Ascendant，偏战术沟通和团队协作'),
(2, 'cs2', 'CS2', 'Faceit Lv8，偏枪法定位和残局处理'),
(3, 'genshin', '原神', '深渊通关，偏角色养成和探索收集');

insert into public.profile_media (display_order, slot, title, caption, image_url) values
(1, 'avatar', '小哈动森形象', '小哈的动森风格形象', '/assets/profile/xiaoha-animal-character.png'),
(2, 'life', '生活照片', '现实世界采样，可以替换成生活照或摄影作品', '/assets/profile/xiaoha-reference.jpg'),
(3, 'decor', '小岛装饰', '中间可以继续穿插项目截图、摄影作品或游戏战绩图', '/assets/animal_icon-DLUazIlq.png');

insert into public.profile_text_blocks (display_order, key, kicker, title, body) values
(1, 'intro', 'Island Passport', '你好，我是小哈', '这里是一张竖向浏览的岛民资料卡。它会把我的基本信息、兴趣、技能和作品气质穿插在一条小岛路线里，后续可以继续替换成真实照片、摄影图或游戏截图。'),
(2, 'outro', 'Construction', '小岛告示牌', '正在施工扩建中。。。');
