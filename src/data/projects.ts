/**
 * portfolio-content.md § Featured Projects.
 *
 * Descriptions, highlights, technologies, categories and every URL are
 * reproduced exactly as supplied. No metrics, clients or outcomes have
 * been added.
 */

export const PROJECT_CATEGORIES = [
  "All",
  "ML",
  "Case Study",
  "Market Research",
  "Product Teardown",
  "Wireframes",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectLink = {
  label: string;
  href: string;
  kind: "demo" | "code" | "document";
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  technologies: string[];
  highlights?: string[];
  links: ProjectLink[];
  /** Rendered in the wide editorial slot rather than the grid. */
  featured?: boolean;
};

export const projectsIntro =
  "Here are some of my recent projects that showcase my skills and experience.";

export const projects: Project[] = [
  {
    id: "smart-queue-system",
    title: "Smart Queue System for High-Demand Event Booking",
    description:
      "Designed and implemented an intelligent queueing system to tackle the chaos of high-traffic ticket sales. The project significantly enhanced booking efficiency, ensured fairness through anti-bot and identity checks, and earned recognition for driving user retention.",
    category: "Case Study",
    technologies: [
      "Product Management",
      "System Design",
      "User Retention",
      "Anti-Bot Security",
      "High-Traffic Optimization",
    ],
    highlights: [
      "Reduced drop-offs during high-demand ticket sales by 35%",
      "Improved user satisfaction and trust with identity verification",
      "Awarded Top Fellow distinction for impactful solutions",
    ],
    links: [
      {
        label: "Read the case study",
        href: "https://assets.nextleap.app/submissions/NLBookMyShow-4749a972-3cdd-45b4-b98a-a5ed74579865.pdf",
        kind: "document",
      },
    ],
    featured: true,
  },
  {
    id: "sketch-to-image",
    title: "Sketch to Image Conversion",
    description:
      "An AI-powered tool that converts hand-drawn sketches into realistic images using deep learning techniques and generative adversarial networks.",
    category: "ML",
    technologies: ["Python", "TensorFlow", "GANs", "Computer Vision"],
    links: [
      {
        label: "Live demo",
        href: "https://sketch-to-image-demo.vercel.app",
        kind: "demo",
      },
      {
        label: "Source",
        href: "https://github.com/gauthamnholla/Sketch-to-Image-via-Neural-Network-",
        kind: "code",
      },
    ],
    featured: true,
  },
  {
    id: "face-recognition",
    title: "Face Recognition using ML",
    description:
      "A machine learning application that detects and recognizes faces in images and video streams with high accuracy using convolutional neural networks.",
    category: "ML",
    technologies: ["Python", "OpenCV", "TensorFlow", "Machine Learning"],
    links: [
      {
        label: "Live demo",
        href: "https://face-recognition-demo.vercel.app",
        kind: "demo",
      },
      {
        label: "Source",
        href: "https://github.com/gauthamnholla/Face_recogniation",
        kind: "code",
      },
    ],
  },
  {
    id: "indian-space-economy",
    title: "Indian Space Economy: Market Analysis & Opportunities",
    description:
      "An insightful analysis of India's emerging space economy, uncovering key trends, rising startups, investment surges, and a product proposal focused on satellite-powered disaster management solutions.",
    category: "Market Research",
    technologies: [
      "Market Research",
      "Satellite Applications",
      "Product Strategy",
      "Space Tech",
      "Disaster Management",
    ],
    highlights: [
      "Analyzed space economy projected to hit ₹35,200 Cr by 2033",
      "Identified key players like ISRO, Pixxel, Skyroot Aerospace",
      "Proposed disaster management product using satellite data",
    ],
    links: [
      {
        label: "Read the analysis",
        href: "https://assets.nextleap.app/submissions/IndianSpaceEconomy-41e90cda-c434-432c-95f4-11e2b2784910.pdf",
        kind: "document",
      },
    ],
  },
  {
    id: "rapido-referral-engine",
    title: "Rapido's Referral Engine: A Growth Ride",
    description:
      "A teardown of Rapido's 'Refer a Friend' feature, exploring how it drives user acquisition through incentives, seamless sharing, and contextual prompts.",
    category: "Product Teardown",
    technologies: [
      "Product Teardown",
      "Referral Program",
      "Growth Strategy",
      "User Acquisition",
      "Incentive Design",
    ],
    highlights: [
      "Identified key referral triggers and user journey gaps",
      "Proposed optimized reward structure for better conversion",
      "Suggested contextual placements to boost shares",
    ],
    links: [
      {
        label: "Read the teardown",
        href: "https://assets.nextleap.app/submissions/Rapido-503e3311-4cbe-44da-a94e-7508d1536296.pdf",
        kind: "document",
      },
    ],
  },
  {
    id: "discord-notifications",
    title: "Breaking Down Notifications on Discord",
    description:
      "A focused teardown of how Discord uses push and in-app notifications to keep users engaged, from server alerts to personalized mentions.",
    category: "Product Teardown",
    technologies: [
      "Product Teardown",
      "Notifications",
      "User Engagement",
      "UX",
      "Push Notifications",
    ],
    highlights: [
      "Analyzed notification types: push vs in-app",
      "Studied user intent behind mentions and alerts",
      "Explored how Discord balances engagement with control",
    ],
    links: [
      {
        label: "Read the teardown",
        href: "https://assets.nextleap.app/submissions/Discord-87bc25ca-31da-439e-a0e9-619912f59a27.pdf",
        kind: "document",
      },
    ],
  },
  {
    id: "google-pay-heuristics",
    title: "Analyzing UX for Google Pay Using Heuristics",
    description:
      "A detailed teardown of Google Pay's user experience through the lens of Nielsen's usability heuristics, highlighting what works well and what could be improved.",
    category: "Product Teardown",
    technologies: [
      "UX Review",
      "Heuristic Evaluation",
      "Fintech",
      "Google Pay",
      "Product Teardown",
    ],
    highlights: [
      "Used Nielsen's 10 usability heuristics to evaluate the app",
      "Identified clear system feedback and transaction visibility",
      "Highlighted missing shortcuts and error message clarity issues",
      "Noted areas where real-world language and financial jargon clash",
      "Assessed design consistency and aesthetic usability",
    ],
    links: [
      {
        label: "Read the teardown",
        href: "https://assets.nextleap.app/submissions/AnalyzingUserExperienceforGooglePay-ecd6707f-6c02-40e3-b22f-486c1bb8519c.pdf",
        kind: "document",
      },
    ],
  },
  {
    id: "ai-travel-planning-assistant",
    title: "AI Travel Planning Assistant",
    description:
      "Comprehensive wireframes for a travel planning assistant focusing on intuitive user experience and clean layout.",
    category: "Wireframes",
    technologies: ["Wireframing", "UX Design", "Information Architecture"],
    highlights: [
      "User flow optimization",
      "Information architecture",
      "Accessibility considerations",
    ],
    links: [
      {
        label: "View the wireframes",
        href: "https://assets.nextleap.app/submissions/ProductTeardown-BuildingWireframe-859a5510-940a-42f5-8028-2e1cab29a8ec.pdf",
        kind: "document",
      },
    ],
  },
];
