export const hero = {
  name: "Amit Kamble",
  headlineLead: "Amit Kamble",
  headlineGradient: "Building LLM, CV, and Agentic Systems.",
  subheadline:
    "Computer Science student at IIITDM Kancheepuram focused on GenAI, Machine Learning, Computer Vision, and scalable AI systems.",
  badge: "AI Engineer",
  location: "Chennai, India"
} as const;

export const about = {
  heading: "About Me",
  eyebrow: "Who I Am",
  paragraphs: [
    "I'm Amit Anil Kamble, a final year CS student specializing in AI at IIITDM Kancheepuram. I'm less interested in training models in isolation and more in shipping AI products that reason, retrieve, and act — owning the full lifecycle from data and model work to APIs, vector databases, and cloud deployment.",
    "I'm a curious, production-focused learner, currently going deeper on multi-agent systems and production-grade GenAI architectures, and looking to contribute to teams building real-world AI."
  ],
  stats: [
    { label: "Projects shipped", value: "8+" },
    { label: "Hackathon finish", value: "Top 2" },
    { label: "Focus areas", value: "GenAI · Agents · CV" }
  ]
} as const;

export const links = {
  github: "https://github.com/AmitAK1",
  linkedin: "https://linkedin.com/in/amit-kamble-b893b5214",
  resume: "/assets/amit-kamble-resume.pdf"
} as const;

export type Experience = {
  role: string;
  organization: string;
  period: string;
  highlights: readonly string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineering Intern",
    organization: "Precepi · AI Search & Backend Engineering · Remote",
    period: "Jun 2026 – Jul 2026",
    highlights: [
      "Designed and expanded replay-based evaluation pipelines using 40+ golden datasets to validate AI-search and retrieval quality across regional datasets and surface regressions before production releases.",
      "Investigated and resolved RAG retrieval failures by tracing query behavior and filter logic, then validating fixes across hybrid full-text and vector-search workflows.",
      "Contributed to AI-search backend infrastructure using Python, FastAPI, and PostgreSQL, developing replay-testing, search-evaluation, and deployment-validation workflows with GitHub Actions and Git."
    ]
  },
  {
    role: "AI Intern",
    organization: "AICTE–Shell–Edunet",
    period: "Jun 2025 – Jul 2025",
    highlights: [
      "Developed Scikit-Learn workflows for environmental data preprocessing, feature engineering, regression training, and evaluation.",
      "Automated regression-model validation and comparison using cross-validation and performance metrics."
    ]
  }
];

export type Project = {
  title: string;
  summary: string;
  tech: readonly string[];
  highlights: readonly string[];
  github: string;
  live?: string;
  status: string;
};

export const projects: Project[] = [
  {
    title: "AI Career Assistant",
    summary:
      "A WhatsApp-style AI agent, built for the Alumnx AI Labs FDE Talent Hunt, that answers knowledge-base questions with sources and matches resumes to live jobs through MCP.",
    tech: ["Python", "FastAPI", "Gemini API", "MCP", "React", "TypeScript", "SQLite", "Docker"],
    highlights: [
      "Tool-calling agent that cites only the sections it actually retrieved",
      "Hybrid search: embeddings and full-text search fused with RRF",
      "Resume-to-job ranking with reasons and skill gaps, checked in code",
      "Admin dashboard for feedback, sentiment, tokens, and cost"
    ],
    github: "https://github.com/AmitAK1/ai-career-assistant",
    live: "https://my-career-assistant.duckdns.org",
    status: "AI Agents"
  },
  {
    title: "SanitiSense AI",
    summary:
      "A civic platform where residents report sanitation issues, AI classifies and prioritizes them, and workers receive cleanup tasks.",
    tech: ["Next.js", "TypeScript", "Amazon Bedrock", "Rekognition", "RAG", "AWS Lambda"],
    highlights: [
      "Photo + voice reporting for low-literacy access",
      "AI classifies issue type and severity, and rejects unrelated photos",
      "RAG-based health-risk advisories for each ward"
    ],
    github: "https://github.com/AmitAK1/sanitisense-ai",
    live: "https://main.d18a1q87hofbl9.amplifyapp.com/",
    status: "Cloud & Civic AI"
  },
  {
    title: "Darukaa AI Environmental Scientist",
    summary:
      "A scientifically grounded, multi-metric RAG application built for the Darukaa.Earth Biodiversity Intelligence Challenge with RRF hybrid retrieval and schema-enforced causal reasoning.",
    tech: [
      "Python",
      "Streamlit",
      "Google Gemini API",
      "LanceDB",
      "Pydantic",
      "Tantivy (BM25)",
      "Sentence-Transformers"
    ],
    highlights: [
      "Deterministic Memory & Clarification Engine: Discrete Pydantic state tracking across multi-turn sessions with automatic intent-gating to halt LLM and ask follow-up questions if context is insufficient",
      "Hybrid RAG with RRF: Combines dense vector embeddings (LanceDB) and full-text lexical search (BM25) over 2,961 indexed FAO/IPCC document chunks",
      "Structured Causal Reasoning & Resilient Fallbacks: Rigid JSON output schema with directional impact metrics (📈/📉), exact page citations, and automatic multi-tier Gemini model fallback chain"
    ],
    github: "https://github.com/AmitAK1/darukaa-eco-scientist",
    live: "https://darukaa-eco-scientist-assignment.streamlit.app/",
    status: "RAG & Search"
  },
  {
    title: "Automated Bone Age Estimation",
    summary:
      "Deep learning model for pediatric bone age estimation with explainable AI visualizations.",
    tech: ["TensorFlow 2.x", "Xception", "OpenCV", "Grad-CAM"],
    highlights: [
      "Trained on 12,611 RSNA pediatric X-ray images",
      "R² score: 0.9169 and MAE: 9.04 months",
      "91.54% classification accuracy with Grad-CAM explainability"
    ],
    github:
      "https://github.com/AmitAK1/Automated-Bone-Age-Estimation-using-Deep-Learning",
    status: "Medical Computer Vision"
  }
] as const;

