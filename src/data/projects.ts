export interface Project {
  id: string;
  title: string;
  category: string;
  status: string;
  icon: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  architecture: string[];
  improvements: string[];
  github: string;
  demo: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "fake-office",
    title: "Fake Office",
    category: "Full Stack",
    status: "In development",
    icon: "code",
    description:
      "A simulated software engineering workplace designed to help aspiring developers experience real-world development workflows.",
    problem:
      "Traditional coding practice platforms teach programming but often provide limited exposure to professional engineering workflows.",
    solution:
      "A learning platform designed around simulated workplace tasks, development workflows and practical software engineering exercises.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "GitHub",
    ],
    features: [
      "Modular frontend and backend architecture",
      "Authentication and account security",
      "Email verification and password reset",
      "API rate limiting",
      "Automated backend testing",
      "Ticket management interface",
    ],
    architecture: [
      "Next.js Frontend",
      "FastAPI REST API",
      "Service Layer",
      "SQLAlchemy",
      "PostgreSQL",
    ],
    improvements: [
      "Complete simulated ticket workflows",
      "GitHub repository integration",
      "AI-assisted code review",
      "Learning paths and progress tracking",
    ],
    github: "https://github.com/sahiljain9/fake-office",
    demo: "https://fakeoffice.dev",
    image: "",
  },

  {
    id: "database-engineering",
    title: "Enterprise Database Engineering",
    category: "Database",
    status: "Portfolio project",
    icon: "database",
    description:
      "A structured PostgreSQL database project covering human resources, finance and business operations.",
    problem:
      "Business data requires consistent organisation, validation, security and reliable relational database structures.",
    solution:
      "A modular PostgreSQL database with dedicated schemas, reusable SQL scripts, automated tests and CI/CD workflows.",
    technologies: [
      "PostgreSQL",
      "SQL",
      "Git",
      "GitHub Actions",
      "React",
    ],
    features: [
      "HR, finance and operations schemas",
      "Relational database design",
      "Primary and foreign key constraints",
      "SQL joins, CTEs and aggregations",
      "Automated SQL validation tests",
      "GitHub Actions CI/CD workflows",
    ],
    architecture: [
      "SQL Schema Scripts",
      "PostgreSQL Database",
      "Business Queries",
      "Automated SQL Tests",
      "CI/CD Validation",
    ],
    improvements: [
      "Advanced query performance analysis",
      "Expanded business reporting",
      "Additional security and integration tests",
    ],
    github: "",
    demo: "https://sahiljain9.github.io/company_DB_engineering/",
    image: "",
  },

  {
    id: "ai-dubbing",
    title: "Universal AI Dubbing Engine",
    category: "Artificial Intelligence",
    status: "Prototype",
    icon: "audio",
    description:
      "An AI-powered video processing prototype for audio extraction and multilingual speech transcription.",
    problem:
      "Language barriers limit access to video content, while traditional dubbing can require significant manual effort.",
    solution:
      "A modular AI backend designed to process video, extract audio and generate speech transcripts as the foundation for automated dubbing.",
    technologies: [
      "Python",
      "FastAPI",
      "Faster Whisper",
      "FFmpeg",
      "PyAV",
      "SoundFile",
    ],
    features: [
      "Video upload API",
      "Audio extraction",
      "Speech-to-text transcription",
      "Language detection",
      "Structured transcription output",
      "Modular processing endpoints",
    ],
    architecture: [
      "Video Upload",
      "FastAPI Backend",
      "FFmpeg Audio Extraction",
      "Whisper Transcription",
      "Structured Output",
    ],
    improvements: [
      "Multilingual translation",
      "Text-to-speech synthesis",
      "Voice synchronisation",
      "Complete dubbed video generation",
    ],
    github: "https://github.com/sahiljain9/universal-ai-dubbing",
    demo: "",
    image: "",
  },

  {
    id: "arihant-agro",
    title: "Arihant Agro",
    category: "Full Stack",
    status: "Application",
    icon: "shop",
    description:
      "A bilingual agricultural commerce application with product management, inventory and customer ordering.",
    problem:
      "Small agricultural retailers need accessible digital tools to manage products, inventory and customer orders.",
    solution:
      "A responsive commerce application with customer-facing product listings and an administrative management interface.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    features: [
      "English and Hindi product information",
      "Product catalogue",
      "Shopping cart",
      "Administrative authentication",
      "Product management",
      "Image storage",
      "Customer order placement",
    ],
    architecture: [
      "Customer and Admin Interfaces",
      "React Application",
      "Supabase API",
      "Authentication and Storage",
      "PostgreSQL Database",
    ],
    improvements: [
      "Expanded accounting workflows",
      "Invoice generation",
      "Supplier management",
      "Advanced inventory reporting",
    ],
    github: "",
    demo: "https://arihantagro.cc",
    image: "",
  },

  {
    id: "hate-speech-detection",
    title: "Conversation-Aware Hate Speech Detection",
    category: "Research",
    status: "Research in progress",
    icon: "brain",
    description:
      "MSc research investigating conversational context in machine learning and deep learning approaches to hate speech detection.",
    problem:
      "Reply-only classification may fail to distinguish between endorsing, condemning and neutrally discussing harmful content.",
    solution:
      "Investigate whether conversational context improves classification through comparative evaluation of machine learning and deep learning models.",
    technologies: [
      "Python",
      "NLP",
      "Scikit-learn",
      "PyTorch",
      "Transformers",
      "Machine Learning",
    ],
    features: [
      "Research problem definition",
      "Literature review",
      "Conversation-aware classification design",
      "Comparative model evaluation planning",
    ],
    architecture: [
      "Conversation Dataset",
      "Text Preprocessing",
      "Context Representation",
      "Classification Models",
      "Performance Evaluation",
    ],
    improvements: [
      "Complete comparative experiments",
      "Evaluate context-aware performance",
      "Analyse classification errors",
      "Build a research demonstration interface",
    ],
    github: "",
    demo: "",
    image: "",
  },

  {
    id: "ai-image-detection",
    title: "AI vs Real Image Classification",
    category: "Artificial Intelligence",
    status: "Academic project",
    icon: "scan",
    description:
      "A computer vision project exploring deep learning approaches to distinguish AI-generated images from real images.",
    problem:
      "The increasing realism of AI-generated imagery makes visual authenticity classification more challenging.",
    solution:
      "Train and compare convolutional neural network and transfer learning approaches using labelled image data.",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "MobileNetV2",
      "ResNet50",
    ],
    features: [
      "Image dataset preprocessing",
      "Binary image classification",
      "Convolutional neural network training",
      "Transfer learning experiments",
      "Comparative model evaluation",
    ],
    architecture: [
      "Image Dataset",
      "Image Preprocessing",
      "CNN and Transfer Learning",
      "Binary Classification",
      "Model Evaluation",
    ],
    improvements: [
      "Evaluate generalisation on unseen generators",
      "Improve model explainability",
      "Build an interactive inference interface",
    ],
    github: "",
    demo: "",
    image: "",
  },
];

export const projectCategories = [
  "All Projects",
  "Artificial Intelligence",
  "Full Stack",
  "Database",
  "Research",
];
