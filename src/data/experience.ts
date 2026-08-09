/** portfolio-content.md § Experience */

export type ExperienceEntry = {
  company: string;
  position: string;
  period: string;
  description: string;
  skills: string[];
};

export const experienceIntro =
  "A timeline of my professional journey and the roles I've taken on.";

export const experience: ExperienceEntry[] = [
  {
    company: "Digichakra 360",
    position: "Web Developer",
    period: "Jan 2025 – Mar 2025",
    description:
      "Built responsive websites using Wix, WordPress, and React. Worked with designers to create clean, user-friendly interfaces across devices.",
    skills: [
      "React",
      "Wix",
      "WordPress",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "JavaScript",
    ],
  },
  {
    company: "Cognimuse",
    position: "Product Management Intern",
    period: "March 2024 – July 2024",
    description:
      "Assisted in product planning, feature definition, and cross-functional team coordination.",
    skills: ["Product Strategy", "User Research", "Roadmapping", "Agile"],
  },
  {
    company: "Cognimuse",
    position: "Machine Learning Intern",
    period: "Jan 2024 – Feb 2024",
    description:
      "Worked on developing and optimizing machine learning models for multimedia data analysis.",
    skills: ["Python", "TensorFlow", "Data Analysis", "Computer Vision"],
  },
];
