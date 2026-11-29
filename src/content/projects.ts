// Real projects, researched from the owner's ~/Projects repositories and
// notes vault. `status` is derived from each repo's README and state:
//   live    — deployed or usable today
//   building— active development (commits + source files)
//   planned — spec/init commit only (designed, not built)
// Do not inflate statuses; see AGENTS.md.
export type Project = {
  name: string;
  tagline?: string;
  description?: string;
  tech?: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  status?: "live" | "building" | "planned";
  // real project logo, when one exists (owner-supplied asset key)
  logo?: "gph" | "grace";
};

export const projects: Project[] = [
  {
    name: "Grace",
    tagline: "Agent CLI that learns",
    description:
      "Production-grade agent CLI that learns — ~21,000 lines of Rust, no framework, no async runtime, single binary, forbid(unsafe_code). Gives AI assistants the context, tooling, and guardrails to do real engineering work reliably.",
    tech: ["Rust"],
    liveUrl: "https://amngrg0511.github.io/grace",
    repoUrl: "https://github.com/AmnGrg0511/grace",
    featured: true,
    status: "live",
    logo: "grace",
  },
  {
    name: "Sidecar",
    tagline: "AI assistant editor extension",
    description:
      "Brings an AI assistant into your code, grounded in the files you are working on — type `@` to pull a file from the workspace into context, so answers come from your real code rather than guesswork.",
    tech: ["TypeScript", "VS Code"],
    repoUrl: "https://github.com/AmnGrg0511/sidecar",
    featured: true,
    status: "building",
  },
  {
    name: "Garg Paint & Hardware",
    tagline: "Order-first storefront",
    description:
      "Storefront for a paint and hardware wholesaler in Ballabgarh, Faridabad — builds an order list and hands the buyer to WhatsApp with a pre-filled order message, or to IndiaMART. No payment gateway.",
    tech: ["Next.js 16", "TypeScript", "Tailwind v4"],
    liveUrl: "https://garg-paint-hardware.vercel.app",
    repoUrl: "https://github.com/AmnGrg0511/garg-paints-hardware",
    status: "live",
    logo: "gph",
  },
  {
    name: "Vague",
    tagline: "Anti-procrastination OS",
    description:
      "Surfaces the single task that matters right now — scores tasks by deadline, energy match, effort, friction, and age, then shows one card at a time. A learning project for production Rust.",
    tech: ["Rust", "SQLite", "Axum"],
    repoUrl: "https://github.com/AmnGrg0511/vague",
    status: "building",
  },
  {
    name: "Koan",
    tagline: "Learning through inspectable attempts",
    description:
      "A learning system built on versioned attempts, guided-learning roles, and review — practice is kept as inspectable evidence, with results computed independently. Emerges from the Telgro and OMR-generator learning workflows.",
    tech: ["Rust", "Next.js", "SQLite", "MCP"],
    repoUrl: "https://github.com/AmnGrg0511/koan",
    status: "planned",
  },
  {
    name: "Paisa",
    tagline: "Personal finance parser + dashboard",
    description:
      "Local-first finance parser and dashboard built around the Paisa Standard Format — turns bank and UPI statements into a consistent shape, then shows where the money actually goes.",
    tech: ["Rust", "Next.js"],
    repoUrl: "https://github.com/AmnGrg0511/paisa",
    status: "planned",
  },
  {
    name: "PerfX",
    tagline: "Systems performance in Rust",
    description:
      "Small, focused Rust programs exploring performance, memory behavior, and profiling — streaming pipelines, cache structures, parsing and serialization.",
    tech: ["Rust"],
    repoUrl: "https://github.com/AmnGrg0511/perfx",
    status: "planned",
  },
  {
    name: "TabX",
    tagline: "Shell completion for a hierarchical CLI",
    description:
      "Shell autocomplete helper for a CLI with hierarchical commands — generates dynamic bash/zsh/fish completion scripts instead of parsing help text.",
    tech: ["Shell"],
    repoUrl: "https://github.com/AmnGrg0511/pget",
    status: "planned",
  },
  {
    name: "Hansei",
    tagline: "Mobile workout tracker",
    description:
      "Workout tracker built with React Native and Expo — fast logging, simple analytics, and offline-first reliability.",
    tech: ["React Native", "Expo"],
    repoUrl: "https://github.com/AmnGrg0511/hansei",
    status: "planned",
  },
  {
    name: "E-Vikray",
    tagline: "Merchant-rate and enquiry workbench",
    description:
      "Local-first workbench for merchant rates and enquiries — inspect a current source rate and owner-controlled updates before any commitment.",
    repoUrl: "https://github.com/AmnGrg0511/e-vikray",
    status: "planned",
  },
  {
    name: "Storytime",
    tagline: "Local watch-room",
    description:
      "A watch-room for authorized, openly licensed media — single-player model first, rooms later.",
    repoUrl: "https://github.com/AmnGrg0511/storytime",
    status: "planned",
  },
];
