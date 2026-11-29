// Skills, per owner's current stack. `slug` is a simple-icons slug for the
// brand mark; skills without an official icon (e.g. Axum) render as text
// chips. React Native uses the React atom mark — its official logo.
export type SkillGroup = {
  category: string;
  items: Array<{ name: string; slug?: string }>;
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "Rust", slug: "rust" },
      { name: "C++", slug: "cplusplus" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Python", slug: "python" },
      { name: "Kotlin", slug: "kotlin" },
    ],
  },
  {
    category: "Frameworks",
    items: [
      { name: "Next.js", slug: "nextdotjs" },
      { name: "React Native", slug: "react" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "FastAPI", slug: "fastapi" },
      { name: "Axum" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "Redis", slug: "redis" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Snowflake", slug: "snowflake" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", slug: "git" },
      { name: "VS Code", slug: "vscode" },
      { name: "Android Studio", slug: "androidstudio" },
      { name: "Unreal Engine", slug: "unrealengine" },
    ],
  },
];
