export type PortfolioMode = "recruiter" | "developer";

export type Project = {
  title: string;
  shortTitle: string;
  category: "AI / GenAI" | "Machine Learning" | "Data Analytics" | "Data Engineering";
  status: string;
  year: string;
  accent: string;
  repo: string;
  recruiterSummary: string;
  developerSummary: string;
  impact: string;
  stack: string[];
  highlights: string[];
};

export const profile = {
  name: "Mousom Koley",
  title: "AI/ML & Python Software Engineer",
  secondary: "Data Analytics · Generative AI · Intelligent Applications",
  location: "Kolkata, West Bengal, India",
  phoneDisplay: "+91 76025 29076",
  phoneHref: "tel:+917602529076",
  email: "koleymousom098@gmail.com",
  github: "https://github.com/Mousam098",
  linkedin: "https://www.linkedin.com/in/mousom-koley",
  resume: "/resume/MOUSOM_OPTIMALRESUME.pdf",
  availability: "Open to entry-level AI/ML, Python and Data roles",
  preferredLocations: ["Kolkata", "Bengaluru", "Gurugram", "Noida", "Remote / Hybrid"],
};

export const roles = [
  "AI/ML Software Engineer",
  "Python Developer",
  "Generative AI Developer",
  "Data Analyst",
  "Machine Learning Engineer",
];

export const capabilityClusters = [
  {
    title: "AI & Machine Learning",
    description:
      "Machine-learning workflows, computer vision, GenAI API integration, model evaluation and Human-in-the-Loop data quality.",
    skills: ["scikit-learn", "Computer Vision", "GenAI APIs", "Model Evaluation", "Data Annotation", "LiDAR"],
  },
  {
    title: "Python Engineering",
    description:
      "Python-first application development using OOP, Flask, Streamlit, REST APIs, reusable modules and Git-based workflows.",
    skills: ["Python", "OOP", "Flask", "Streamlit", "REST APIs", "Git / GitHub"],
  },
  {
    title: "Analytics & BI",
    description:
      "EDA, dashboard engineering, KPI reporting, data cleaning and business insight generation across structured datasets.",
    skills: ["Pandas", "NumPy", "Power BI", "Excel", "Power Query", "DAX"],
  },
  {
    title: "Data & Cloud",
    description:
      "Relational database design, SQL analytics and foundational cloud deployment using AWS compute and storage services.",
    skills: ["MySQL", "Oracle SQL", "AWS EC2", "AWS S3", "Jupyter", "Google Colab"],
  },
];

export const skills = {
  "Core Languages": ["Python — Primary", "SQL", "Java — Basic", "HTML", "CSS", "C / C++ Foundations"],
  "AI / ML": [
    "Machine Learning",
    "Exploratory Data Analysis",
    "scikit-learn",
    "Computer Vision",
    "GenAI API Integration",
    "Prompt Engineering",
    "Data Annotation",
    "LiDAR Data Workflows",
  ],
  "Data & BI": ["Pandas", "NumPy", "Seaborn", "Matplotlib", "Power BI", "Excel", "Power Query", "DAX"],
  "Development": ["Python OOP", "Flask", "Streamlit", "REST APIs", "Git", "GitHub", "Debugging", "Documentation"],
  "Database & Cloud": ["MySQL", "Oracle SQL", "DBMS", "AWS EC2", "AWS S3", "Azure Fundamentals"],
  "Tools & Communication": [
    "Jupyter Notebook",
    "Google Colab",
    "VS Code",
    "Zed Editor",
    "Professional English Communication",
  ],
};

