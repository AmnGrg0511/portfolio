"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Section } from "@/components/section";
import { experience } from "@/content/experience";
import { item } from "@/lib/motion";
import siemensLogo from "@/assets/siemens.png";
import enterpretLogo from "@/assets/enterpret.png";

// resolve content asset keys to statically imported images — static imports
// are the basePath-safe way to reference images in export mode
const logos = {
  siemens: siemensLogo,
  enterpret: enterpretLogo,
} as const;

export function Experience() {
  return (
    <Section id="experience" index={3} title="experience">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {experience.map((job) => {
          const Logo = job.logo ? logos[job.logo] : null;
          return (
            <li key={job.company} className="relative">
              {/* dot lives in the static wrapper so it never flickers when
                  the reveal animation removes its transform */}
              <span className="absolute -left-[37px] mt-2 size-2.5 rounded-full border border-accent bg-background" />
              <motion.div variants={item}>
                <div className="flex items-center gap-3">
                  {Logo && (
                    <Image
                      src={Logo}
                      alt={job.company}
                      width={40}
                      height={40}
                      className="rounded-md object-cover"
                    />
                  )}
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold transition-colors hover:text-accent"
                    >
                      {job.company}
                    </a>
                  ) : (
                    <h3 className="font-semibold">{job.company}</h3>
                  )}
                </div>
                {job.role && (
                  <p className="mt-1 font-mono text-sm text-accent">{job.role}</p>
                )}
                {(job.period || job.location) && (
                  <p className="mt-1 font-mono text-xs text-muted">
                    {[job.period, job.location].filter(Boolean).join(" · ")}
                  </p>
                )}
                {job.summary && (
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                    {job.summary}
                  </p>
                )}
                {job.highlights && job.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-muted">
                        <span className="font-mono text-accent">▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
