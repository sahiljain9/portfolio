export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  description: string;
  modules: string[];
  highlights: string[];
}

export const education: EducationRecord[] = [
  {
    id: "masters",
    degree: "MSc Artificial Intelligence",
    institution: "Dublin Business School",
    location: "Dublin, Ireland",
    period: "January 2026 – January 2027 (Expected)",
    status: "In progress",
    description:
      "Postgraduate study focused on artificial intelligence, machine learning, intelligent systems and applied research.",
    modules: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Graph Learning",
      "Supervised Classification",
      "Applied Research Methods",
    ],
    highlights: [
      "Comparative machine learning experiments",
      "Deep learning image classification",
      "Graph-based data analysis",
      "Conversation-aware hate speech research",
    ],
  },
  {
    id: "bachelors",
    degree: "B.Tech Artificial Intelligence & Data Science",
    institution: "",
    location: "India",
    period: "",
    status: "Completed",
    description:
      "Undergraduate engineering education providing a foundation in artificial intelligence, data science, programming and computational problem solving.",
    modules: [
      "Artificial Intelligence",
      "Data Science",
      "Programming",
      "Database Systems",
      "Machine Learning",
      "Data Analysis",
    ],
    highlights: [
      "Engineering and computational foundations",
      "Practical programming experience",
      "Data-driven problem solving",
    ],
  },
];

export const academicProjects = [
  {
    title: "AI vs Real Image Classification",
    category: "Deep Learning",
    description:
      "Comparative experiments using CNNs and transfer learning models for image authenticity classification.",
    technologies: ["CNN", "MobileNetV2", "ResNet50"],
    route: "/projects/ai-image-detection",
  },
  {
    title: "Diabetes Prediction",
    category: "Supervised Learning",
    description:
      "Classification experiments involving data preprocessing, class balancing and model evaluation.",
    technologies: ["Python", "SMOTE", "Scikit-learn"],
    route: "",
  },
  {
    title: "Blog Gender Classification",
    category: "Natural Language Processing",
    description:
      "Text classification experiments comparing traditional text representations and transformer embeddings.",
    technologies: ["TF-IDF", "BERT", "SVM"],
    route: "",
  },
  {
    title: "Graph Data Analysis",
    category: "Graph Learning",
    description:
      "Analysis of graph structures, relationships and network centrality measures.",
    technologies: ["Graph Theory", "Network Analysis"],
    route: "",
  },
];
