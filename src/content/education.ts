// Education, synced from the owner's resume (supersedes the old site's
// figures). `website` is the verified official site (owner-provided /
// school's own domain). `logo` keys resolve via the Education section.
export type Education = {
  school: string;
  degree: string;
  field?: string;
  location?: string;
  period?: string;
  grade?: string;
  // asset key resolved by the Education section (images live in src/assets/)
  logo?: "nitkurukshetra" | "greenvalley";
  website?: string;
};

export const education: Education[] = [
  {
    school: "National Institute of Technology, Kurukshetra",
    degree: "B.Tech. in Electronics Engineering",
    location: "Kurukshetra, India",
    period: "2018 – 2022",
    grade: "8.78 CGPA",
    logo: "nitkurukshetra",
    website: "https://nitkkr.ac.in",
  },
  {
    school: "Kundan Green Valley School",
    degree: "Intermediate (XI – XII), CBSE",
    location: "Faridabad, India",
    period: "2016 – 2018",
    grade: "88.8%",
    logo: "greenvalley",
    website: "https://kundangreenvalleyschool.com",
  },
];
