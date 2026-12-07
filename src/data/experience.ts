export interface WorkExperience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Internship" | "Part-Time" | "Bootcamp";
  highlights: string[];
  tags: string[];
  artifactUrl?: string;
}

export interface TeachingExperience {
  id: string;
  course: string;
  role: string;
  institution: string;
  period: string;
  cohortSize: string;
  description: string;
  topics: string[];
  materialUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  highlights: string[];
}

export interface OrganisationalExperience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: "Published" | "Preprint" | "Under Review" | "Technical Report" | "Research Study";
  abstract: string;
  tags: string[];
  paperUrl?: string;
  codeUrl?: string;
  doi?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category:
    | "Machine Learning"
    | "Software Engineering"
    | "Cloud & Data"
    | "Networking"
    | "Productivity";
  credentialUrl?: string;
}

export const workExperiences: WorkExperience[] = [
  {
    id: "work-nexgen",
    role: "Project Analyst",
    organization: "NexGen Consulting Bootcamp by shARE UB & DIKST UB",
    location: "Malang, Indonesia",
    period: "Oct 2026 — Present",
    type: "Bootcamp",
    highlights: [
      "Identified operational and financial issues in a real-world business case with clients using a structured analytical approach.",
      "Developed strategic recommendations based on cost analysis, revenue performance, operational efficiency, and business growth opportunities.",
      "Strengthened problem structuring, analytical thinking, business communication, and teamwork skills through bootcamp activities.",
    ],
    tags: ["Business Analysis", "Problem Structuring", "Cost & Revenue Analysis"],
  },
  {
    id: "work-brin",
    role: "AI Engineer Intern",
    organization: "National Research and Innovation Agency (BRIN) of Indonesia",
    location: "Bandung, Indonesia",
    period: "2025",
    type: "Internship",
    highlights: [
      "Designed and implemented a full-stack AI-driven system (Academic Script Extraction System using RAG and LLM) to support academic writing and research synthesis.",
      "Optimized LLM API costs through strategic prompting while ensuring system robustness and scalability.",
    ],
    tags: ["RAG", "LLM", "Full-Stack AI", "Prompt Optimization", "Python"],
  },
  {
    id: "work-tel-lab",
    role: "Student Employee — Technology Enhanced Learning Laboratory",
    organization: "Faculty of Computer Science (FILKOM), University of Brawijaya",
    location: "Malang, Indonesia",
    period: "Aug 2025 — Dec 2025",
    type: "Part-Time",
    highlights: [
      "Designed learning modules for developing Zep.US used in the Communication & Technology of Education course within the Information Technology Education major.",
    ],
    tags: ["EdTech", "Zep.US", "Instructional Design", "Learning Modules"],
    artifactUrl: "/teaching&edtech/1_Modul%20Zep%20US%20Full.pdf",
  },
];

export const teachingExperiences: TeachingExperience[] = [
  {
    id: "plp-informatics",
    course: "Informatics Teaching Practicum (PLP) — Algorithms & Touch Typing",
    role: "Student Teacher (PLP Instructor)",
    institution: "Partner School — Teaching Practicum Program (PLP)",
    period: "Oct 2025 — Dec 2025",
    cohortSize: "Informatics Class Sessions",
    description:
      "Planned, delivered, and evaluated classroom instruction for Informatics modules covering Algorithm Visualization and Touch Typing. Authored complete instructional packages including Lesson Plans (RPP), Teaching Materials (Bahan Ajar), Student Worksheets (LKPD), presentation decks, and assessment rubrics.",
    topics: [
      "Algorithm Visualization",
      "Touch Typing (Mengetik)",
      "Lesson Planning (RPP)",
      "Student Worksheets (LKPD)",
      "Rubric Assessment",
    ],
    materialUrl: "/projects/plp-informatics-instructional-package",
  },
  {
    id: "ta-comp-network",
    course: "Computer Network Practicum",
    role: "Practicum Assistant Coordinator",
    institution: "Faculty of Computer Science (FILKOM), University of Brawijaya",
    period: "Aug 2024 — Dec 2024 · Jun 2025 — Jul 2025",
    cohortSize: "44 students",
    description:
      "Taught networking fundamentals, protocol monitoring with Wireshark, and static routing with Cisco Packet Tracer. Coordinated with fellow class assistants on practicum modules and designed challenging midterm and final practicum assignments.",
    topics: [
      "Networking Fundamentals",
      "Wireshark",
      "Cisco Packet Tracer",
      "Static Routing",
      "Assignment Design",
    ],
  },
  {
    id: "ta-operating-system",
    course: "Computer Operating System Practicum",
    role: "Practicum Assistant Coordinator",
    institution: "Faculty of Computer Science (FILKOM), University of Brawijaya",
    period: "2024 — 2025",
    cohortSize: "33 students",
    description:
      "Taught Linux administration, virtual machines, and core operating system concepts. Coordinated practicum modules and grading workflows with class assistants and designed the midterm practicum assignment.",
    topics: [
      "Linux",
      "Virtual Machines",
      "Operating System Concepts",
      "Midterm Lab Design",
    ],
  },
  {
    id: "ta-basic-networking",
    course: "Basic Networking Practicum",
    role: "Practicum Assistant Coordinator",
    institution: "Faculty of Computer Science (FILKOM), University of Brawijaya",
    period: "Feb 2024 — Jun 2024",
    cohortSize: "108 students",
    description:
      "Taught networking fundamentals, protocol monitoring with Wireshark, and static routing with Cisco Packet Tracer across large undergraduate cohorts. Coordinated practicum modules across assistants and authored the final practicum assignment.",
    topics: [
      "Networking Fundamentals",
      "Wireshark",
      "Cisco Packet Tracer",
      "Static Routing",
      "Final Lab Design",
    ],
  },
];

