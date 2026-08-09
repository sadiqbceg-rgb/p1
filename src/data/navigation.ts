export type NavItem = {
  label: string;
  href: string;
};

/** Section order matches the page composition in src/app/page.tsx. */
export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

/** Primary conversion action — the single cobalt moment in the nav. */
export const navCta = { label: "Get in Touch", href: "#contact" } as const;
