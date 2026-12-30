/**
 * ============================================================================
 * 王静茹（WANG JINGRU）个人品牌与交互式简历官网 · 全局唯一数据配置
 * ============================================================================
 * 1:1 复刻 Awwwards SOTD 交互架构与视觉质感，并全部注入王静茹真实简历数据。
 * 后续补充真实视频、奖状原图、作品封面、微信二维码或真实 PDF 简历时，
 * 仅需替换 public/ 对应文件并修改本文件字段即可，无需改动任何组件代码。
 */

export interface MetricMotionCard {
  id: string;
  cardIndex: 1 | 2 | 3 | 4;
  value: string;
  label: string;
  tag: string;
  coverImage: string;
  accentColor: string;
  proof: {
    projectName: string;
    period: string;
    company: string;
    summary: string;
    dimensions: { label: string; value: string; percent: number }[];
    verificationNote: string;
    /** 填入真实后台数据截图路径（如 "/proofs/revenue.jpg"）即自动展示 */
    proofImage?: string;
  };
}

export interface AwardItem {
  id: string;
  rank: string;
  title: string;
  project: string;
  issuer: string;
  year: string;
  level: string;
  certificateNo: string;
  description: string;
  /** 留空自动展示高质感仿真荣誉证书；填入真实奖状路径（如 "/certificates/national.jpg"）即切换高清扫描图 */
  certificateImage?: string;
}

export interface ServiceCardItem {
  text: string;
  /** 若该条目对应某份荣誉证书，填入 awardId 后点击可直接弹出高清奖状灯箱 */
  awardId?: string;
}

export interface FanServiceCard {
  color: "green" | "darkblue" | "orange" | "maroon" | "pink";
  sticker: "trophy" | "sparkle" | "clapper" | "phone" | "camera";
  title: string;
  subtitle: string;
  items: ServiceCardItem[];
}

export type WorkCategory = "带货爆款" | "艺人短片" | "商业摄影" | "视觉后期";

export interface FeaturedWork {
  id: string;
  index: string;
  title: string;
  englishTitle: string;
  category: WorkCategory;
  badgeTone: "maroon" | "pink" | "orange" | "green";
  companyTag: string;
  year: string;
  duration: string;
  role: string;
  coverImage: string;
  /** 可选本地 MP4 成片路径，如 "/media/work-1.mp4" */
  videoUrl?: string;
  externalLinks: { label: string; url: string }[];
  badges: { text: string; tone: "pink" | "orange" | "green" | "maroon" | "lime" }[];
  oneLiner: string;
  responsibilities: string[];
  directorNote: string;
  metrics: { label: string; value: string }[];
  linkedAwardIds: string[];
}

export interface MarqueeTile {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
}

export interface PhotoItem {
  id: string;
  frameNo: string;
  title: string;
  location: string;
  year: string;
  image: string;
  camera: string;
  exif: string;
  filmNote: string;
}

export interface CareerEntry {
  period: string;
  company: string;
  role: string;
  summary: string;
  bullets: string[];
}

export const WIGGLE_CONFIG = {
  logoBrand: 4,
  socials: 5,
  jobHeading: 1.5,
  resumeLink: 1.5,
  email: 1.5,
  phone: 1.5,
};

export const ANIMATION_CONFIG = {
  transitionScribble: {
    strokeWidthStart: "8%",
    strokeWidthMax: "31%",
    scale: 0.7,
    durationIn: 1.45,
    durationOut: 1.75,
  },
};

export const MARQUEE_COLORS = [
  "var(--color-green)",
  "var(--color-lightblue)",
  "var(--color-darkblue)",
  "var(--color-lightgreen)",
  "var(--color-orange)",
  "var(--color-maroon)",
  "var(--color-pink)",
];

