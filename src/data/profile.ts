export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLinks {
  github: string;
  kaggle: string;
  linkedin: string;
  scholar?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  subheadline: string;
  location: string;
  availability: string;
  email: string;
  cvUrl: string;
  siteUrl: string;
  aboutParagraphs: string[];
  education: {
    degree: string;
    institution: string;
    period: string;
    gpa?: string;
    focus: string;
  };
  social: SocialLinks;
  skillGroups: SkillGroup[];
}

export const profile: Profile = {
  name: "Muhammad Luthfi Zahran Elwino",
  shortName: "LZ",
  role: "Software Engineer, ML Practitioner & IT Educator",
  headline:
    "Building reliable software systems, applied NLP models, and digital learning environments.",
  subheadline:
    "Information Technology Education undergraduate, Laboratory Practicum Assistant, and Machine Learning practitioner focusing on NLP, Sentiment Analysis, Software Engineering, and EdTech.",
  location: "Indonesia",
  availability: "Open to Software Engineering, ML & EdTech Roles",
  email: "eluthfizahrano@gmail.com",
  cvUrl: "/cv.pdf",
  siteUrl: "https://your-portfolio.vercel.app",
  aboutParagraphs: [
    "I am an Information Technology Education (Pendidikan Teknologi Informasi) student passionate about bridging rigorous Machine Learning research, clean Software Engineering, and structured digital pedagogy. Alongside coursework in Natural Language Processing and sentiment analysis, I design interactive Learning Management Systems (Moodle) and informatics instructional packages.",
    "Through my experience as a Laboratory Practicum Assistant and Teaching Practicum (PLP) instructor, I mentor students in algorithms, touch typing, programming, and applied machine learning—producing lesson plans (RPP), student worksheets (LKPD), assessment rubrics, and reproducible lab modules.",
  ],
  education: {
    degree: "Information Technology Education (Pendidikan Teknologi Informasi)",
    institution: "Brawijaya University",
    period: "2022 — 2026",
    gpa: "3.72 / 4.00",
    focus:
      "Machine Learning, Natural Language Processing, Software Engineering & Digital Learning Environments",
  },
  social: {
    github: "https://github.com/luthfizahrane",
    kaggle: "https://www.kaggle.com/luthfize",
    linkedin: "https://www.linkedin.com/in/luthfizahrane",
    //scholar: "https://scholar.google.com/citations?user=YOUR_ID",
  },
  skillGroups: [
    {
      category: "Machine Learning & NLP",
      items: [
        "PyTorch",
        "Scikit-learn",
        "Hugging Face Transformers",
        "IndoBERT",
        "TF-IDF & Feature Engineering",
        "Sentiment Analysis",
        "Pandas & NumPy",
        "Model Evaluation & Error Analysis",
      ],
    },
    {
      category: "Software Engineering",
      items: [
        "TypeScript",
        "Next.js (App Router)",
        "React",
        "Python",
        "FastAPI",
        "Tailwind CSS",
        "PostgreSQL",
        "REST APIs",
      ],
    },
    {
      category: "Tooling & Reproducibility",
      items: [
        "Git & GitHub",
        "Kaggle Notebooks",
        "Docker",
        "Vercel",
        "Linux / Bash",
        "Weights & Biases",
      ],
    },
  ],
};
