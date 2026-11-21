export const profile = {
  name: 'Swayam Patel',
  role: 'Final-year CSE @ IIIT Pune',
  location: 'Surat, India',
  timezone: 'Asia/Kolkata',
  email: 'swayampatel2421@gmail.com',
  resume: 'https://drive.google.com/file/d/1zRIE0skYmzSSCyuaCWSfBfGx_s9WD0d_/view?usp=drive_link',
  github: 'https://github.com/Swayam8115',
  linkedin: 'https://www.linkedin.com/in/swayam-patel-4032a7297/',
  photo: '/mid-debug.jpg',
  photoAlt: 'A cat silhouetted against a laptop full of code, mid-debug',
};

// Internship completion certificates, shown on the experience cards and in achievements
const certificates = {
  suzlon: 'https://drive.google.com/file/d/1sBnK518wUMA7WPq75140fMYDPUlkvm3_/view?usp=sharing',
  justNowJobs: 'https://drive.google.com/file/d/1iPn_6JSGKOOaSckFPAFw2zo_2hRWHf7h/view?usp=sharing',
};

export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  period: string;
  points: { title: string; body: string }[];
  stack: string[];
  certificate?: string;
  /** Still in this role; shown with a live badge, and as "classified" until points are filled in */
  current?: boolean;
  /** One line about the work, shown on the "classified" card while points is empty */
  teaser?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: 'Cashfree Payments',
    role: 'Software Development Engineer Intern',
    period: 'Jul 2026 to Present',
    current: true,
    teaser: 'Currently working on backend and system architecture. Will share more soon.',
    points: [],
    stack: [],
  },
  {
    company: 'Suzlon Energy Ltd.',
    role: 'Gen AI Intern',
    location: 'Pune',
    period: 'Jun to Jul 2026',
    points: [
      {
        title: 'Use case discovery',
        body: "Conducting EDA on the company's financial records using Databricks and SQL to identify and scope high-impact Gen AI automation opportunities, enabling data-driven decision making across the department.",
      },
      {
        title: 'Finance domain AI solutioning',
        body: 'Scoping and prototyping Gen AI use cases for the finance function, delivering modular, production-ready pipelines on Databricks for efficient and scalable financial data processing.',
      },
    ],
    stack: ['Databricks', 'SQL', 'Python', 'Gen AI', 'EDA'],
    certificate: certificates.suzlon,
  },
  {
    company: 'JustNowJobs',
    role: 'Software Engineering Intern',
    location: 'Remote',
    period: 'Jun to Aug 2025',
    points: [
      {
        title: 'LangGraph & LangChain integration',
        body: 'Developed AI-driven backend services using Retrieval-Augmented Generation (RAG), LangChain, and LangGraph to power a smart and scalable talent-opportunity matching platform.',
      },
      {
        title: 'Python backend development',
        body: 'Built scalable backend services in Python to support platform growth, focusing on performance optimization and clean architecture.',
      },
      {
        title: 'Distributed task management',
        body: 'Improved backend architecture with Celery + Redis for scalable task queues, efficient data flow, and modular, well-documented code.',
      },
    ],
    stack: ['Python', 'LangChain', 'LangGraph', 'RAG', 'Celery', 'Redis'],
    certificate: certificates.justNowJobs,
  },
];

/** Each inner array is one column of the pipeline diagram; multiple nodes fan out. */
export type Pipeline = string[][];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  github: string;
  demo?: string;
  pipeline?: Pipeline;
};

