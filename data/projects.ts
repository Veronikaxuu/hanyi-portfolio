export interface ProjectItem {
  title: string;
  image: string;
  tags: string[];
  link?: string;
  pdf?: string;
  titleMain?: string;
  titleUrl?: string;
}

export const projectItems: ProjectItem[] = [
  {
    title:
      "Vibe Coding：SEO内容生成智能体 Web App  https://seo-ai-agent-pink.vercel.app/",
    titleMain: "Vibe Coding：SEO内容生成智能体 Web App ",
    titleUrl: "https://seo-ai-agent-pink.vercel.app/",
    link: "https://seo-ai-agent-pink.vercel.app/",
    image: "/images/projects/seo-agent-webapp-v1.png",
    tags: ["AI Product", "Web App", "Vibe Coding", "DeepSeek API"],
  },
  {
    title: "SEO内容生成智能体 PRD文档",
    image: "/images/projects/seo-agent-prd.png",
    pdf: "/pdfs/projects/seo-agent-prd.pdf",
    tags: ["PRD", "Product Design", "B端产品", "AI Workflow"],
  },
  {
    title: "SEO内容生成智能体 Period 1: Axure原型图",
    image: "/images/projects/seo-agent-axure-prototype.png",
    link: "https://veoc07.axshare.com",
    tags: ["Axure", "Prototype", "User Flow", "AI Demo"],
  },
  {
    title: "RNN循环神经网络：“输入法自动补全”模型的搭建，测试和微调。",
    image: "/images/projects/rnn-autocomplete-model.png",
    pdf: "/pdfs/projects/rnn-autocomplete-model.pdf",
    tags: ["RNN", "Deep Learning", "NLP", "Model Evaluation"],
  },
  {
    title: "机器翻译的评估方式研究。",
    image: "/images/projects/machine-translation-evaluation.png",
    pdf: "/pdfs/projects/machine-translation-evaluation.pdf",
    tags: ["Machine Translation", "NLP Evaluation", "Research", "MBR"],
  },
];
