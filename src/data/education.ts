/** portfolio-content.md § Education */

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
};

export const education: EducationEntry[] = [
  {
    institution: "NMAM Institute of Technology",
    degree: "Bachelor of Engineering in Computer Science",
    period: "Dec 2021 – June 2024",
    location: "Nitte, Karnataka",
    description:
      "Completed engineering degree with focus on computer science fundamentals, data structures, algorithms, and software development.",
  },
  {
    institution: "PA Polytechnic",
    degree: "Diploma in Computer Science",
    period: "Jun 2018 – Nov 2021",
    location: "Mangalore, Karnataka",
    description:
      "Gained foundational knowledge in computer science, programming, and system architecture.",
  },
];
