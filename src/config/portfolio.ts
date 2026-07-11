export interface Project {
  name: string;
  description: string;
  url: string;
  language: string;
  stars?: number;
  forks?: number;
  isFork: boolean;
  forkedFrom?: string;
  featured: boolean;
  category: "AI & Automation" | "Full-Stack" | "Infrastructure & Tools" | "Security & Misc";
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  companyOrInstitution: string;
  location?: string;
  description: string[];
  type: "work" | "education";
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    mission: string;
    valueProposition: string;
    socials: {
      github: string;
      linkedin: string;
      email: string;
    };
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    url: string;
  };
  skills: SkillCategory[];
  timeline: TimelineItem[];
  projects: Project[];
}

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Gaurav Thakur",
    title: "AI Systems & Full-Stack Engineer",
    tagline: "Architecting Intelligent Autonomy & High-Performance Cloud Interfaces",
    bio: "I am an AI and Full-Stack Systems Engineer focusing on autonomous agent orchestration networks, custom workflow automations, RAG pipelines, and security-centric cloud applications.",
    mission: "To bridge the gap between complex AI reasoning (multi-agent swarms, RAG pipelines) and production-grade full-stack engineering, creating systems that learn, automate, and scale securely.",
    valueProposition: "A unique hybrid of an AI Engineer (orchestrating swarms, advanced semantic RAG search, and workflow automation) and a Security-Minded Full-Stack Developer (Next.js, Python, Serverless, AWS) with a track record of open-source contribution.",
    socials: {
      github: "https://github.com/Mr-Gt-hash",
      linkedin: "https://www.linkedin.com/in/gaurav-thakur-94b8a3355/",
      email: "email@example.com",
    },
  },
  seo: {
    title: "Gaurav Thakur | AI Systems & Full-Stack Engineer Portfolio",
    description: "Personal portfolio website of Gaurav Thakur, featuring open-source projects in autonomous agent swarms, automated content pipelines, security dashboards, and serverless engineering.",
    keywords: [
      "Gaurav Thakur",
      "Mr-Gt-hash",
      "heyiamgt",
      "AI Engineer",
      "Full-Stack Developer",
      "Next.js Portfolio",
      "Autonomous Agents",
      "ruflo",
      "RAG",
      "TypeScript",
      "Python developer",
      "n8n automation",
      "Serverless AWS"
    ],
    url: "https://gaurav-thakur.vercel.app", // Placeholder
  },
  skills: [
    {
      title: "AI & Automation",
      skills: ["Multi-Agent Orchestration", "ruflo Harness", "RAG Pipelines", "n8n Workflows", "OpenAI & Claude APIs", "Vector Indexing", "Prompt Engineering"]
    },
    {
      title: "Frontend",
      skills: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Vanilla CSS", "Responsive Design"]
    },
    {
      title: "Backend",
      skills: ["Python", "FastAPI", "Flask", "Node.js", "Express.js", "REST APIs", "Serverless Framework"]
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS Lambda", "AWS S3", "Docker", "GitHub Actions (CI/CD)", "Vercel", "Shell Scripting", "Git"]
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Pinecone Vector Database"]
    },
    {
      title: "Security & Tools",
      skills: ["Threat Auditing", "Phishing Detection Logic", "Postman", "VS Code", "Claude Code", "Cursor"]
    }
  ],
  timeline: [
    {
      id: "exp-1",
      year: "2024 - Present",
      title: "Senior AI & Full-Stack Engineer",
      companyOrInstitution: "AI Solutions Lab / [Company Placeholder]",
      location: "Remote / [City, Country]",
      description: [
        "Architect and deploy stateful multi-agent execution swarms in TypeScript, enabling self-directed workflows and contextual memory.",
        "Design real-time geopolitical situational dashboards inside Next.js using advanced vector-database search layers.",
        "Optimized data parsing routines and integrated OAuth2.0 authentication hooks to establish secure enterprise endpoints."
      ],
      type: "work"
    },
    {
      id: "exp-2",
      year: "2022 - 2024",
      title: "Full-Stack Engineer & Automation Specialist",
      companyOrInstitution: "AutomaTech Corp / [Company Placeholder]",
      location: "[City, Country]",
      description: [
        "Built fully automated Python content rendering pipelines integrating script generators, audio synthesizers, and auto-publishing protocols.",
        "Deployed Serverless Lambda triggers on AWS to manage high-throughput image compilation and thumbnail generation tasks.",
        "Integrated robust test suites and automated deployment schedules via GitHub Actions pipelines."
      ],
      type: "work"
    },
    {
      id: "exp-3",
      year: "2020 - 2022",
      title: "Freelance Full-Stack Developer",
      companyOrInstitution: "Independent Consulting",
      location: "Remote",
      description: [
        "Delivered dynamic frontend layouts and clean API frameworks for early-stage clients using React and Node.js.",
        "Automated administrative databases and system migrations, decreasing manual query tasks by 40%."
      ],
      type: "work"
    },
    {
      id: "edu-1",
      year: "2018 - 2022",
      title: "B.Tech / B.S. in Computer Science & Engineering",
      companyOrInstitution: "[University Name / Placeholder]",
      location: "[City, Country]",
      description: [
        "Specialized in Artificial Intelligence, Software Architectures, and Cybersecurity.",
        "Graduated with honors. Key projects included custom network traffic analysers and local threat detectors."
      ],
      type: "education"
    }
  ],
  projects: [
    {
      name: "ruflo",
      description: "🌊 The leading agent meta-harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, and dynamic tool bindings.",
      url: "https://github.com/Mr-Gt-hash/ruflo",
      language: "TypeScript",
      stars: 1,
      forks: 0,
      isFork: true,
      forkedFrom: "ruvnet/ruflo",
      featured: true,
      category: "AI & Automation"
    },
    {
      name: "youtube-automation",
      description: "🎬 Fully automated YouTube content pipeline — trend research, AI scripts, synthetic voiceover assembly, thumbnail creation, video rendering, and auto-upload.",
      url: "https://github.com/Mr-Gt-hash/youtube-automation",
      language: "Python",
      stars: 1,
      forks: 1,
      isFork: false,
      featured: true,
      category: "AI & Automation"
    },
    {
      name: "worldmonitor",
      description: "Real-time global intelligence dashboard — AI-powered news aggregation, geopolitical monitoring, and infrastructure tracking in a unified situational awareness interface.",
      url: "https://github.com/Mr-Gt-hash/worldmonitor",
      language: "TypeScript",
      stars: 1,
      forks: 0,
      isFork: true,
      forkedFrom: "koala73/worldmonitor",
      featured: true,
      category: "Full-Stack"
    },
    {
      name: "PhishGuardAI",
      description: "🛡️ Cybersecurity threat shield targeting phishing emails and fake web interfaces. Machine learning engine detects structures designed to trick users into revealing credentials.",
      url: "https://github.com/Mr-Gt-hash/PhishGuardAI",
      language: "JavaScript",
      stars: 15,
      forks: 46,
      isFork: true,
      forkedFrom: "itsrcx/PhishGuardAI",
      featured: true,
      category: "Security & Misc"
    },
    {
      name: "ai-pdf-assistant",
      description: "📄 An AI assistant designed to parse, analyze, summarize, and conduct conversational query chats with large PDF documents in real-time using advanced RAG setups.",
      url: "https://github.com/Mr-Gt-hash/ai-pdf-assistant",
      language: "Python",
      isFork: false,
      featured: true,
      category: "AI & Automation"
    },
    {
      name: "file_organizer",
      description: "📁 Automated local system script built to clean, sort, and organize folders and documents into structured subdirectories based on extension rules and file types.",
      url: "https://github.com/Mr-Gt-hash/file_organizer",
      language: "Python",
      isFork: false,
      featured: false,
      category: "Infrastructure & Tools"
    },
    {
      name: "devops-overview",
      description: "🚀 Detailed dashboard and resource summary overview compiling industry-standard DevOps strategies, Docker configurations, and continuous delivery rules.",
      url: "https://github.com/Mr-Gt-hash/devops-overview",
      language: "HTML",
      isFork: false,
      featured: false,
      category: "Infrastructure & Tools"
    },
    {
      name: "portfolio",
      description: "💻 Initial static implementation of developer landing portfolio web templates utilizing plain CSS and vanilla scripting.",
      url: "https://github.com/Mr-Gt-hash/portfolio",
      language: "HTML",
      isFork: false,
      featured: false,
      category: "Full-Stack"
    },
    {
      name: "YT-AUTOMATE",
      description: "🤖 Automated console application compiling script content and handling synthetic audio transitions for faceless media creation.",
      url: "https://github.com/Mr-Gt-hash/YT-AUTOMATE",
      language: "Python",
      isFork: false,
      featured: false,
      category: "AI & Automation"
    },
    {
      name: "awesome-n8n-templates",
      description: "⚡ Curated gallery containing over 280 free, production-ready n8n flow templates automating operations across Slack, WhatsApp, Drive, OpenAI, and Notion.",
      url: "https://github.com/Mr-Gt-hash/awesome-n8n-templates",
      language: "Other",
      isFork: true,
      forkedFrom: "enescingoz/awesome-n8n-templates",
      featured: false,
      category: "AI & Automation"
    },
    {
      name: "everything-claude-code",
      description: "⚙️ Optimization notes and custom harnesses boosting coding agent workflows across Claude Code, Codex, Opencode, and Cursor setups.",
      url: "https://github.com/Mr-Gt-hash/everything-claude-code",
      language: "JavaScript",
      isFork: true,
      forkedFrom: "affaan-m/ECC",
      featured: false,
      category: "Infrastructure & Tools"
    },
    {
      name: "awesome-algorithms",
      description: "🧠 A comprehensive list of references, practice materials, and platforms to master algorithmic problems and structures.",
      url: "https://github.com/Mr-Gt-hash/awesome-algorithms",
      language: "Other",
      isFork: true,
      forkedFrom: "tayllan/awesome-algorithms",
      featured: false,
      category: "Security & Misc"
    },
    {
      name: "every-programmer-should-know",
      description: "📖 A collection of technical principles, memory limits, network protocols, and architectural facts every software engineer should memorize.",
      url: "https://github.com/Mr-Gt-hash/every-programmer-should-know",
      language: "Other",
      isFork: true,
      forkedFrom: "mtdvio/every-programmer-should-know",
      featured: false,
      category: "Infrastructure & Tools"
    },
    {
      name: "url-shortner-factory",
      description: "🔗 A serverless dashboard generating micro redirects and alias links. Forked and optimized with clean utility styles.",
      url: "https://github.com/Mr-Gt-hash/url-shortner-factory",
      language: "CSS",
      isFork: true,
      forkedFrom: "itsrcx/url-shortner-factory",
      featured: false,
      category: "Full-Stack"
    },
    {
      name: "serverless-tumbnail-generator",
      description: "⚡ AWS Lambda serverless function triggered by S3 file uploads to dynamically compress images and render scale thumbnails.",
      url: "https://github.com/Mr-Gt-hash/serverless-tumbnail-generator",
      language: "Shell",
      isFork: true,
      forkedFrom: "straw-hat0/serverless-tumbnail-generator",
      featured: false,
      category: "Infrastructure & Tools"
    },
    {
      name: "first-repo",
      description: "🌱 Simple static sandbox template - first repo test page.",
      url: "https://github.com/Mr-Gt-hash/first-repo",
      language: "HTML",
      isFork: false,
      featured: false,
      category: "Security & Misc"
    },
    {
      name: "wtfjs",
      description: "🤪 A list of funny and tricky JavaScript examples, highlighting browser engine inconsistencies and logic quirks.",
      url: "https://github.com/Mr-Gt-hash/wtfjs",
      language: "JavaScript",
      isFork: true,
      forkedFrom: "denysdovhan/wtfjs",
      featured: false,
      category: "Security & Misc"
    },
    {
      name: "_unknown_",
      description: "📦 Sandbox project repository detailing initial package setups and system testing components.",
      url: "https://github.com/Mr-Gt-hash/_unknown_",
      language: "Other",
      isFork: false,
      featured: false,
      category: "Security & Misc"
    }
  ]
};
