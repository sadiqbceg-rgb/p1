/** portfolio-content.md § Certificates */

export type Certificate = {
  name: string;
  organization: string;
  date: string;
  credentialUrl: string;
};

export const certificates: Certificate[] = [
  {
    name: "Career Essentials in Generative AI",
    organization: "Microsoft & LinkedIn Learning",
    date: "May 2025",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/7802548a7f2224ea59341a2b2890e72830bc43dd9965280112b54d0cad0d49e5",
  },
  {
    name: "Cybersecurity Analyst Job Simulation",
    organization: "Forage",
    date: "May 2025",
    credentialUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_5Eg54yGZF6ZZPNWDt_1748615622054_completion_certificate.pdf",
  },
  {
    name: "Product Management Certificate",
    organization: "Nextleap",
    date: "November 2024",
    credentialUrl:
      "https://assets.nextleap.app/certificate/Cohort-28-9165ddc3529aa83d2812542b96967b4094268279.pdf",
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    organization: "Udemy",
    date: "June 2023",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-a8f67a78-21ec-463f-b2d8-fec0916e662d/",
  },
];
