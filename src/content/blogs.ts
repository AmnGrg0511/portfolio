// Writing. Deliberately empty — the owner has not published (or linked)
// posts yet. Add entries only from owner-provided sources.
export type Blog = {
  title: string;
  platform?: string;
  url?: string;
  date?: string;
  excerpt?: string;
};

export const blogs: Blog[] = [];

// Platforms the owner previously reserved space for.
export const blogPlatforms = ["Medium", "Quora", "Reddit", "Stack Overflow", "CodeChef", "Codeforces"] as const;
