"use client";

import { motion } from "motion/react";
import { container, item } from "@/lib/motion";

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-24">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.div variants={item} className="mb-10 flex items-center gap-3">
          <span className="font-mono text-sm text-accent">
            {String(index).padStart(2, "0")}
          </span>
          <h2 className="font-mono text-lg tracking-tight sm:text-xl">{title}</h2>
          <div className="h-px flex-1 bg-border" />
        </motion.div>
        {children}
      </motion.div>
    </section>
  );
}
