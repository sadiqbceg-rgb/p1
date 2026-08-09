/**
 * Site-level content and links.
 *
 * Every string here is taken from design/portfolio-content.md.
 * Nothing is invented — if a value is not in that file it is either
 * omitted or driven by an environment variable (see `resumeUrl`).
 */

export const site = {
  name: "Gautham N Holla",
  title: "Gautham N Holla — Portfolio",
  description: "ML Engineer & Product Manager Portfolio",

  /** Hero */
  availability: "Available for work",
  role: "CS Graduate | Exploring Tech, Product & Problem-Solving",
  intro:
    "I build intelligent systems and user-centric products that solve real-world problems using machine learning and product thinking.",

  /** Footer */
  professionalTitle: "ML Engineer | Product Manager | Developer",
  copyright: "© Gautham N Holla. All rights reserved.",

  /** Contact */
  email: "gauthamnholla@gmail.com",

  /**
   * portfolio-content.md records that a Google Drive resume link was
   * configured in the original project, but not the URL itself. It is
   * read from the environment so no address is fabricated here; while
   * unset, every "Resume" affordance is omitted rather than shown broken.
   *
   * Set NEXT_PUBLIC_RESUME_URL in .env.local (see .env.example).
   */
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL ?? "",

  /**
   * Canonical origin. Used for metadata, sitemap and robots. Falls back
   * to a relative-safe placeholder when unset so builds never break.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
} as const;

export type SocialLink = {
  label: string;
  href: string;
  /** Shown in the footer's compact link row. */
  inFooter?: boolean;
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/gauthamnholla",
    inFooter: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gauthamnholla/",
    inFooter: true,
  },
  {
    label: "Twitter",
    href: "https://x.com/GauthamHolla",
    inFooter: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/eagleheart_14/",
  },
];

/** Additional portfolio links (portfolio-content.md § Additional Portfolio Links) */
export const portfolioLinks = {
  github: {
    label: "View All Projects on GitHub",
    href: "https://github.com/gauthamnholla",
  },
  product: {
    label: "View My Product Portfolio",
    href: "https://nextleap.app/portfolio/gautham-n-holla-rd4n",
  },
} as const;

export const contactCopy = {
  heading: "Get in Touch",
  body: "I'm currently available for freelance work and full-time positions. If you have a project that you want to get started, think you need my help with something, or just want to say hello, then get in touch.",
  placeholders: {
    name: "Your name",
    email: "your.email@example.com",
    message: "Tell me about your project, questions, or just say hello...",
  },
  submit: "Send Message",
  validation: {
    empty: "Please fill in all fields",
    email: "Please enter a valid email address",
    sending: "Sending message...",
    success: "Message sent successfully!",
    error: "Failed to send message. Please try again.",
  },
} as const;