export const projects: Project[] = [
  {
    title: "SnapSolver — AI Academic Assistant",
    shortTitle: "SnapSolver",
    category: "AI / GenAI",
    status: "Final-year team project · Backend/API contribution",
    year: "2026",
    accent: "violet",
    repo: "https://github.com/Mousam098/SnapSolver_FinalYearProject",
    recruiterSummary:
      "An AI-powered mathematical problem solver that converts drawn or image-based questions into structured, step-by-step explanations.",
    developerSummary:
      "Interactive canvas and frontend workflow connected to Gemini-based analysis, LaTeX rendering, authentication and structured API responses.",
    impact:
      "Reduced the effort required to search and format academic solutions by creating a direct image-to-explanation workflow.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Gemini API", "MathJax", "JWT"],
    highlights: ["Interactive drawing canvas", "Gemini analysis", "LaTeX output", "Authentication", "Team delivery"],
  },
  {
    title: "CarbonX — Carbon Credit Trading Platform",
    shortTitle: "CarbonX",
    category: "Data Engineering",
    status: "Database-focused portfolio project",
    year: "2026",
    accent: "emerald",
    repo: "https://github.com/Mousam098/CarbonX-Carbon-Credit-Trading-Platform",
    recruiterSummary:
      "A sustainability trading platform that models verified projects, carbon-credit issuance, holdings, transactions, payments, audits and reporting.",
    developerSummary:
      "MySQL schema with SQL triggers and validation rules, connected to a Python/Streamlit interface for end-to-end transaction and audit workflows.",
    impact:
      "Demonstrates practical database integrity, workflow automation and reporting for a regulated sustainability use case.",
    stack: ["Python", "Streamlit", "MySQL", "SQL Triggers", "Relational Design", "Reporting"],
    highlights: ["10-table data model", "Automated trade rules", "Audit logs", "Payment validation", "Downloadable reports"],
  },
  {
    title: "Insurance EDA & Cost Prediction",
    shortTitle: "Insurance ML",
    category: "Machine Learning",
    status: "End-to-end ML workflow",
    year: "2026",
    accent: "cyan",
    repo: "https://github.com/Mousam098/Insurance-EDA-and-Cost-Prediction",
    recruiterSummary:
      "An exploratory analytics and regression project for understanding the factors that influence medical insurance charges.",
    developerSummary:
      "Data inspection, preprocessing, visual EDA, train/test splitting, linear regression and model evaluation using the Python data stack.",
    impact:
      "Shows the complete path from raw tabular data to interpretable insights and a baseline predictive model.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "scikit-learn"],
    highlights: ["Univariate and multivariate EDA", "Data preprocessing", "Linear regression", "Evaluation metrics"],
  },
  {
    title: "HR Attrition Analytics Dashboard",
    shortTitle: "HR Attrition",
    category: "Data Analytics",
    status: "Power BI business analytics",
    year: "2026",
    accent: "amber",
    repo: "https://github.com/Mousam098/HR-Attrition-Analytics-Dashboard",
    recruiterSummary:
      "An interactive HR dashboard that identifies attrition patterns across roles, age groups, overtime, satisfaction and departments.",
    developerSummary:
      "Power Query data preparation, data modelling and DAX measures over a public 1,470-row, 38-column HR dataset.",
    impact:
      "Transforms raw workforce data into retention-focused insights for HR planning and management decisions.",
    stack: ["Power BI", "Power Query", "DAX", "Excel", "Data Modelling", "KPI Design"],
    highlights: ["1,470 employee records", "Attrition KPIs", "Interactive slicers", "Risk analysis", "Business recommendations"],
  },
  {
    title: "PayPerform 360 — Payroll Analytics",
    shortTitle: "PayPerform 360",
    category: "Data Analytics",
    status: "Excel automation and dashboarding",
    year: "2026",
    accent: "rose",
    repo: "https://github.com/Mousam098/Employee-Performance-And-Payroll-Management-System",
    recruiterSummary:
      "An Excel-based workforce analytics system for performance, salary distribution, bonus allocation and total payroll monitoring.",
    developerSummary:
      "Structured raw and cleaned data layers, formulas, Pivot Tables, dashboard KPIs and VBA-assisted navigation and data-cleaning workflows.",
    impact:
      "Combines payroll and performance reporting into a single management dashboard for faster workforce analysis.",
    stack: ["Excel", "VBA", "Pivot Tables", "Data Cleaning", "KPI Reporting", "Dashboard Design"],
    highlights: ["100 employee records", "Five departments", "Bonus calculations", "VBA navigation", "Payroll KPIs"],
  },
  {
    title: "EcoSort AI — Waste Classification",
    shortTitle: "EcoSort AI",
    category: "Machine Learning",
    status: "Lightweight educational classifier",
    year: "2026",
    accent: "lime",
    repo: "https://github.com/Mousam098/Waste-Classification-AI--SIH",
    recruiterSummary:
      "A lightweight web application that classifies waste into biodegradable and non-biodegradable categories.",
    developerSummary:
      "Python 3.13-compatible Streamlit interface with lightweight feature extraction, a trainable JSON model and a built-in fallback model.",
    impact:
      "Demonstrates a practical, accessible classification workflow without requiring heavy compiled ML dependencies.",
    stack: ["Python", "Streamlit", "Image Features", "JSON Model", "Dataset Validation"],
    highlights: ["Upload-and-classify flow", "Trainable model", "Python 3.13 support", "Dataset structure", "Fallback inference"],
  },
  {
    title: "ISRO Craters & Boulders Detection",
    shortTitle: "ISRO Vision",
    category: "Machine Learning",
    status: "Computer-vision hackathon project",
    year: "2026",
    accent: "indigo",
    repo: "https://github.com/Mousam098/ISRO-Craters-and-Boulders-Detection-Project",
    recruiterSummary:
      "A planetary image-analysis project for detecting craters and boulders to support terrain understanding and landing-site analysis.",
    developerSummary:
      "Image preprocessing and feature-detection workflow using Python, OpenCV, NumPy, Matplotlib and a Streamlit demonstration interface.",
    impact:
      "Applies computer vision to convert complex planetary imagery into structured visual detections and object counts.",
    stack: ["Python", "OpenCV", "NumPy", "Matplotlib", "Streamlit", "Pillow"],
    highlights: ["Crater detection", "Boulder detection", "Object counts", "Image preprocessing", "Team lead experience"],
  },
];

