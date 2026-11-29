// Real employment history, synced from the owner's resume (Aman Garg.pdf)
// and cross-checked with linkedin.com/in/aman-garg-05. `logo` keys resolve
// via the Experience section (images live in src/assets/ — owner-supplied
// brand tiles).
export type Experience = {
  company: string;
  companyUrl?: string;
  role?: string;
  period?: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  current?: boolean;
  logo?: "siemens" | "enterpret";
};

export const experience: Experience[] = [
  {
    company: "Siemens EDA",
    companyUrl: "https://www.sw.siemens.com/",
    role: "Member Technical Staff",
    period: "Jul 2022 – Present",
    location: "Noida, India",
    current: true,
    logo: "siemens",
    highlights: [
      "RTL Power Optimization — own silicon power-optimization algorithms for Siemens EDA's PowerPro, optimizing idle-state power gating while preserving design functionality and performance across a 5M-line C++ codebase with 44 subsystems.",
      "AI Agent Engineering — develop rules, workflow guides, and debugging playbooks that enable coding agents to navigate and modify a large, legacy C++ codebase reliably.",
    ],
  },
  {
    company: "Enterpret",
    companyUrl: "https://enterpret.com/",
    role: "Software Developer Intern",
    period: "Mar 2022 – Jul 2022",
    location: "Online, San Francisco",
    logo: "enterpret",
    highlights: [
      "Frontend Engineering — developed reusable, complex UI components using React and Redux, enhancing modularity and maintainability.",
      "Backend & API Development — built performance-optimized microservices and designed GraphQL APIs for efficient, scalable data access.",
    ],
  },
];
