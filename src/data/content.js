const GH = 'https://github.com/surendra123-ops';

export const profile = {
  name: 'Surendra Yenika',
  role: 'Full Stack Developer with AI',
  tagline: 'Building intelligent full-stack products — MERN, cloud, and production-ready AI systems',
  email: 'surendrayenika@gmail.com',
  phone: '9000887252',
  location: 'Kottayam, India',
  github: 'https://github.com/surendra123-ops',
  linkedin: 'https://www.linkedin.com/in/surendrayenika/',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  headline: 'Full stack meets applied AI',
  bio: [
    'I am a Full Stack Developer with AI — a B.Tech Computer Science student at IIIT Kottayam who ships real products across the MERN stack, cloud, and LLM-powered workflows.',
    'From financial analytics platforms to RAG document systems and AI coursebook tools, I focus on secure APIs, polished React UIs, and deployable architectures on Render and AWS.',
    'Both of my production internships are complete. I am open to full-time roles and software engineering opportunities where I can grow as a versatile full-stack + AI engineer.',
  ],
  tags: ['Full Stack + AI/ML', 'MERN', 'RAG / LLM', 'Cloud & DevOps'],
};

export const heroStats = [
  { value: '8.07', label: 'CGPA · IIIT Kottayam' },
  { value: '8', label: 'Featured projects' },
  { value: '2', label: 'Completed internships' },
];

export const skills = [
  { name: 'JavaScript & React.js', level: 90 },
  { name: 'Node.js & Express.js', level: 88 },
  { name: 'AI / ML & LLM Applications', level: 86 },
  { name: 'Python & FastAPI', level: 85 },
  { name: 'LangChain, RAG & Vector Search', level: 84 },
  { name: 'PostgreSQL & MongoDB', level: 82 },
  { name: 'Docker, Kubernetes & AWS', level: 75 },
];