export const credentials = {
  completed: [
    { name: "Microsoft Azure Cloud Fundamentals", issuer: "Microsoft Learning" },
    { name: "Power BI for Data Analytics", issuer: "Professional Training" },
    { name: "SQL for Data Analysis", issuer: "Professional Training" },
    { name: "Design Thinking", issuer: "Infosys Springboard" },
    { name: "Business Communication", issuer: "Infosys Springboard" },
    { name: "Time Management", issuer: "Infosys Springboard" },
  ],
  roadmap: [
    { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", status: "Learning roadmap" },
    { name: "Prompt Engineering for AI Models", issuer: "IBM SkillsBuild", status: "Learning roadmap" },
    { name: "OCI AI Foundations Associate", issuer: "Oracle University", status: "Planned credential" },
    { name: "OCI Foundations Associate", issuer: "Oracle University", status: "Planned credential" },
  ],
};

export const timeline = [
  {
    period: "2022 — 2026",
    title: "B.Tech in Information Technology",
    place: "Government College of Engineering & Leather Technology, Kolkata",
    detail: "Core foundations in software engineering, DBMS, operating systems, computer networks and applied AI/data projects.",
  },
  {
    period: "2026 — Ongoing",
    title: "Data Analytics & Machine Learning with GenAI",
    place: "Anudip Foundation — Centre of Excellence",
    detail:
      "Data annotation, LiDAR workflows, dataset validation, analytics, machine-learning preparation and Human-in-the-Loop quality review.",
  },
  {
    period: "Project Leadership",
    title: "Hackathons & Technical Community",
    place: "Smart India Hackathon · ISRO Hackathon · DevNexus · Kshitij IIT Kharagpur",
    detail: "Team coordination, project documentation, technical presentations and peer knowledge sharing.",
  },
];