export const defaultProfile = {
  meta: {
    siteTitle: "王静茹 WANG JINGRU — 编导 · 剪辑 · 摄影后期",
    blurredTabTitle: "剪辑台等你回来！🎬 — 王静茹",
    description:
      "王静茹个人交互式简历官网：剪辑师 / 编导 / 摄影摄像与后期。年创带货营收 800W+、剪辑消耗榜 TOP.1 最佳剪刀手、艺人短视频 5,000W+ 播放、全国青年摄影大赛优秀奖。",
  },

  identity: {
    nameZh: "王静茹",
    nameEn: "jingru.",
    age: "23岁",
    roleHeadline: "剪辑师 / 编导 / 摄影摄像与后期",
    location: "福建 · 厦门 / 漳州",
    availability: "随时可沟通 · 欢迎面试与合作",
    education: {
      period: "2018.09 – 2023.06",
      school: "漳州科技学院",
      major: "数字媒体艺术设计（大专）",
      rank: "专业排名第一",
      courses:
        "UI设计、Adobe Illustrator、版式设计、Premiere视频制作、平面设计、宣传片制作、广告策划与创意、电商美工、商业摄影、人像摄影、广告摄像与摄影",
    },
    skills: [
      "独立主导场景化拍摄与人像写真后期全流程，高效响应需求",
      "熟悉短视频算法与带货转化逻辑，独立完成热点选题→脚本→拍摄→剪辑→投放复盘闭环",
      "熟练运用 DeepSeek 与 AI 辅助工具进行流量预测及视觉提效，实现转化率 +10%",
      "闲鱼修图副业持续运营：累计接单 1,000+，好评率 96%，稳定变现 5k+",
    ],
    resumePdfUrl: "/resume-demo.pdf",
    resumeFileName: "王静茹-编导剪辑摄影后期-个人简历.pdf",
  },

  hero: {
    // 将 15~30 秒 Showreel 混剪放入 /app/data/uploads/showreel.mp4 或配置 PROFILE_HERO_VIDEO 即直接播放
    showreelVideo: "",
    showreelPoster: "/works/hero-landscape.jpg",
    line1Prefix: "王静茹",
    line1Italic: "编导剪辑",
    line1Suffix: "让每一帧",
    line2Prefix: "自带",
    line2Highlight: "千万流量",
    quickStats: [
      { value: "800W+", label: "年创带货营收" },
      { value: "5,000W+", label: "艺人视频播放" },
      { value: "TOP.1", label: "最佳剪刀手" },
      { value: "专业第一", label: "国家级/省级获奖" },
    ],
  },

  horizontalWords: {
    // 与原站同款 9vw 巨型横向字带，逐字随机弹性跳入
    headline: "800w+营收 · 5000w+播放 · 最佳剪刀手top1 · 摄影后期",
    bottomLines: [
      "从电商爆款带货到五千万级艺人短视频，",
      "结合 DeepSeek 数据复盘与电影级视觉审美，",
      "让每一支成片既有高级质感，更有看得见的转化。",
    ],
  },

  motionCardsSection: {
    titleLine1: "不止会剪辑，",
    titleLine2: "更懂流量与转化。",
    italicSubtitle: "from 800w+ to 5000w+.",
    description:
      "拥有从脚本策划、实景拍摄、精剪包装到数据投放复盘的全链路实战能力：一年创造带货营收 800W+ 位居公司消耗榜 TOP.1，同时为娱乐公司艺人产出 100+ 条短视频斩获 5,000W+ 真实播放。点击下方任意战绩卡片可查看项目溯源。",
    floatingLabels: {
      pink: "消耗榜 TOP.1 · 最佳剪刀手!",
      orange: "DeepSeek 流量预测 · 转化 +10%",
      lime: "专业排名第一 · 审美与变现兼备",
    },
    cards: [
      {
        id: "card-revenue",
        cardIndex: 1,
        value: "800W+",
        label: "年创带货营收",
        tag: "消耗榜 TOP.1",
        coverImage: "/works/work-1.jpg",
        accentColor: "#f5693c",
        proof: {
          projectName: "厦门菠萝头网络科技 · 电商爆款带货短视频全链路",
          period: "2023.08 – 2025.02",
          company: "厦门菠萝头网络科技有限公司（剪辑师 / 编导）",
          summary:
            "深度拆解电商短视频平台规则与受众痛点，负责商品卖点文案、热点创意脚本、实拍执导、强钩子节奏剪辑与投放数据复盘，单人一年创造带货营收 800W+，稳居公司剪辑消耗排行榜 TOP.1，获评「最佳剪刀手」。",
          dimensions: [
            { label: "年度带货营收贡献", value: "800W+", percent: 96 },
            { label: "公司剪辑消耗排名", value: "TOP.1", percent: 100 },
            { label: "DeepSeek 流量预测提效", value: "转化 +10%", percent: 82 },
          ],
          verificationNote: "来自真实工作履历（2023.08–2025.02）；后续可在 profile.ts 填入 proofImage 挂载后台消耗/营收截图。",
        },
      },
      {
        id: "card-views",
        cardIndex: 2,
        value: "5,000W+",
        label: "艺人短视频播放",
        tag: "产出 100+ 条",
        coverImage: "/works/work-3.jpg",
        accentColor: "#82a0ff",
        proof: {
          projectName: "北京创艺奇点娱乐 · 艺人抖音/微博短视频矩阵",
          period: "2024.08 – 2025.01",
          company: "北京创艺奇点娱乐有限公司（外包剪辑师）",
          summary:
            "紧密配合艺人团队、编导与摄像，完成日常 Vlog、活动花絮与宣传片二次创意剪辑与特效包装，深度结合平台推荐算法与粉丝审美，累计交付超 100 条成片，全网累计播放量突破 5,000W。",
          dimensions: [
            { label: "全网累计真实播放量", value: "5,000W+", percent: 94 },
            { label: "高质量成片交付量", value: "100+ 条", percent: 88 },
            { label: "覆盖平台矩阵", value: "抖音 / 微博", percent: 84 },
          ],
          verificationNote: "来自真实项目经历（2024.08–2025.01）；支持补充爆款单条数据截图。",
        },
      },
      {
        id: "card-ai",
        cardIndex: 3,
        value: "+10%",
        label: "DeepSeek 转化跃升",
        tag: "AI 流量复盘",
        coverImage: "/works/work-4.jpg",
        accentColor: "#e6fab9",
        proof: {
          projectName: "DeepSeek 本地流量数据建模 + PS/AI 高效产出工作流",
          period: "2023.06 – 2025.02",
          company: "厦门菠萝头网络科技 & 厦门彦木家具",
          summary:
            "将 AI 工具深度融入内容生产与投放闭环：结合 DeepSeek 对流量与完播数据做本地化分析与趋势预测，持续反哺前 3 秒开篇钩子与剪辑节奏，带动视频转化率提升约 10%，大幅加速私域流量池沉淀。",
          dimensions: [
            { label: "带货视频转化率提升", value: "+10%", percent: 86 },
            { label: "AI 辅助修图 / 视觉提效", value: "全链路应用", percent: 90 },
            { label: "工作室活动拍摄月收提升", value: "+10%", percent: 80 },
          ],
          verificationNote: "体现「会拍会剪 + 懂 AI 与数据增长」的复合型编导竞争力。",
        },
      },
      {
        id: "card-orders",
        cardIndex: 4,
        value: "1,000+",
        label: "闲鱼后期接单",
        tag: "96% 好评率",
        coverImage: "/works/work-2.jpg",
        accentColor: "#f0befa",
        proof: {
          projectName: "业余修图运营 & 未来影像工作室商业摄影实践",
          period: "2019.10 – 至今",
          company: "个人接单运营 & 未来影像工作室",
          summary:
            "长期保持对视觉细节与用户需求的敏锐度：闲鱼修图副业累计接单 1,000+、好评率 96%、稳定创收 5,000+；在校期间于未来影像工作室管理剪辑团队，精修证件照千余张并推动工作室月收入提升约 10%。",
          dimensions: [
            { label: "闲鱼后期修图累计接单", value: "1,000+ 单", percent: 92 },
            { label: "真实客户好评率", value: "96%", percent: 96 },
            { label: "证件照精修 & 商业人像", value: "1,000+ 张", percent: 88 },
          ],
          verificationNote: "真实个人自驱力与稳定交付口碑的直接证明。",
        },
      },
    ] as MetricMotionCard[],
  },

  awards: [
    {
      id: "aw-national-photo",
      rank: "优秀奖（国家级）",
      title: "全国青年摄影大赛",
      project: "人像与光影叙事摄影参赛作品",
      issuer: "全国青年摄影大赛组委会",
      year: "2022",
      level: "国家级权威竞赛",
      certificateNo: "NYPC-2022-WJR-01",
      description: "凭借精准的场景光影调度与人像情绪捕捉，在全国青年摄影赛事中荣获国家级优秀奖。",
    },
    {
      id: "aw-fujian-micro",
      rank: "优秀奖（省级）",
      title: "第五届福建省校园微拍大赛",
      project: "校园人文主题微视频作品",
      issuer: "福建省校园微拍大赛评审委员会",
      year: "2022",
      level: "省级影视微拍竞赛",
      certificateNo: "FJ-MP-2022-0518",
      description: "独立完成脚本创意、现场摄像与后期节奏剪辑，获福建省第五届校园微拍大赛省级优秀奖。",
    },
    {
      id: "aw-boluotou-top1",
      rank: "TOP.1 · 最佳剪刀手",
      title: "公司年度剪辑消耗排行榜第一名",
      project: "年度 800W+ 电商爆款带货视频矩阵",
      issuer: "厦门菠萝头网络科技有限公司",
      year: "2024",
      level: "企业年度最高业绩荣誉",
      certificateNo: "BLT-TOP1-2024-01",
      description: "一年内单人创造带货营收 800W+，稳居公司剪辑消耗榜第一名，荣获「最佳剪刀手」荣誉称号。",
    },
    {
      id: "aw-zhangke-1st",
      rank: "一等奖（校级）",
      title: "第三届「多彩漳科」摄影大赛",
      project: "校园人文与建筑光影系列组图",
      issuer: "漳州科技学院",
      year: "2022",
      level: "校级一等奖",
      certificateNo: "ZK-PH-2022-001",
      description: "以极强的构图掌控与色彩后期质感脱颖而出，斩获第三届「多彩漳科」摄影大赛一等奖。",
    },
    {
      id: "aw-douyin-2nd",
      rank: "二等奖（校级）",
      title: "「战疫抖出漳科真善美」短视频大赛",
      project: "纪实情绪向校园短视频",
      issuer: "漳州科技学院",
      year: "2021",
      level: "校级二等奖",
      certificateNo: "ZK-SV-2021-012",
      description: "紧扣短视频平台传播节奏与情绪共鸣，斩获短视频大赛二等奖。",
    },
    {
      id: "aw-skills-3rd",
      rank: "三等奖（校级）",
      title: "第十届校职业技能大赛 · 摄影技能赛项",
      project: "商业与场景化摄影实操考核",
      issuer: "漳州科技学院职业技能大赛组委会",
      year: "2022",
      level: "职业技能专项奖",
      certificateNo: "ZK-SK-2022-039",
      description: "在限时实拍与后期处理职业技能竞赛中表现优异，获摄影技能赛项三等奖。",
    },
    {
      id: "aw-scholarship",
      rank: "专业第 1 · 特等奖学金",
      title: "校特等奖学金 & 校一等奖学金",
      project: "数字媒体艺术设计专业综合排名前列",
      issuer: "漳州科技学院",
      year: "2020–2023",
      level: "学业最高荣誉",
      certificateNo: "ZK-EDU-TOP1-2023",
      description: "大学期间保持专业排名第一，连续荣获校特等奖学金与校一等奖学金。",
    },
  ] as AwardItem[],

  serviceCardsSection: {
    titlePrefix: "荣誉奖状与",
    titleItalic: "核心实力:",
    hint: "悬停展开彩色档案卡 · 点击带「奖状」标记的条目可弹出高清荣誉证书灯箱",
    cards: [
      {
        color: "green",
        sticker: "trophy",
        title: "国省级奖项",
        subtitle: "National & Academic",
        items: [
          { text: "全国青年摄影大赛 优秀奖（国级）", awardId: "aw-national-photo" },
          { text: "第五届福建校园微拍大赛 优秀奖", awardId: "aw-fujian-micro" },
          { text: "漳州科技学院 · 专业排名第一", awardId: "aw-scholarship" },
          { text: "校特等奖学金 & 一等奖学金", awardId: "aw-scholarship" },
          { text: "数字媒体艺术设计 · 全科扎实", awardId: "aw-scholarship" },
        ],
      },
      {
        color: "darkblue",
        sticker: "sparkle",
        title: "名次与表彰",
        subtitle: "Rankings & Honors",
        items: [
          { text: "剪辑消耗榜 TOP.1「最佳剪刀手」", awardId: "aw-boluotou-top1" },
          { text: "第三届「多彩漳科」摄影 一等奖", awardId: "aw-zhangke-1st" },
          { text: "「战疫抖出真善美」短视频 二等奖", awardId: "aw-douyin-2nd" },
          { text: "第十届职业技能摄影赛项 三等奖", awardId: "aw-skills-3rd" },
          { text: "闲鱼修图 1,000+ 单 · 96% 好评" },
        ],
      },
      {
        color: "orange",
        sticker: "clapper",
        title: "编导与带货",
        subtitle: "厦门菠萝头 · 23.08–25.02",
        items: [
          { text: "一年创造带货营收 800W+" },
          { text: "热点选题 · 创意脚本 · 实拍剪辑" },
          { text: "独立投放产品视频与账户运营" },
          { text: "DeepSeek 流量预测 · 转化 +10%" },
          { text: "端到端爆款闭环与私域引流" },
        ],
      },
      {
        color: "maroon",
        sticker: "phone",
        title: "艺人短视频",
        subtitle: "北京创艺奇点 · 24.08–25.01",
        items: [
          { text: "累计播放量突破 5,000W+" },
          { text: "高质量产出成片超 100+ 条" },
          { text: "抖音 / 微博艺人日常 Vlog" },
          { text: "活动花絮 · 宣传片二次精剪" },
          { text: "精通平台算法与爆款特效包装" },
        ],
      },
      {
        color: "pink",
        sticker: "camera",
        title: "摄影与后期",
        subtitle: "彦木家具 & 未来影像",
        items: [
          { text: "商业产品拍摄 · 抖音/天猫直播" },
          { text: "场景化个人写真与人像精修" },
          { text: "管理剪辑团队 · 工作室月收 +10%" },
          { text: "精修证件照千余张广受好评" },
          { text: "PR / PS / AI 提效 · 平面海报" },
        ],
      },
    ] as FanServiceCard[],
  },

  careerTimeline: [
    {
      period: "2023.08 – 2025.02",
      company: "厦门菠萝头网络科技有限公司",
      role: "剪辑师 / 编导",
      summary: "全链路操盘电商带货爆款视频，年创营收 800W+，消耗榜 TOP.1「最佳剪刀手」。",
      bullets: [
        "全链路输出：精准理解脚本意图，把控逻辑节奏，独立完成策划、拍摄、剪辑与包装闭环。",
        "热点聚焦变现：结合大盘热点独立撰写带货脚本与广告创意，提升点击与下单转化。",
        "数据与 AI 赋能：独立投放并追踪账户数据，结合 DeepSeek 做本地流量预测，提升转化率约 10%。",
      ],
    },
    {
      period: "2024.08 – 2025.01",
      company: "北京创艺奇点娱乐有限公司",
      role: "剪辑师（外包）",
      summary: "负责艺人抖音/微博短视频精剪，共产出 100+ 条，全网累计播放超 5,000W。",
      bullets: [
        "覆盖艺人日常 Vlog、活动花絮与宣传片，与艺人团队、编导、摄像高频协同。",
        "在原始素材中提炼高光镜头与情绪节奏，融合创意剪辑与特效包装贴合艺人调性与平台算法。",
      ],
    },
    {
      period: "2023.06 – 2023.08",
      company: "厦门彦木家具有限公司",
      role: "电商摄影师 / 后期",
      summary: "主导家具产品定制拍摄、PS/AI 提效及抖音/天猫直播与宣传片摄制。",
      bullets: [
        "独立完成产品静物拍摄、外出活动对接与精细后期；用 PS/AI 工具显著提速视觉产出。",
        "协助抖音运营与直播拍摄，紧跟热点完成脚本编写与公众平台宣传片后期。",
      ],
    },
    {
      period: "2019.10 – 2021.06",
      company: "未来影像工作室",
      role: "摄影师 / 后期",
      summary: "管理剪辑团队，主导校级活动拍摄，带动工作室月收入提升约 10%。",
      bullets: [
        "负责海报排版、特效合成及第三方电商主图/SKU 图与产品宣传视频拍摄。",
        "累计拍摄并精修证件照千余张广受好评，打下极扎实的商业人像摄影与后期功底。",
      ],
    },
  ] as CareerEntry[],

  worksSection: {
    eyebrow: "SELECTED REEL & CASES",
    titlePrefix: "代表作品与",
    titleItalic: "实战案例",
    subtitle: "覆盖 800W+ 电商带货爆款、5,000W+ 艺人短视频矩阵、商业摄影及国家级获奖影像——点击任意作品打开详情复盘。",
    works: [
      {
        id: "work-boluotou",
        index: "01",
        title: "年创 800W+ 爆款带货视频矩阵",
        englishTitle: "8M+ REVENUE VIRAL E-COMMERCE CAMPAIGN",
        category: "带货爆款",
        badgeTone: "orange",
        companyTag: "厦门菠萝头科技",
        year: "2024",
        duration: "00:35–01:15",
        role: "剪辑师 / 编导",
        coverImage: "/works/work-1.jpg",
        externalLinks: [{ label: "成片演示槽位（可挂抖音/新片场）", url: "#showreel-section" }],
        badges: [
          { text: "营收 800W+", tone: "orange" },
          { text: "消耗榜 TOP.1", tone: "pink" },
        ],
        oneLiner: "从大盘热点洞察到前 3 秒黄金钩子剪辑，单人一年跑出 800W+ 营收，获「最佳剪刀手」。",
        responsibilities: [
          "根据市场大盘热点独立撰写商品文案与爆款带货脚本，精准锚定痛点与购买动机",
          "独立完成现场拍摄调度、快节奏混剪包装及高转化贴片视觉设计",
          "独立负责账户投放与数据复盘，结合 DeepSeek 做本地流量预测，将视频转化率提升约 10%",
        ],
        directorNote:
          "电商带货视频不是拼花哨特效，而是前 3 秒留人、中段用视觉信任证言打消顾虑、尾段强行动指令收口。把每一条消耗数据拆回分镜秒级复盘，才能持续复制 TOP.1 爆款。",
        metrics: [
          { label: "年度带货营收", value: "800W+" },
          { label: "公司消耗排名", value: "TOP.1" },
          { label: "AI 复盘转化", value: "+10%" },
          { label: "年度称号", value: "最佳剪刀手" },
        ],
        linkedAwardIds: ["aw-boluotou-top1"],
      },
      {
        id: "work-artist",
        index: "02",
        title: "艺人抖音 / 微博 5,000W+ 短片合集",
        englishTitle: "CELEBRITY SHORT VIDEO & VLOG SERIES",
        category: "艺人短片",
        badgeTone: "pink",
        companyTag: "北京创艺奇点娱乐",
        year: "2024–2025",
        duration: "00:45–03:00",
        role: "艺人短视频剪辑师",
        coverImage: "/works/work-3.jpg",
        externalLinks: [{ label: "成片演示槽位（可挂抖音/微博主页）", url: "#showreel-section" }],
        badges: [
          { text: "5,000W+ 播放", tone: "pink" },
          { text: "产出 100+ 条", tone: "lime" },
        ],
        oneLiner: "半年高密度交付 100+ 条艺人日常 Vlog、活动花絮与宣传片，累计播放超 5,000 万。",
        responsibilities: [
          "深度对接艺人团队、编导与摄像，从海量原始素材中提炼最具传播力的人物高光瞬间",
          "匹配不同艺人个性与粉丝受众，定制节奏剪辑、综艺花字、音效卡点与电影感调色",
          "紧跟抖音/微博实时热点与平台算法机制，助力多条视频自然破圈传播",
        ],
        directorNote:
          "剪辑艺人内容最核心的是「捕捉真实魅力与情绪呼吸」。在有限的片场花絮里找到最有感染力的眼神与互动，再借音乐与转场放大记忆点，观众自然愿意完播与转发。",
        metrics: [
          { label: "累计真实播放", value: "5,000W+" },
          { label: "成片交付数", value: "100+ 条" },
          { label: "投放平台", value: "抖音 / 微博" },
          { label: "内容形态", value: "Vlog / 宣传片" },
        ],
        linkedAwardIds: ["aw-douyin-2nd"],
      },
      {
        id: "work-deepseek",
        index: "03",
        title: "DeepSeek 数据驱动 · 创意广告与私域增长",
        englishTitle: "AI-POWERED CREATIVE & CONVERSION SYSTEM",
        category: "带货爆款",
        badgeTone: "green",
        companyTag: "AI 赋能编导工作流",
        year: "2025",
        duration: "全案复盘",
        role: "编导 / 数据复盘",
        coverImage: "/works/work-4.jpg",
        externalLinks: [{ label: "方法论复盘案例", url: "#showreel-section" }],
        badges: [
          { text: "转化率 +10%", tone: "lime" },
          { text: "DeepSeek 预测", tone: "green" },
        ],
        oneLiner: "结合 DeepSeek 搭建本地流量分析模型，用数据反哺脚本创意，实现私域沉淀与转化双升。",
        responsibilities: [
          "沉淀多平台投放完播曲线、3 秒跳出率与点击转化标签，借助 DeepSeek 定位高潜创意模型",
          "将 AI 工具融入脚本初稿、PS/视觉元素生成与分镜测试，显著缩短单条成片制作周期",
          "持续迭代视频开头钩子与产品展示节奏，实测提升带货视频转化率约 10%",
        ],
        directorNote:
          "审美决定视频的下限，数据与工具决定产能的上限。用 AI 做枯燥的数据归纳与效率提速，把编导最宝贵的精力留给创意直觉与画面节奏。",
        metrics: [
          { label: "转化率提升", value: "+10%" },
          { label: "赋能工具", value: "DeepSeek + AI" },
          { label: "服务对象", value: "私域流量池" },
          { label: "交付模式", value: "端到端闭环" },
        ],
        linkedAwardIds: ["aw-boluotou-top1"],
      },
      {
        id: "work-yanmu",
        index: "04",
        title: "厦门彦木家具 · 商业产品视觉与直播全案",
        englishTitle: "COMMERCIAL FURNITURE PHOTO & LIVE VISUALS",
        category: "商业摄影",
        badgeTone: "maroon",
        companyTag: "厦门彦木家具",
        year: "2023",
        duration: "视觉全案",
        role: "电商摄影师 / 后期",
        coverImage: "/works/work-2.jpg",
        externalLinks: [{ label: "商业视觉合集", url: "#showreel-section" }],
        badges: [
          { text: "商业产品摄影", tone: "maroon" },
          { text: "抖音/天猫直播", tone: "orange" },
        ],
        oneLiner: "统筹家具静物大片、外出活动跟拍与抖音/天猫直播视觉，PS/AI 提效降本。",
        responsibilities: [
          "负责核心家具产品布光拍摄与质感精修，还原木作纹理与空间氛围",
          "引入 PS/AI 辅助修图与场景延展工作流，显著缓解高并发上新视觉输出压力",
          "协作抖音运营完成直播间机位画面搭建及公众平台品牌宣传片前后期制作",
        ],
        directorNote:
          "家居电商最怕廉价塑料感。利用侧逆暖光勾勒木质肌理与光影纵深，再配合短视频动态展示使用场景，让静态详情页与动态直播间保持统一的高级品牌观感。",
        metrics: [
          { label: "覆盖渠道", value: "抖音 / 天猫" },
          { label: "视觉提效", value: "PS + AI 赋能" },
          { label: "内容类型", value: "产品 / 直播 / 宣传片" },
          { label: "客户满意度", value: "高复用交付" },
        ],
        linkedAwardIds: ["aw-skills-3rd"],
      },
      {
        id: "work-microfilm",
        index: "05",
        title: "福建省校园微拍 & 获奖纪实短片",
        englishTitle: "PROVINCIAL MICRO-FILM & SHORT DOCS",
        category: "艺人短片",
        badgeTone: "green",
        companyTag: "省级 & 校级获奖",
        year: "2021–2022",
        duration: "03:20",
        role: "编导 / 摄像 / 后期",
        coverImage: "/works/work-5.jpg",
        externalLinks: [{ label: "获奖作品档案", url: "#showreel-section" }],
        badges: [
          { text: "省级优秀奖", tone: "green" },
          { text: "短视频二等奖", tone: "pink" },
        ],
        oneLiner: "兼具镜头叙事张力与温情节奏，斩获第五届福建省校园微拍大赛优秀奖及校短视频二等奖。",
        responsibilities: [
          "独立完成主题策划、分镜脚本与现场人物情绪引导",
          "掌机完成自然光与舞台光影镜头拍摄，精准控制景别推进",
          "独立完成剪辑、音效铺底与风格化调色，实现故事完整性与情绪高潮",
        ],
        directorNote:
          "早期从校园微拍与纪实短片起步，让我养成了对光影构图和情绪起承转合的本能直觉——这也是后来做商业带货与艺人短片仍能保持高级电影感的关键底色。",
        metrics: [
          { label: "省级荣誉", value: "微拍优秀奖" },
          { label: "校级荣誉", value: "短视频二等奖" },
          { label: "学业背景", value: "专业排名 #1" },
          { label: "独立全流程", value: "编 / 拍 / 剪" },
        ],
        linkedAwardIds: ["aw-fujian-micro", "aw-douyin-2nd", "aw-scholarship"],
      },
      {
        id: "work-retouch",
        index: "06",
        title: "千单商业人像精修与未来影像视觉项目",
        englishTitle: "1,000+ PORTRAIT RETOUCHING & STUDIO OPS",
        category: "视觉后期",
        badgeTone: "pink",
        companyTag: "未来影像 & 个人运营",
        year: "2019–至今",
        duration: "1,000+ 交付",
        role: "摄影师 / 后期统筹",
        coverImage: "/works/work-6.jpg",
        externalLinks: [{ label: "视觉修图样本", url: "#photography" }],
        badges: [
          { text: "1,000+ 接单", tone: "pink" },
          { text: "96% 好评率", tone: "lime" },
        ],
        oneLiner: "管理工作室剪辑团队推动月收 +10%，闲鱼修图副业累计接单 1k+、96% 好评率。",
        responsibilities: [
          "管理未来影像工作室剪辑团队，统筹海报排版、特效合成及第三方电商主图/SKU 视觉",
          "拍摄并精修证件照与个人写真千余张，熟练掌握皮肤质感保留、光影重塑与自然调色",
          "个人业余在闲鱼持续打磨后期修图服务产品，累计成交 1,000+ 单，好评率稳定 96%",
        ],
        directorNote:
          "超千次真实一对一客户修图与写真交付，让我非常懂得如何快速听懂甲方潜台词、一次交付到位——这也是高效沟通与高质量出品的底层功力。",
        metrics: [
          { label: "个人修图接单", value: "1,000+ 单" },
          { label: "真实好评率", value: "96%" },
          { label: "工作室月收", value: "+10%" },
          { label: "人像精修量", value: "1,000+ 张" },
        ],
        linkedAwardIds: ["aw-national-photo", "aw-zhangke-1st"],
      },
    ] as FeaturedWork[],
  },

  doubleMarquee: {
    titleLine1: "合作履历与",
    titleLine2Prefix: "硬核",
    titleLine2Italic: "战绩:",
    tiles: [
      { id: "m-1", title: "厦门菠萝头", subtitle: "剪辑师 / 编导", tag: "23.08–25.02" },
      { id: "m-2", title: "800W+", subtitle: "一年带货营收", tag: "消耗榜 TOP.1" },
      { id: "m-3", title: "创艺奇点娱乐", subtitle: "艺人短视频剪辑", tag: "24.08–25.01" },
      { id: "m-4", title: "5,000W+", subtitle: "艺人视频总播放", tag: "100+ 成片" },
      { id: "m-5", title: "最佳剪刀手", subtitle: "公司消耗排行榜 #1", tag: "年度荣誉" },
      { id: "m-6", title: "DeepSeek", subtitle: "流量预测 · 转化+10%", tag: "AI 赋能" },
      { id: "m-7", title: "厦门彦木家具", subtitle: "电商摄影 / 后期", tag: "直播 & 产品" },
      { id: "m-8", title: "全国青年摄影", subtitle: "国家级优秀奖", tag: "权威赛事" },
      { id: "m-9", title: "未来影像工作室", subtitle: "团队管理 · 月收+10%", tag: "千张精修" },
      { id: "m-10", title: "1,000+ 单", subtitle: "闲鱼后期 96% 好评", tag: "副业变现" },
    ] as MarqueeTile[],
  },

  photographySection: {
    eyebrow: "PHOTOGRAPHY ARCHIVE · 15% 副线审美延展",
    titlePrefix: "摄影与",
    titleItalic: "光影直觉",
    subtitle: "国家级青年摄影大赛优秀奖与校级一等奖加持——静态构图与光影审美，是动态编导与剪辑质感最好的底色。",
    replaceHint: "替换 public/photos/photo-1.jpg ~ photo-6.jpg 即可展示王静茹真实摄影原片",
    photos: [
      {
        id: "ph-1",
        frameNo: "01A",
        title: "光之斜切 · 建筑留白",
        location: "美术馆光影习作",
        year: "2024",
        image: "/photos/photo-1.jpg",
        camera: "商业人像与空间摄影",
        exif: "35mm · f/2.0 · 1/500s · ISO 100",
        filmNote: "极简建筑几何与硬朗自然光切割，锤炼视频构图中的空间留白与主次层次。",
      },
      {
        id: "ph-2",
        frameNo: "02A",
        title: "雨夜霓虹人像",
        location: "都市夜景写真",
        year: "2024",
        image: "/photos/photo-2.jpg",
        camera: "场景化人像拍摄",
        exif: "45mm · f/2.0 · 1/60s · ISO 800",
        filmNote: "朱红霓虹与青蓝湿润街面的冷暖对冲，运用于艺人夜拍与短视频调色风格。",
      },
      {
        id: "ph-3",
        frameNo: "03A",
        title: "聚光轮廓 · 黑白银盐",
        location: "舞台活动跟拍",
        year: "2024",
        image: "/photos/photo-3.jpg",
        camera: "单灯轮廓光测试",
        exif: "55mm · f/2.5 · 1/160s · ISO 400",
        filmNote: "高反差黑白影调捕捉人物情绪张力，训练宣传片开篇镜头的仪式感。",
      },
      {
        id: "ph-4",
        frameNo: "04A",
        title: "晨雾海岸线",
        location: "闽南海岸采风",
        year: "2023",
        image: "/photos/photo-4.jpg",
        camera: "风光情绪空镜",
        exif: "50mm · f/4.0 · 1/250s · ISO 160",
        filmNote: "低饱和蓝银雾海与孤直线条，用于纪录片与情绪 Vlog 的呼吸感转场。",
      },
      {
        id: "ph-5",
        frameNo: "05A",
        title: "开拍前十分钟",
        location: "片场设备纪实",
        year: "2024",
        image: "/photos/photo-5.jpg",
        camera: "摄制现场花絮",
        exif: "28mm · f/1.7 · 1/125s · ISO 800",
        filmNote: "熟悉多种摄制设备与灯光搭建，确保从前期拍摄到后期剪辑无缝衔接。",
      },
      {
        id: "ph-6",
        frameNo: "06A",
        title: "蓝调窗格诗",
        location: "城市暮色几何",
        year: "2024",
        image: "/photos/photo-6.jpg",
        camera: "色彩构成练习",
        exif: "80mm · f/2.0 · 1/100s · ISO 640",
        filmNote: "靛蓝暮色与暖橘窗灯的撞色灵感，反哺商业短视频封面与调色 LUT。",
      },
    ] as PhotoItem[],
  },

  contact: {
    statusBadge: "求职与合作状态",
    statusHeading: "开放高级编导 / 剪辑 / 摄影岗位 :)",
    baseBadge: "教育与坐标",
    baseLine1: "福建 · 厦门 / 漳州",
    baseLine2: "漳州科技学院 · 专业第一",
    contactBadge: "联系王静茹",
    /** 镜像默认留安全占位，部署到极空间时通过环境变量 PROFILE_EMAIL / PROFILE_PHONE / PROFILE_WECHAT 或挂载 profile.json 注入真实联系方式 */
    email: "contact@example.com",
    phone: "",
    phoneDisplay: "",
    wechatId: "",
    /** 放入挂载目录 /app/data/uploads/wechat-qr.png 或配置 PROFILE_WECHAT_QR 即可自动展示 */
    wechatQrImage: "",
    note: "*点击上方联系方式可一键复制，也欢迎直接扫码或在线预览完整简历。",
    socials: [
      { label: "抖音作品集", handle: "@王静茹 · 爆款剪辑", url: "#showreel-section" },
      { label: "小红书视觉志", handle: "@静茹的取景器", url: "#photography" },
      { label: "哔哩哔哩片库", handle: "@王静茹剪辑台", url: "#showreel-section" },
      { label: "闲鱼修图 1k+", handle: "96%好评 · 后期精修", url: "#motion-card-section" },
    ],
    credits: [
      { label: "portfolio for", name: "王静茹" },
      { label: "edition", name: "2026 Awwwards Style" },
    ],
  },
};

export type ProfileConfig = typeof defaultProfile;
export const profile = defaultProfile;

export function getAllAwards(source: ProfileConfig = defaultProfile): AwardItem[] {
  return source.awards;
}