export const educationHistory: EducationItem[] = [
  {
    id: "edu-master-ub",
    degree: "Master's Degree — Computer Science / Information Technology",
    institution: "University of Brawijaya",
    location: "Malang, Indonesia",
    period: "Aug 2025 — Present",
    gpa: "3.68 / 4.00",
    highlights: [
      "Performed multimodal analysis on the Food-101 dataset, integrating image–text fusion for improved food classification accuracy.",
      "Built predictive models for PM2.5 concentration using the Beijing Multisite Air Quality dataset, achieving robust performance across MAE, RMSE, and R² metrics.",
      "Architected a Smart Traffic Light system using Model-Based Systems Engineering (MBSE) with SysML—integrating hybrid sensors (cameras, radar, PIR, V2X/RSU), edge/cloud computing, dynamic timing control (<200 ms latency), emergency vehicle priority, safety interlocks, and manual overrides.",
    ],
  },
  {
    id: "edu-bachelor-ub",
    degree: "Bachelor's Degree — Information Technology Education",
    institution: "University of Brawijaya",
    location: "Malang, Indonesia",
    period: "Aug 2022 — Aug 2026",
    gpa: "3.72 / 4.00",
    highlights: [
      "Led the TELS college project for vocational IT learning, coordinating a cross-functional team to design functional application architecture aligned with business processes and user requirements.",
      "Conducted comparative analysis of machine learning models (Random Forest vs. SVM) on the Breast Cancer Wisconsin dataset, achieving 96.49% accuracy and balanced precision, recall, and F1-score.",
      "Developed Vanguard E-Commerce & Logistic Integration, a real-time full-stack platform using a hybrid Web Service architecture: SOAP (XML/WSDL) for shipping selection and receipt generation, plus JSON RESTful APIs for automated order tracking and product returns.",
    ],
  },
];

export const organisationalExperiences: OrganisationalExperience[] = [
  {
    id: "org-umar",
    role: "General Secretary II",
    organization: "UMAR (Unit Mahasiswa Masjid Raden Patah), University of Brawijaya",
    location: "Malang, Indonesia",
    period: "Jul 2024 — Jun 2025",
    highlights: [
      "Organized institutional documents and paperwork and maintained a structured filing system.",
      "Scheduled and coordinated organizational timelines.",
      "Supervised the public relations department.",
    ],
  },
  {
    id: "org-gebyar-ramadhan",
    role: "Vice Head of Sponsorship Division",
    organization: "Gebyar Ramadhan 1445 H",
    location: "Malang, Indonesia",
    period: "Jan 2024 — Apr 2024",
    highlights: [
      "Led sponsorship outreach and partnership acquisition for Gebyar Ramadhan events.",
      "Organized and managed the bazaar as one of the core event programs.",
    ],
  },
];

export const publications: Publication[] = [
  {
    id: "pub-mbg-sentiment-indobert",
    title:
      "Comparative Sentiment Analysis of Public Perception Toward MBG Program Organizers: Benchmarking IndoBERT and IndoBERTweet on BGN and SPPG Discourse (January–July 2026)",
    authors: "Muhammad Luthfi Zahran Elwino",
    venue: "NLP & Sentiment Analysis Research Study",
    year: "2026",
    status: "Research Study",
    abstract:
      "Benchmarked IndoBERT and domain-adapted IndoBERTweet to evaluate public sentiment toward MBG program organizers (BGN and SPPG) across Indonesian social media discourse from January to July 2026.",
    tags: ["NLP", "Sentiment Analysis", "IndoBERT", "IndoBERTweet"],
  },
  {
    id: "pub-brin-rag-extraction",
    title:
      "Academic Script Extraction System using RAG and LLM",
    authors: "Muhammad Luthfi Zahran Elwino",
    venue: "National Research and Innovation Agency (BRIN RI) — Internship Project",
    year: "2025",
    status: "Technical Report",
    abstract:
      "Full-stack AI-driven system leveraging Retrieval-Augmented Generation (RAG) and Large Language Models to extract structured insights, accelerate research synthesis, and optimize LLM API cost via strategic prompting.",
    tags: ["RAG", "LLM", "Information Extraction", "Full-Stack AI"],
  },
];

export const certifications: Certification[] = [
  {
    id: "cert-datacamp-sl",
    title: "Datacamp Certified Supervised Learning",
    issuer: "DataCamp",
    date: "2026",
    category: "Machine Learning",
  },
  {
    id: "cert-bnsp-swe",
    title: "Software Engineer Professional",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    date: "2026",
    category: "Software Engineering",
  },
  {
    id: "cert-ms-office",
    title: "Microsoft Office Desktop Application",
    issuer: "Trust Training Partners",
    date: "2025",
    category: "Productivity",
  },
  {
    id: "cert-dicoding-ds",
    title: "Dicoding Basic Data Science",
    issuer: "Dicoding Indonesia",
    date: "2025",
    category: "Machine Learning",
  },
  {
    id: "cert-dicoding-viz",
    title: "Dicoding Basic Visualization Data",
    issuer: "Dicoding Indonesia",
    date: "2025",
    category: "Cloud & Data",
  },
  {
    id: "cert-ccna-intro",
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "2024",
    category: "Networking",
  },
];
