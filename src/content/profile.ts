// Owner identity and contact points. Every value here must be verified
// (owner-provided, from the owner's resume, or public on their profiles) —
// see AGENTS.md.
export const profile = {
  name: "Aman Garg",
  shortName: "Aman",
  roles: ["Software Engineer", "Systems Programmer", "AI Agent Builder", "Competitive Programmer"],
  bio: "Optimizing silicon power at Siemens EDA by day, building AI coding agents by night — competitive programmer at heart.",
  quote: {
    text: "Real programmers can write assembly code in any language.",
    author: "Larry Wall",
  },
  location: "Faridabad, India",
  emails: [
    {
      value: "amngrg0511@gmail.com",
      label: "amngrg0511@gmail.com",
      primary: true,
    },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/amngrg0511",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/aman-garg-05",
    },
  ],
} as const;
