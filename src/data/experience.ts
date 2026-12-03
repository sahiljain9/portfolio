export interface ExperienceRecord {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  category: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export const experience: ExperienceRecord[] = [
  {
    id: "data-science",
    role: "Data Science Intern",
    company: "",
    location: "India",
    period: "",
    category: "Technical",
    description:
      "Practical experience working with structured datasets, data validation and analytical problem solving.",
    responsibilities: [
      "Worked with structured datasets and SQL queries",
      "Supported data cleaning and validation",
      "Identified data inconsistencies",
      "Applied analytical and debugging techniques",
    ],
    skills: [
      "Python",
      "SQL",
      "Data Validation",
      "Data Analysis",
      "Debugging",
    ],
  },
  {
    id: "independent",
    role: "Independent Engineering Projects",
    company: "Personal Portfolio",
    location: "Ireland",
    period: "Ongoing",
    category: "Projects",
    description:
      "Developing practical software and artificial intelligence projects to strengthen engineering, research and software quality skills.",
    responsibilities: [
      "Developing frontend and backend applications",
      "Designing relational database systems",
      "Implementing authentication and API security",
      "Writing automated software and SQL tests",
      "Working with Git and CI/CD workflows",
      "Experimenting with machine learning models",
    ],
    skills: [
      "Python",
      "React",
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "GitHub Actions",
      "Software Testing",
    ],
  },
  {
    id: "aramark",
    role: "Hospitality Operations",
    company: "Aramark — Guinness Storehouse",
    location: "Dublin, Ireland",
    period: "February 2026 – Present",
    category: "Professional",
    description:
      "Professional experience in a high-volume hospitality environment, developing operational efficiency, quality awareness, process discipline and collaborative problem-solving skills.",
    responsibilities: [
      "Supporting operational workflow coordination and task prioritisation",
      "Maintaining quality and adherence to operational standards",
      "Collaborating with cross-functional teams to support daily operations",
      "Maintaining process consistency and operational efficiency",
      "Applying real-time problem-solving in a fast-paced environment",
      "Following workplace health and safety compliance procedures",
      "Managing time-sensitive responsibilities with accuracy and attention to detail",
    ],
    skills: [
      "Quality Assurance",
      "Process Management",
      "Operational Efficiency",
      "Problem Solving",
      "Team Collaboration",
      "Time Management",
      "Compliance",
      "Adaptability",
      "Attention to Detail",
    ],
  },
];

export const professionalStrengths = [
  {
    title: "Problem solving",
    description:
      "Breaking complex problems into manageable and practical steps.",
  },
  {
    title: "Engineering mindset",
    description:
      "Focusing on maintainability, reliability and continuous improvement.",
  },
  {
    title: "Quality awareness",
    description:
      "Using testing, validation and debugging to improve software quality.",
  },
  {
    title: "Continuous learning",
    description:
      "Developing new technical skills through research and practical projects.",
  },
];
