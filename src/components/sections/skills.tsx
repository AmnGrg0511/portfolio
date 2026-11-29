"use client";

import { motion } from "motion/react";
import { Section } from "@/components/section";
import { BrandMark } from "@/components/simple-icon";
import { skills } from "@/content/skills";
import { item } from "@/lib/motion";

export function Skills() {
  return (
    <Section id="skills" index={4} title="skills">
      <div className="space-y-8">
        {skills.map((group) => (
          <motion.div key={group.category} variants={item}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs"
                >
                  <BrandMark slug={skill.slug} label={skill.name} size={13} />
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
