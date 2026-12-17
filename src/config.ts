// 个人主页内容统一在此维护；没有公开链接的项目使用空字符串。
export const siteConfig = {
  name: "黄彦松",
  title: "AI Products · Knowledge Graphs · Data Science",
  description:
    "黄彦松的个人主页：华中科技大学图书情报硕士在读，研究知识图谱，关注 AI 与数据产品。展示 ToB SaaS 产品实习、实时数据分析、知识图谱研究及个人产品实践。",
  accentColor: "#1d4ed8",
  location: "华中科技大学 · 图书情报硕士在读",
  focus: "求职：AI 产品经理 / AI 数据产品",
  resume: "/assets/huang-yansong-resume.pdf",
  social: {
    email: "yansonghuang789@gmail.com",
    phone: "+8615872272358",
    phoneLabel: "158 7227 2358",
    github: "https://github.com/ysdatasci",
  },
  aboutMe:
    "我是黄彦松，华中科技大学图书情报硕士在读，本科就读于华中师范大学信息管理与信息系统专业。目前的学术研究聚焦知识图谱，关注数据与 AI 如何进入具体的产品场景。我有 ToB SaaS 产品和数据开发实习经历，参与过从竞品调研、需求拆解、原型设计到迭代验收的产品工作，也能通过 SQL、数据建模和实时计算理解产品背后的数据链路。未来希望从事 AI 产品经理、AI 数据产品相关工作，把用户需求、数据能力与 AI 应用连接起来。",
  skillGroups: [
    {
      name: "产品设计与交付",
      description: "围绕 ToB SaaS 场景开展竞品调研、需求拆解和 MVP 规划，输出原型、PRD、UML 架构图与验收清单，协同研发和测试推进迭代。",
      tools: ["Axure", "Figma", "PRD", "UML", "禅道"],
    },
    {
      name: "AI 应用与知识图谱",
      description: "研究知识图谱，实践图谱构建与技能匹配分析；使用提示词、Skill、MCP 和 AI 编程工具辅助产品原型与文档交付。",
      tools: ["知识图谱", "余弦相似度", "Prompt", "Skill / MCP", "Claude Code", "Codex"],
    },
    {
      name: "数据分析与指标设计",
      description: "从业务需求定义指标口径，完成多源数据采集、清洗、统计分析与可视化，将数据结论转化为产品问题和优化建议。",
      tools: ["SQL", "Python", "Pandas", "Excel", "Power BI", "Tableau", "SPSS / Stata"],
    },
    {
      name: "数据工程与技术理解",
      description: "具备 ETL、分层数仓建模、慢 SQL 优化和任务调度实践，理解湖仓一体与实时数据链路，支持产品方案的技术沟通。",
      tools: ["PySpark / Spark", "Flink SQL", "Kafka", "Airflow", "Doris / Iceberg", "MySQL / Hive", "Docker"],
    },
  ],
  experience: [
    {
      company: "北京闪智科技有限公司",
      title: "AI 产品实习生",
      dateRange: "2026.05 — 2026.07",
      bullets: [
        "负责短链接 SaaS、信贷获客 SaaS 的产品迭代，参与需求分析、方案设计、研发协同与上线验收；使用禅道跟进需求全生命周期。",
        "优化短链接产品 8 个核心页面，输出 3 版 PRD 与套餐模块 UML 架构图；推动套餐创建、配额分配等 3 项新功能落地，整改 22 处交互问题并跟进生产交付。",
        "重构信贷获客产品后台三级菜单体系，梳理并落地 PC、APP 端 18 项优化需求，完善还款提醒、审核驳回反馈和提前还款等功能。",
        "为跨境 SCRM 新项目调研 6 款竞品，输出调研报告，拆分管理端与商户端架构，界定首期 MVP 的功能范围。",
        "使用 Codex、Claude Code 等 AI 工具辅助原型、Mock 页面与需求文档制作，整理标准化提示词、PRD 和 AI 使用规范。",
      ],
    },
    {
      company: "华大博思科技有限公司",
      title: "数据开发实习生",
      dateRange: "2025.10 — 2026.01",
      bullets: [
        "参与湖仓一体数据中台建设，围绕资产与合同业务梳理指标口径，将需求转化为 ETL、报表、预警和接口服务。",
        "重构合同账单 3 天到期预警模块，针对 FIFO 资金池核算采用索引范围扫描与相关子查询快照策略，将查询响应从 30 秒优化至毫秒级，并增加合同状态过滤。",
        "完成 10+ 个 Airflow DAG 的开发与迁移，修复时区差异问题，优化调度与核心函数。",
        "完成 20+ 项业务运维需求，涉及权限配置、欠款提醒、出租率与闲置率计算；参与东风李尔接口平台建设，优化合同批量插入，提速 90%。",
      ],
    },
  ],
  projects: [
    {
      name: "电商用户行为实时分析系统",
      role: "实时流处理系统开发",
      dateRange: "2026.04 — 2026.05",
      description:
        "围绕电商经营分析，实现小时成交额、10 分钟实时 UV、类目销量三类指标。通过 Flink SQL 处理水印、事件时间窗口与 UV 去重，以 JDBC Lookup Join 关联 5,000+ 条商品类目维表数据；基于 Docker Compose 部署 6 类中间件，打通 Kafka 采集、Flink 计算、MySQL 维表关联与 Elasticsearch 存储，完成入库校验。",
      link: "",
      skills: ["指标设计", "Flink SQL", "Kafka", "MySQL", "Elasticsearch", "Docker Compose"],
    },
    {
      name: "南湖易餐",
      role: "产品经理 / 项目管理",
      dateRange: "2024.02 — 2024.05",
      description:
        "针对校园食堂集中就餐的拥挤问题，规划微信小程序用户端与 Web 管理端的校园外卖系统。负责项目管理，参与需求调研、产品建模、功能实现与测试，围绕菜品管理、订单流转和经营数据统计组织核心功能。",
      link: "",
      skills: ["需求调研", "产品建模", "项目管理", "UML", "Java / Python", "MySQL"],
    },
    {
      name: "衣搭记 · fit_check",
      role: "个人产品实践",
      dateRange: "持续探索",
      description:
        "围绕用户自有衣物管理，探索 AI 穿搭推荐与穿搭记录，将日常衣物整理、搭配选择和记录需求转化为轻量产品功能。",
      link: "",
      skills: ["AI 推荐", "用户场景", "产品设计"],
    },
    {
      name: "健食计 · calorie_calculate",
      role: "个人开源项目",
      dateRange: "持续进行",
      description:
        "面向健身人群的热量追踪与饮食管理平台，支持能量消耗计算、营养分析与结构化记录，探索数据计算在日常健康管理中的应用。",
      link: "https://github.com/ysdatasci/calorie_calculate",
      skills: ["数据计算", "营养分析", "Web App"],
    },
    {
      name: "汉字笔画大师 · hanzi-stroke-master",
      role: "个人开源项目",
      dateRange: "持续进行",
      description:
        "把汉字练习材料的制作流程转化为可生成工具，支持田字格笔顺练习纸、笔画编号和文档导出。",
      link: "https://github.com/ysdatasci/hanzi-stroke-master",
      skills: ["需求转化", "文档生成", "教育工具", "自动化"],
    },
  ],
  research: [
    {
      name: "AI 人才培养路径优化方案",
      role: "多源数据处理与模型分析",
      dateRange: "2024.12 — 2025.04",
      description:
        "围绕 AI 人才培养中的供需匹配问题，处理 4 万余条招聘、企业与课程数据，完成清洗与归一化，搭建“岗位—技能”“专业—课程—技能”双向知识图谱。通过余弦相似度分析岗位需求与高校课程的技能匹配差距，为社会、企业、高校和个人四方共育方案提供依据。",
      link: "",
      skills: ["知识图谱", "技能匹配", "余弦相似度", "Python", "多源数据分析"],
    },
    {
      name: "台风摩羯社交媒体情报分析",
      role: "独立开展数据挖掘与分析",
      dateRange: "2024.09 — 2024.10",
      description:
        "采集微博、B 站、小红书等平台 609 条舆情数据，结合 58,322 条文本开展情感分析、热度量化与关键词提取。使用 Tableau 呈现传播与情感波动规律，输出专项分析报告及舆情引导建议，为灾害应急决策提供参考。",
      link: "",
      skills: ["SnowNLP", "TF-IDF", "Tableau", "舆情分析"],
    },
    {
      name: "新一线城市社区养老模式探索",
      role: "项目负责人",
      dateRange: "2023.09 — 2024.12",
      description:
        "带队走访武汉 9 个社区与 9 个公园，收集 2,500+ 份问卷、整理 4 万余字调研素材，通过统计分析识别养老资源供需与服务需求的差距，提出时间银行、智慧养老等服务模式建议。",
      link: "",
      skills: ["用户调研", "团队统筹", "统计分析", "服务模式设计"],
    },
  ],
  education: [
    {
      school: "华中科技大学",
      emblem: "/assets/schools/hust-emblem.png",
      degree: "图书情报 · 硕士在读",
      dateRange: "2026.09 — 至今",
      achievements: ["通过推免入学，当前学术研究聚焦知识图谱。"],
    },
    {
      school: "华中师范大学",
      emblem: "/assets/schools/ccnu-emblem.jpg",
      degree: "信息管理与信息系统 · 本科",
      dateRange: "2022.09 — 2026.06",
      achievements: [
        "2026 届华中师范大学优秀毕业生。",
        "课程涵盖市场调研、用户体验设计、统计分析、信息组织与知识管理，以及数据库、自然语言处理和信息系统开发。",
        "担任融媒体文字组负责人期间发表文章 10+ 篇，累计阅读量 5,000+；参与学生会活动组织，累计覆盖 500+ 人次。",
        "参与城市治理、校医院等志愿服务，累计志愿时长 170.5 小时（截至 2025.05）。",
      ],
    },
  ],
  awards: [
    "2026 届华中师范大学优秀毕业生",
    "2025 · 三创赛商务大数据分析赛道校二等奖",
    "2024 · 挑战杯课外学术科技作品竞赛校三等奖",
    "2023 · 挑战杯创业计划竞赛校内选拔赛铜奖",
    "2022—2023、2023—2024、2024—2025 学年校三好学生",
    "树人单项奖学金",
  ],
  certificates: [
    "CET-4 / CET-6", "计算机三级数据库技术", "HCCDA-AI",
    "Swift 应用开发者证书", "高中数学教师资格证", "普通话二级甲等", "C1 驾驶证",
  ],
};
