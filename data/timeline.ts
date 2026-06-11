export interface TimelineItem {
  id: string;
  side: "left" | "right";
  date: string;
  organization: string;
  title: string;
  image: string;
  tags: string[];
  details: string[];
  featured?: boolean;
}

export const timelineItems: TimelineItem[] = [
  {
    id: "zhuoshi",
    side: "right",
    date: "2025.12 – 2026.01",
    organization: "卓世科技股份有限公司",
    title: "AI 产品经理",
    image: "/images/timeline/zhuoshi.png",
    tags: [
      "AI 内容生成",
      "B端 Demo",
      "Prompt Engineering",
      "Trae AI Coding",
      "DeepSeek API",
    ],
    details: [
      "参与公司 B 端产品 SEO 内容生成智能体 Demo 的前期产品设计与业务流程梳理，围绕企业内容运营、SEO 文章生成、知识库沉淀和发布准备等场景，协助整理需求、拆解用户流程并输出功能规划。",
      "参与数据源管理、AI 文章生成、智能改写和发布准备等模块的方案讨论，梳理企业官网资料、公司文档、行业文章如何作为知识来源参与 Prompt 与 AI 内容生成。",
      "离职后基于前期业务理解，独立使用 Trae 进行 AI coding，完成可运行版本 Web App。",
      "使用 React、TypeScript、Supabase、Node.js / Express 和 DeepSeek API，实现数据源解析入库、AI 文章生成、智能改写、内容资产管理、发布准备队列和 Dashboard 真实统计。",
      "使用 GitHub 和 Vercel 完成项目部署上线，形成从需求理解、Demo 制作到上线验证的完整闭环。",
    ],
    featured: true,
  },
  {
    id: "ucl",
    side: "left",
    date: "2025.09 – 2026.12",
    organization: "伦敦大学学院 UCL",
    title: "计算语言学｜硕士",
    image: "/images/timeline/ucl.png",
    tags: [
      "NLP 基础",
      "Deep Learning",
      "Transformer",
      "模型评估",
      "AI 技术理解",
    ],
    details: [
      "硕士期间，系统学习 Computational Linguistics、Deep Learning、语音与音系、句法、语义语用及语言统计等课程。",
      "Deep Learning 课程涵盖机器学习原理、神经网络、词嵌入、循环神经网络、语言模型、序列到序列模型及人机对话系统。",
      "Computational Linguistics 课程聚焦线性模型、分布式词表示、序列建模、Transformer、训练目标、NLP 评估与模型可解释性。",
      "课程项目中，完成基于深度学习的文本自动补全模型，预测后续字符并进行训练、测试与性能分析。",
      "研究机器翻译中的 Minimum Bayes-Risk 方法，探索如何将模型不确定性纳入翻译决策，提升 NLP 模型实现、实验设计、误差分析和学术写作能力。",
    ],
  },
  {
    id: "netease-ai",
    side: "left",
    date: "2025.05 – 2025.06",
    organization: "网易 AI 大模型产品经理训练营",
    title: "AI 大模型产品经理训练",
    image: "/images/timeline/netease-ai.png",
    tags: [
      "大模型产品",
      "RAG 知识库",
      "Agent 产品",
      "Dify 搭建",
      "AI 产品评测",
    ],
    details: [
      "构建 AI 产品设计认知框架，系统掌握大模型能力边界、多模态应用及企业级 AI 落地模式。",
      "系统学习大模型应用设计方法，涵盖 Prompt Engineering、RAG 知识库构建、Agent 产品形态与 AI 产品评测体系。",
      "使用 Dify 等低代码平台搭建 AI 应用，搭建智能服务系统工作流。",
      "为后续 AI SEO 智能体设计提供技术理解与产品思路支持。",
    ],
  },
  {
    id: "lumi",
    side: "right",
    date: "2024.09 – 2025.01",
    organization: "路觅（北京）教育科技有限公司",
    title: "课程产品实习生",
    image: "/images/timeline/lumi-education.png",
    tags: [
      "课程产品",
      "内容体系搭建",
      "GPT 辅助内容",
      "转化链路",
      "产品交付",
    ],
    details: [
      "参与雅思口语课程体系设计，研发按主题分类串题的口语应试方法论，构建可迁移的答题框架。",
      "主导制作雅思口语语料库，包括高频表达、句型库等内容资产。",
      "独立完成核心课件制作，包括 PPT、课堂任务与练习，并与教研团队协作完成内容版本迭代。",
      "负责课程交付，输出录播课程和短视频，线下授课进行课堂互动、口语陪练和口语答题示范。",
      "参与课程从获客、引流、转化到交付的完整流程，在小红书持续输出内容，累计曝光 2 万+，获客 23 人，微信添加率 11%，课程 GMV 转化率 14.5%。",
    ],
  },
  {
    id: "sunlife",
    side: "right",
    date: "2023.07 – 2023.09",
    organization: "阳光人寿保险股份有限公司",
    title: "客户关系管理部实习生",
    image: "/images/timeline/sunlife.png",
    tags: ["CRM 系统", "B端流程优化", "需求分析", "SQL", "数据治理"],
    details: [
      "参与 ERP / CRM 系统优化，调研现有客户信息流转流程，梳理跨部门，包括销售、客服、核保的信息传递痛点。",
      "协助产品经理整理需求文档，提出客户资料字段标准化优化方案。",
      "参与设计客户信息一键汇总功能，将客户基本信息、接触记录、保单状态自动聚合，提高业务人员查看资料效率。",
      "与技术团队对接，参与测试新增字段、逻辑校验和数据同步规则。",
      "使用 SQL 筛选目标数据，使用 Excel 和 Python 对大规模保单持有人数据集进行数据预处理和数据清洗。",
    ],
  },
  {
    id: "ncst",
    side: "left",
    date: "2021.09 – 2025.06",
    organization: "华北理工大学",
    title: "匈牙利语言文学｜本科",
    image: "/images/timeline/ncst.png",
    tags: [
      "跨语言能力",
      "国际协作",
      "Python 数据清洗",
      "信息整合",
      "结构化表达",
    ],
    details: [
      "本科阶段就读于华北理工大学匈牙利语言文学专业，参与 “1+3” 联合培养项目，后三年前往匈牙利佩奇大学学习。",
      "在校期间，担任匈牙利学联宣传部部长，参与浙江省与匈牙利巴兰尼亚州结好 20 周年庆典的线下活动策划、场地与人员协调。",
      "在两省州签约仪式中担任同声传译助理，积累跨文化沟通与英匈双语会展翻译经验。",
      "作为团队负责人参加美国大学生数学建模大赛，负责全英文论文写作、数据收集与分析，使用 Python 清洗结构化数据，并通过图表呈现研究结果。",
      "本科期间获得雅思 7.5、匈牙利语 ECL B1、国家级竞赛奖项、校级奖学金及优秀学生等荣誉。",
    ],
  },
];

export function getSortedTimelineItems(): TimelineItem[] {
  return [...timelineItems];
}