export type SkillGroup = {
  title: string;
  eyebrow: string;
  items: readonly string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Programming Languages",
    eyebrow: "Core coding stack",
    items: ["Python", "JavaScript", "TypeScript", "C++"]
  },
  {
    title: "AI & Machine Learning",
    eyebrow: "Model development",
    items: [
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
      "CNNs",
      "Random Forest",
      "NumPy",
      "Pandas",
      "SciPy",
      "Statsmodels",
      "OpenCV"
    ]
  },
  {
    title: "LLM & Search",
    eyebrow: "Retrieval and agents",
    items: [
      "LLMs",
      "RAG",
      "LangGraph",
      "Embeddings",
      "Semantic Search",
      "Hybrid Retrieval",
      "BM25",
      "RRF",
      "Search Evaluation",
      "Prompt Engineering"
    ]
  },
  {
    title: "Backend & Deployment",
    eyebrow: "APIs and delivery",
    items: ["FastAPI", "REST APIs", "Pydantic", "Node.js", "Docker", "GitHub Actions", "AWS Lambda", "Streamlit"]
  },
  {
    title: "Data, Cloud & Tools",
    eyebrow: "Working systems",
    items: [
      "SQL",
      "PostgreSQL",
      "pgvector",
      "LanceDB",
      "Pinecone",
      "Git",
      "GitHub",
      "AWS",
      "Amazon Bedrock",
      "Amazon Rekognition",
      "AWS Amplify",
      "Hugging Face"
    ]
  },
  {
    title: "Cybersecurity",
    eyebrow: "Security fundamentals",
    items: [
      "Penetration Testing",
      "Vulnerability Assessment",
      "Network Security Fundamentals",
      "Wireshark"
    ]
  }
] as const;

export const education = [
  {
    school: "IIITDM Kancheepuram",
    degree: "B.Tech CSE (AI Major)",
    years: "2023-2027"
  },
  {
    school: "Jawahar Navodaya Vidyalaya, Bundi (Dakshana Foundation)",
    degree: "CBSE, Rajasthan",
    years: "2021-2023",
    note: "Percentage: 84%"
  }
] as const;

export type Achievement = {
  title: string;
  details?: readonly string[];
};

export const achievements: Achievement[] = [
  {
    title: "Secured 2nd Place in the AI/ML Hackathon 2026 conducted by IIITDM Kancheepuram."
  },
  {
    title: "Technical Team Volunteer — ICPC Asia Regional Contest (Dec 2025).",
    details: [
      "Supported contest infrastructure and technical operations during ICPC Asia Regional Contest.",
      "Collaborated with organizing teams to ensure smooth execution of programming competition workflows."
    ]
  }
] as const;

export const contact = {
  email: "amit.ak0599@gmail.com"
} as const;
