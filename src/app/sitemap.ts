import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

// Static-export metadata route — emitted as /portfolio/sitemap.xml.
const site = "https://amngrg0511.github.io/portfolio";

// required for output: "export" (route uses a runtime value)
export const dynamic = "force-static";

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((p) => ({
      url: `${site}/works/${slugify(p.name)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
