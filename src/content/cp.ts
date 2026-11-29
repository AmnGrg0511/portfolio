// Competitive-programming profiles and achievements, sourced from the
// owner's resume, their profiles, and owner-provided links.
export type CpProfile = {
  platform: string;
  handle?: string;
  url?: string;
  // simple-icons slug (resolved via src/lib/brand-icons.ts; omitted when no
  // official icon exists — e.g. AtCoder)
  slug?: string;
  // asset key resolved by the CP section for platforms whose official mark
  // lives in src/assets/ (AtCoder's logo is not in simple-icons)
  logoKey?: "atcoder";
};

export const cpProfiles: CpProfile[] = [
  {
    platform: "Codeforces",
    handle: "AmnGrg",
    url: "https://codeforces.com/profile/AmnGrg",
    slug: "codeforces",
  },
  {
    platform: "CodeChef",
    handle: "amngrg",
    url: "https://www.codechef.com/users/amngrg",
    slug: "codechef",
  },
  {
    platform: "LeetCode",
    handle: "amngrg0511",
    url: "https://leetcode.com/u/amngrg0511/",
    slug: "leetcode",
  },
  {
    platform: "AtCoder",
    handle: "amngrg",
    url: "https://atcoder.jp/users/amngrg",
    logoKey: "atcoder",
  },
  {
    platform: "HackerRank",
    handle: "amngrg0511",
    url: "https://www.hackerrank.com/profile/amngrg0511",
    slug: "hackerrank",
  },
];

export type Achievement = {
  title: string;
  when?: string;
  url?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Live Mock Interview — DSA Series #70, with GeeksforGeeks",
    url: "https://www.youtube.com/watch?v=3wQt1uwtmfs",
  },
  {
    title: "Ranked 330 in Google Kick Start — Round H",
    when: "Aug 2020",
    // the owner's LinkedIn certificate/mention view
    url: "https://www.linkedin.com/in/aman-garg-05/overlay/1635463815547/single-media-viewer?profileId=ACoAADFCvxgB249y4JcUlOYRXtGOJfqjlbVq8JM",
  },
  {
    title: "Ranked 242 / 10,000+ in CodeAgon — Trilogy (Interviewbit)",
    when: "Sep 2020",
  },
  {
    title: 'Won "Future of UX" hackathon — Sawo Labs',
    when: "Mar 2021",
  },
];