export const skillCategories = [
  { label: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript'] },
  { label: 'Frameworks & Libraries', items: ['Node.js', 'Express.js', 'React.js', 'Tailwind CSS', 'REST APIs', 'FastAPI'] },
  {
    label: 'AI / ML',
    items: [
      'Machine Learning basics',
      'LangChain',
      'RAG',
      'Prompt Engineering',
      'Multi-Agent Systems',
      'OCR (Tesseract)',
      'Embeddings',
      'Groq',
      'OpenAI',
    ],
  },
  { label: 'AI Tools & Libraries', items: ['Streamlit', 'LlamaIndex', 'LangChain-Groq', 'Tavily', 'Zod (structured output)'] },
  { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Qdrant', 'Supabase'] },
  { label: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'Kubernetes', 'AWS EC2', 'Render', 'VS Code'] },
  { label: 'Operating Systems', items: ['Linux', 'Windows'] },
];

export const skillTags = [
  'React', 'Node.js', 'Python', 'AI/ML', 'FastAPI', 'LangChain', 'RAG',
  'LLM', 'Groq', 'OpenAI', 'OCR', 'Embeddings', 'Multi-Agent',
  'PostgreSQL', 'MongoDB', 'Qdrant', 'Supabase', 'Docker', 'Kubernetes', 'AWS',
  'Socket.IO', 'JWT', 'Tailwind', 'Streamlit', 'Git',
];

export const projects = [
  {
    id: 'ai-notes',
    title: 'AI Notes',
    description:
      'SaaS note-taking app with rich text, Supabase auth & storage, file attachments, and Groq-powered AI draft enhancement. Deployed on Render.',
    tech: ['React', 'TypeScript', 'Supabase', 'Groq'],
    link: `${GH}/ai-notes`,
    liveDemo: 'https://ai-notes-0zwe.onrender.com',
    category: 'ai',
  },
  {
    id: 'trademilaan',
    title: 'trademilaan',
    description:
      'Production AI-powered market insights platform for traders — equity, options, and commodities research with a polished full-stack experience.',
    tech: ['React', 'Node.js', 'AI', 'FinTech'],
    link: 'https://trademilaan.in/',
    liveDemo: 'https://trademilaan.in/',
    githubOnly: false,
    category: 'web',
  },
  {
    id: 'nextdirect',
    title: 'NextDirect',
    description:
      'Full-stack JavaScript application with separate React frontend and Node.js backend — structured for scalable direct messaging workflows.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: `${GH}/nextdirect`,
    liveDemo: null,
    category: 'web',
  },
  {
    id: 'ragapplication',
    title: 'RAG Application',
    description:
      'Document Q&A with PDF ingestion, Qdrant vector storage, embeddings, and Streamlit UI — production-ready retrieval-augmented generation.',
    tech: ['Python', 'Qdrant', 'Streamlit', 'LLM'],
    link: `${GH}/ragapplication`,
    liveDemo: null,
    category: 'ai',
  },
  {
    id: 'invoice-reader',
    title: 'Invoice Reader',
    description:
      'AI invoice extractor using Tesseract OCR, Groq LLM, and LangChain — uploads images and returns structured JSON invoice data.',
    tech: ['Python', 'Streamlit', 'OCR', 'Groq'],
    link: `${GH}/Invoice_Reader`,
    liveDemo: 'https://inovicesreader.streamlit.app/',
    category: 'ai',
  },
  {
    id: 'research-mind',
    title: 'ResearchMind',
    description:
      'Multi-agent AI research system — web search, scraping, report writing, and critic review via LangChain, Groq, and Tavily.',
    tech: ['Python', 'LangChain', 'Streamlit', 'Groq'],
    link: `${GH}/multiagent_research_system`,
    liveDemo: 'https://multiagentresearchsystemgit-kndp9slvewlj5f4njdrwvr.streamlit.app/',
    category: 'ai',
  },
  {
    id: 'stockflow',
    title: 'StockFlow',
    description:
      'Multi-tenant inventory SaaS — JWT cookie auth, product CRUD, low-stock dashboard, org settings, search, and pagination on Render.',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT'],
    link: `${GH}/SaaS-Inventory-App-StockFlow-`,
    liveDemo: 'https://saas-inventory-app-stockflow.onrender.com',
    category: 'web',
  },
  {
    id: 'realtime-chat',
    title: 'Realtime ChatApp',
    description:
      'Real-time messaging with Socket.IO, JWT authentication, private & group chats, MongoDB persistence, and Docker deployment on Render.',
    tech: ['React', 'Socket.IO', 'Node.js', 'Docker'],
    link: `${GH}/RealtimeChatApp`,
    liveDemo: 'https://realtimechatapp-cxha.onrender.com',
    category: 'web',
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology in Computer Science',
    school: 'Indian Institute of Information Technology Kottayam',
    period: 'Nov 2022 — Present',
    location: 'Kottayam, India',
    details:
      'CGPA: 8.07. Coursework includes Data Structures and Algorithms, Object-Oriented Programming, and core computer science fundamentals.',
    cgpa: '8.07',
  },
];

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    company: 'OptionMate Research & Consulting Pvt. Ltd.',
    period: 'Dec 2024 — Apr 2025',
    location: null,
    bullets: [
      'Developed and maintained a production-level financial analytics platform focused on options trading insights.',
      'Built scalable backend APIs using Node.js and Express.js.',
      'Designed responsive frontend interfaces using React.js, Vite, and Tailwind CSS.',
      'Implemented authentication with JWT, Google OAuth, and secure refresh/access token flows.',
      'Optimized performance and resolved security issues across API handling, storage, and frontend.',
      'Collaborated in Agile teams with Git workflows, code reviews, and production deployments.',
    ],
  },
  {
    role: 'Full Stack Developer Intern (Remote)',
    company: 'QuickIntell',
    period: 'Jul 2025 — Nov 2025',
    location: 'Remote',
    bullets: [
      'Contributed to a SaaS product using the OpenSaaS.sh framework with insurance-related third-party API integrations.',
      'Integrated LangChain, OCR, and OpenAI models for invoice data extraction and JSON-based processing.',
      'Implemented backend services with Node.js, Express.js, PostgreSQL, and MongoDB.',
      'Built responsive frontend modules with React.js and Tailwind CSS.',
      'Developed and tested microservices using Mockoon for API testing workflows.',
    ],
  },
];

export const certifications = [
  {
    title: 'Frontend Developer (React)',
    issuer: 'Certification Program',
    period: 'Mar 2025',
    description:
      'Achieved certification by solving React coding challenges and DSA problems in JavaScript. Validated skills in React.js, state management (useState, useReducer, Context API).',
    link: null,
  },
];
