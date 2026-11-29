"use client";

import { motion } from "motion/react";
import { Section } from "@/components/section";
import { EmptyState } from "@/components/empty-state";
import { blogs, blogPlatforms } from "@/content/blogs";
import { item } from "@/lib/motion";

export function Blogs() {
  if (blogs.length === 0) {
    return (
      <Section id="blogs" index={6} title="blogs">
        <motion.div variants={item}>
          <EmptyState>
            writing is on the roadmap — {blogPlatforms.join(", ")} posts will be linked
            here.
          </EmptyState>
        </motion.div>
      </Section>
    );
  }

  return (
    <Section id="blogs" index={6} title="blogs">
      <div className="space-y-4">
        {blogs.map((post) => (
          <motion.a
            key={post.title}
            variants={item}
            href={post.url ?? "#"}
            target="_blank"
            rel="noreferrer"
            className="block rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-semibold">{post.title}</h3>
              {post.platform && (
                <span className="shrink-0 font-mono text-xs text-muted">
                  {post.platform}
                </span>
              )}
            </div>
            {post.excerpt && (
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
            )}
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
