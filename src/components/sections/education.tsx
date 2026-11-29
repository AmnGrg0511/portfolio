"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Section } from "@/components/section";
import { education } from "@/content/education";
import { item } from "@/lib/motion";
import nitkLogo from "@/assets/nitkurukshetra.png";
import gvsLogo from "@/assets/greenvalley.png";

// resolve content asset keys to statically imported images — static imports
// are the basePath-safe way to reference images in export mode
const logos = {
  nitkurukshetra: nitkLogo,
  greenvalley: gvsLogo,
} as const;

export function Education() {
  return (
    <Section id="education" index={7} title="education">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {education.map((school) => {
          const Logo = school.logo ? logos[school.logo] : null;
          return (
            <li key={school.school} className="relative">
              {/* dot lives in the static wrapper — no flicker after the reveal */}
              <span className="absolute -left-[37px] mt-2 size-2.5 rounded-full border border-accent bg-background" />
              <motion.div variants={item}>
                <div className="flex items-center gap-4">
                  {Logo && (
                    <Image
                      src={Logo}
                      alt={school.school}
                      width={40}
                      height={40}
                      className="rounded-md border border-border object-contain"
                    />
                  )}
                  <div>
                    {school.website ? (
                      <a
                        href={school.website}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold transition-colors hover:text-accent"
                      >
                        {school.school}
                      </a>
                    ) : (
                      <h3 className="font-semibold">{school.school}</h3>
                    )}
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {[school.degree, school.period].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
                <p className="mt-3 font-mono text-xs text-muted">
                  {[
                    school.location,
                    school.grade ? `grade: ${school.grade}` : undefined,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