export const projects: Project[] = [
  {
    title: 'Sanjaya-AI',
    subtitle: 'Multi-agent research & reporting platform',
    description:
      'An agent-based GenAI platform that automates cross-domain research across clinical trials, sales data, patents, internal knowledge and the web, then turns it into decision-ready reports.',
    highlights: [
      'Multi-Agent Intelligence Architecture: Designed a master-agent orchestration system that dynamically routes user queries to specialized agents for clinical trials, sales insights, patents, internal documents, and web intelligence',
      'GenAI-Powered Reasoning & Synthesis: Leveraged Gemini 2.5 Flash via the OpenAI SDK for intelligent query understanding, agent selection, structured output generation, and insight synthesis',
      'Automated Report Generation: Implemented end-to-end PDF report generation using ReportLab with structured tables, charts, and summaries, enabling one-click access to decision-ready reports',
      'Cross-Source Data Integration: Integrated Supabase for structured sales data, public APIs for clinical trials, internal document parsing, and real-time web intelligence into a unified analysis pipeline',
      'Scalable & Modular Backend Design: Built with a clean, extensible backend architecture where new agents, data sources, or analysis modules can be added without impacting existing workflows',
      'Modern Frontend Experience: Developed a responsive user interface using React.js, Vite, TypeScript, and TailwindCSS for seamless query input and report access',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Gemini 2.5 Flash', 'React', 'TypeScript', 'Supabase', 'ReportLab'],
    github: 'https://github.com/Swayam8115/Sanjaya-AI',
    demo: 'https://youtu.be/eXlGkw-12rA',
    pipeline: [['query'], ['master agent'], ['trials', 'sales', 'patents', 'docs', 'web'], ['report.pdf']],
  },
  {
    title: 'ArthSaathi',
    subtitle: 'WhatsApp-first agentic AI for financial literacy',
    description:
      'A conversational AI that helps low-income users across India manage money over WhatsApp. It takes voice or text in 7 Indian languages and gives real-time risk alerts and personalised guidance.',
    highlights: [
      'Multilingual Voice & Text Understanding: Accepts audio and text messages in Hindi, Marathi, Kannada, Tamil, Telugu, Bengali, and English. Transcribes voice using Sarvam AI (saarika:v2) and translates to English for unified processing',
      '5-Agent LangGraph Pipeline: Orchestrates Language, Profile, Pattern, Nudge, and Output agents in a stateful pipeline with interrupt routing for high-risk scenarios, enabling context-aware multi-turn conversations per user',
      'AI-Driven Financial Profiling: Leverages Gemini 2.5 Flash to extract financial events (income, expense, loan, savings) from natural language and infer user personas (salaried, gig, farmer, freelancer) for personalised analysis',
      'Real-Time Risk Detection: Rule-based and semantic checks identify predatory loans, distress signals, overspending, and high debt ratios, triggering urgent protective nudges before users make harmful financial decisions',
      "Seekho Micro-Lessons & Nudges: Delivers bite-sized financial literacy lessons tied to users' actual numbers, covering emergency funds, SIPs, government schemes, and debt management",
      'Scheduled Proactive Outreach: Celery + Redis beat scheduler sends weekly check-ins to inactive users and monthly farmer-specific reminders about Kisan Credit Card, PM-KISAN, and PMFBY crop insurance',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Gemini 2.5 Flash', 'Sarvam AI', 'pgvector', 'Redis', 'Celery', 'WhatsApp API'],
    github: 'https://github.com/Swayam8115/ArthSaathi',
    pipeline: [['whatsapp'], ['language'], ['profile'], ['pattern'], ['nudge'], ['reply']],
  },
  {
    title: 'GUARDIAN',
    subtitle: 'AI-powered FIR analysis & crime mapping',
    description:
      'Processes FIR records, extracts structured information with Generative AI, and surfaces geospatial crime insights on an interactive map for better situational awareness.',
    highlights: [
      'FIR Data Extraction & Structuring: Automated extraction of key FIR details such as crime categories, incident summaries, and locations using Gemini 2.5 Pro',
      'AI-Driven Crime Classification & Summarization: Classifies crimes, generates concise incident summaries, and normalizes FIR data for consistent downstream analysis',
      'Interactive Crime Map Visualization: Map-based visualization of FIR locations on Google Maps, MapMyIndia and OpenStreetMap, with clustering and intelligent marker offsetting to handle overlapping incidents',
      'Backend API & Secure Data Storage: FastAPI backend integrated with Supabase (PostgreSQL) for reliable, scalable, and secure FIR data storage and retrieval',
      'Scalable & Modular Architecture: Designed for extensibility: heatmaps, time-based crime analysis, and real-time crime reporting',
    ],
    stack: ['Python', 'FastAPI', 'Gemini 2.5 Pro', 'Google Maps', 'MapMyIndia', 'Supabase', 'OpenStreetMap'],
    github: 'https://github.com/Swayam8115/guardian',
    pipeline: [['FIR'], ['extract'], ['classify', 'summarize', 'geocode'], ['map']],
  },
  {
    title: 'CVAlign',
    subtitle: 'RAG-based CV evaluation platform',
    description:
      'Matches CVs against job descriptions with a RAG pipeline and returns structured, ATS-style evaluation insights.',
    highlights: [
      'RAG Pipeline & GenAI: Built using LangChain, Groq (LLM), and Google GenAI embeddings for accurate relevance matching',
      'Frontend & Visualization: React.js and Tailwind CSS with Recharts-powered dashboards',
      'Role-Based Access Control: FastAPI-based RBAC for secure multi-user access management',
      'LLM-Driven Evaluation: Prompt engineering for structured ATS insights and feedback',
      'Scalable Document Handling: MongoDB + Cloudinary API integration',
    ],
    stack: ['Python', 'LangChain', 'Groq', 'FastAPI', 'React', 'MongoDB', 'Cloudinary'],
    github: 'https://github.com/Swayam8115/CV_Align',
    pipeline: [['cv', 'job'], ['embed'], ['retrieve'], ['llm'], ['score']],
  },
  {
    title: 'InstEd',
    subtitle: 'Real-time ed-tech doubt solving',
    description:
      'A doubt-solving platform with live collaboration, personalised recommendations and a smooth end-to-end experience.',
    highlights: [
      'Full-Stack Development: Node.js, Express.js, MongoDB backend with React.js frontend',
      'Recommender System: Collaborative Filtering for personalized doubt suggestions',
      'Real-Time Communication: WebSocket-based bi-directional communication for live interactions',
      'Secure Authentication: Google OAuth and OTP-based login integration',
      'Cloud Storage: Cloudinary APIs for efficient doubt content management',
    ],
    stack: ['Node.js', 'Express', 'React', 'MongoDB', 'WebSocket', 'OAuth'],
    github: 'https://github.com/Swayam8115/InstEd',
  },
  {
    title: 'FloorPlanner',
    subtitle: 'Overlap-free room layout system',
    description: 'A Java CLI for precise floor-plan design with real-time collision detection and plain-text persistence.',
    highlights: [
      'Geometric Collision Handling: Real-time bounding box detection for spatial accuracy',
      'Room Serialization: Plain-text file system for cross-platform layout portability',
      'Efficient Management: OOP principles with Java Collections Framework optimization',
    ],
    stack: ['Java', 'OOP', 'Collections', 'File I/O'],
    github: 'https://github.com/Swayam8115/FloorPlanner',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL'] },
  { group: 'Frameworks', items: ['Node.js', 'React.js', 'Express.js', 'FastAPI', 'LangChain', 'LangGraph'] },
  { group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL'] },
  { group: 'DevOps & Tools', items: ['Docker', 'Git', 'GitHub'] },
];

export const expertise: { title: string; body: string }[] = [
  { title: 'Gen-AI Development', body: 'RAG, LLM integration, prompt engineering' },
  { title: 'Full-Stack Development', body: 'End-to-end application development' },
  {
    title: 'Backend & Scalable Systems',
    body: 'Backend services, scalable system architecture and performance optimization',
  },
];

export const achievements: { title: string; body: string; link?: string }[] = [
  {
    title: 'Rank 12 in OPTIGO Coding Contest',
    body: 'Inter-IIIT coding contest hosted by CODAME, IIIT Bhopal.',
  },
  {
    title: 'Recognition from IIT Guwahati',
    body: 'Official certificate for consistent technical contribution to CVAlign.',
    link: 'https://drive.google.com/file/d/1ZrJN9vZV0oKhWeuzyGFFYIt0RWSfnjb4/view',
  },
  {
    title: 'Suzlon Energy internship certificate',
    body: 'Certificate for completing the Gen AI internship.',
    link: certificates.suzlon,
  },
  {
    title: 'JustNowJobs internship certificate',
    body: 'Certificate for completing the Software Engineering internship.',
    link: certificates.justNowJobs,
  },
];

export const leadership: { role: string; org: string; body: string }[] = [
  {
    role: 'Club Head',
    org: 'Abhinay, the Dramatics Club',
    body: 'Scripted and directed multiple stage performances with a focus on character design.',
  },
  {
    role: 'PR & Marketing Associate',
    org: 'QuantNum, the Mathematics Club',
    body: 'Promoted club events and supported planning, boosting engagement across the city.',
  },
  {
    role: 'Marketing Associate',
    org: 'E-Cell, the Entrepreneurship Club',
    body: 'Hosted startup sessions and expanded outreach to foster entrepreneurship on campus.',
  },
];
