export interface Project {
  name: string;
  description: string;
  url: string;
  liveUrl?: string;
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
    location: string;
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
  certifications: string[];
  timeline: TimelineItem[];
  projects: Project[];
}

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Gaurav Thakur",
    title: "AI Systems, Full-Stack & Defensive Security Engineer",
    tagline: "Architecting Intelligent Autonomy, Defensive Security & High-Performance Cloud Interfaces",
    bio: "I am an AI Systems, Full-Stack, and Defensive Security Engineer based in Mohali, India, focusing on multi-agent orchestration frameworks (GT-OMNI), SOC defensive copilots (GT-CyberAI), RAG pipelines, and full-stack Next.js/Python platforms.",
    mission: "To bridge the gap between structured AI reasoning (multi-agent swarms, 7-gate verification, RAG pipelines) and production-grade full-stack & DevSecOps engineering—creating systems that automate, verify, and scale securely.",
    valueProposition: "A hybrid of an AI Systems Engineer (orchestrating 220-command workflows, deterministic routers, and semantic RAG search) and a Security-Minded Full-Stack & DevOps Engineer (Next.js 15, Python 3.12, AWS, Docker, OWASP auditing).",
    location: "Mohali, Punjab, India",
    socials: {
      github: "https://github.com/Mr-Gt-hash",
      linkedin: "https://www.linkedin.com/in/heyiamgt",
      email: "heyiamgt@protonmail.com",
    },
  },
  seo: {
    title: "Gaurav Thakur | AI Systems, Full-Stack & Defensive Security Portfolio",
    description: "Portfolio of Gaurav Thakur (Mr-Gt-hash) — featuring GT-OMNI, GT-CyberAI, RecruitOS, PC Control Dashboard, AIOS, and open-source AI/DevSecOps systems.",
    keywords: [
      "Gaurav Thakur",
      "Mr-Gt-hash",
      "heyiamgt",
      "GT-OMNI",
      "GT-CyberAI",
      "AI Systems Engineer",
      "Cyber Security Analyst",
      "Full-Stack Developer",
      "Next.js Portfolio",
      "Multi-Agent Orchestration",
      "RAG",
      "TypeScript",
      "Python 3.12",
      "DevSecOps",
      "AWS"
    ],
    url: "https://gaurav-portfolio-liart-three.vercel.app",
  },
  skills: [
    {
      title: "AI & Agent Orchestration",
      skills: ["GT-OMNI Framework", "Multi-Agent Routing", "RAG Pipelines", "MCP Servers", "OpenAI & Claude APIs", "Vector Indexing", "Prompt Engineering"]
    },
    {
      title: "Cybersecurity & DevSecOps",
      skills: ["OWASP Top 10 Auditing", "Threat Modeling", "SOC Triage & SIEM", "Burp Suite & Nessus", "Wireshark", "Incident Response", "Secret Hygiene"]
    },
    {
      title: "Frontend & UI",
      skills: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Responsive Design"]
    },
    {
      title: "Backend & Automation",
      skills: ["Python 3.12", "FastAPI", "Flask", "Node.js", "Express.js", "n8n Workflows", "Win32 Automation"]
    },
    {
      title: "Cloud & Infrastructure",
      skills: ["AWS (EC2, S3, IAM, VPC, Lambda)", "Docker", "Kubernetes", "Terraform (IaC)", "GitHub Actions (CI/CD)", "Vercel", "Linux"]
    },
    {
      title: "Data & Compute",
      skills: ["PostgreSQL", "Supabase", "MongoDB", "Redis", "Vector Databases", "Kaggle Dual-T4 FP16", "ONNX / NPU"]
    }
  ],
  certifications: [
    "Certified Ethical Hacker (CEH) — EC-Council",
    "AWS Certified Solutions Architect — Associate",
    "CompTIA Security+ Certified Analyst",
    "Junior Penetration Tester (eJPT) — eLearnSecurity"
  ],
  timeline: [
    {
      id: "exp-1",
      year: "2024 - Present",
      title: "AI Systems & Full-Stack Architect (Independent & Open-Source)",
      companyOrInstitution: "GT-OMNI / AI & Security R&D",
      location: "Mohali, India / Remote",
      description: [
        "Engineered GT-OMNI AI Command System v1.0—a zero-dependency Python 3.12 orchestrator featuring 22 working modes, 220 structured commands, 7-gate verification, and adaptive CPU/CUDA/NPU execution.",
        "Built GT-CyberAI, a GPU-ready defensive cybersecurity SOC copilot with RAG threat knowledge retrieval, phishing/log triage, and branded PDF security reporting.",
        "Developed full-stack AI platforms including RecruitOS (Next.js 15, Prisma, Claude 3.5), AI Router Orchestrator, and zero-dependency Win32 PC Control MCP Dashboard."
      ],
      type: "work"
    },
    {
      id: "exp-2",
      year: "2022 - Present",
      title: "Cyber Security Analyst & Full-Stack Developer",
      companyOrInstitution: "Thinknext Technologies Private Limited",
      location: "Mohali, Punjab, India",
      description: [
        "Conduct penetration testing simulations, digital network architecture audits, and automated full-stack secure service deployments.",
        "Uncovered input sanitization gaps and session bugs via black-box web security reviews, protecting client data registries.",
        "Refactored legacy monolithic modules into Node.js, React, and MongoDB microservices, improving load performance by 25%, alongside real-time Linux log routing controls."
      ],
      type: "work"
    },
    {
      id: "exp-3",
      year: "2020 - 2022",
      title: "Freelance Cyber Security & DevOps Consultant",
      companyOrInstitution: "Independent Contractor",
      location: "Remote",
      description: [
        "Delivered OWASP compliance assessments, remediation roadmaps, and secure AWS EC2 + GitHub Actions CI/CD pipelines for remote clients.",
        "Built custom Python security and network configuration auditing scripts to verify headers and deployment hardening."
      ],
      type: "work"
    },
    {
      id: "edu-1",
      year: "2020 - 2021",
      title: "Diploma in Computer Science",
      companyOrInstitution: "Technical Education Board",
      location: "India",
      description: [
        "Core focus on Algorithms, Data Structures, Operating Systems, and Computer Networking."
      ],
      type: "education"
    },
    {
      id: "edu-2",
      year: "2016 - 2019",
      title: "Bachelor of Commerce (B.Com)",
      companyOrInstitution: "Himachal Pradesh University (HPU)",
      location: "Shimla, India",
      description: [
        "Focused on Business Operations, Financial Accounting, and Systems Analytics."
      ],
      type: "education"
    }
  ],
  projects: [
    {
      name: "GT-OMNI",
      description: "Zero-dependency Python 3.12 AI command orchestrator with 22 specialized modes, 220 commands, deterministic conflict resolution, 7-gate verification, and adaptive CPU/CUDA/NPU execution.",
      url: "https://github.com/Mr-Gt-hash/GT-OMNI",
      language: "Python",
      isFork: false,
      featured: true,
      category: "AI & Automation"
    },
    {
      name: "GT-CyberAI",
      description: "Modular, GPU-ready defensive cybersecurity SOC copilot with RAG threat knowledge retrieval, offline phishing analyzer, defensive log triage, and branded PDF security reporting.",
      url: "https://github.com/Mr-Gt-hash/GT-CyberAI",
      language: "Python",
      isFork: false,
      featured: true,
      category: "Security & Misc"
    },
    {
      name: "RecruitOS",
      description: "AI-powered talent screening and resume intelligence platform built on Next.js 15, Prisma, Clerk, and Claude 3.5.",
      url: "https://github.com/Mr-Gt-hash/RecruitOS",
      liveUrl: "https://recruit-os-psi.vercel.app/",
      language: "TypeScript",
      isFork: false,
      featured: true,
      category: "Full-Stack"
    },
    {
      name: "Pc-control",
      description: "Zero-dependency Python + Win32 web cockpit and MCP stdio server to monitor and control a Windows PC (screen, mouse, keyboard, services, files, terminal, and mobile QR).",
      url: "https://github.com/Mr-Gt-hash/Pc-control",
      language: "Python",
      isFork: false,
      featured: true,
      category: "Infrastructure & Tools"
    },
    {
      name: "ai-router-orchestrator",
      description: "Interactive multi-agent architecture featuring a deterministic JSON-based AI Router and asynchronous Agent Orchestrator engineered for token cost efficiency and telemetry.",
      url: "https://github.com/Mr-Gt-hash/ai-router-orchestrator",
      language: "JavaScript",
      isFork: false,
      featured: true,
      category: "AI & Automation"
    },
    {
      name: "AIOS",
      description: "Artificial Intelligence Operating System automating end-to-end business workflows via n8n, FastAPI core, Supabase vector storage, and OmniRouter.",
      url: "https://github.com/Mr-Gt-hash/AIOS",
      language: "Python",
      isFork: false,
      featured: false,
      category: "AI & Automation"
    },
    {
      name: "ai-pdf-assistant",
      description: "Ground-up RAG assistant processing PDFs for Q&A, table extraction, and semantic search—built from scratch without heavy orchestration frameworks.",
      url: "https://github.com/Mr-Gt-hash/ai-pdf-assistant",
      language: "Python",
      isFork: false,
      featured: false,
      category: "AI & Automation"
    },
    {
      name: "gaurav-thakur-portfolio",
      description: "Dark-mode portfolio and printable CV for cybersecurity analysis and DevSecOps engineering.",
      url: "https://github.com/Mr-Gt-hash/gaurav-thakur-portfolio",
      liveUrl: "https://mr-gt-hash.github.io/gaurav-thakur-portfolio/",
      language: "HTML",
      isFork: false,
      featured: false,
      category: "Full-Stack"
    },
    {
      name: "worldmonitor",
      description: "Real-time global intelligence dashboard — AI-powered news aggregation, geopolitical monitoring, and infrastructure tracking.",
      url: "https://github.com/Mr-Gt-hash/worldmonitor",
      language: "TypeScript",
      stars: 1,
      isFork: true,
      forkedFrom: "koala73/worldmonitor",
      featured: false,
      category: "Full-Stack"
    },
    {
      name: "ruflo",
      description: "Agent meta-harness for deploying multi-player swarms, autonomous workflows, adaptive memory, and RAG tool bindings.",
      url: "https://github.com/Mr-Gt-hash/ruflo",
      language: "TypeScript",
      stars: 1,
      isFork: true,
      forkedFrom: "ruvnet/ruflo",
      featured: false,
      category: "AI & Automation"
    },
    {
      name: "youtube-automation",
      description: "Automated YouTube content pipeline — trend research, AI scripts, voiceover assembly, thumbnails, and video rendering.",
      url: "https://github.com/Mr-Gt-hash/youtube-automation",
      language: "Python",
      stars: 1,
      isFork: false,
      featured: false,
      category: "AI & Automation"
    },
    {
      name: "file_organizer",
      description: "Production-ready Python CLI tool organizing local directories by file extension with clean architecture, type hints, and unit tests.",
      url: "https://github.com/Mr-Gt-hash/file_organizer",
      language: "Python",
      isFork: false,
      featured: false,
      category: "Infrastructure & Tools"
    },
    {
      name: "devops-overview",
      description: "Single-page DevOps engineering playbook covering CI/CD, IaC, containers, Kubernetes, observability, and DevSecOps.",
      url: "https://github.com/Mr-Gt-hash/devops-overview",
      language: "HTML",
      isFork: false,
      featured: false,
      category: "Infrastructure & Tools"
    }
  ]
};
