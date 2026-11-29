"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { profile } from "@/content/profile";
import { Typewriter } from "@/components/typewriter";
import { container, item } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function About() {
  // fade the scroll cue out once the page starts scrolling
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="about"
      className="relative flex min-h-[85vh] flex-col justify-center px-6 sm:px-10"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-4xl"
      >
        <motion.div variants={item} className="mb-8 flex items-center gap-3">
          <span className="font-mono text-sm text-accent">01</span>
          <h2 className="font-mono text-lg tracking-tight sm:text-xl">about</h2>
          <div className="h-px flex-1 bg-border" />
        </motion.div>

        <motion.p variants={item} className="font-mono text-sm text-muted">
          Hi, my name is
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {profile.name}
        </motion.h1>
        <motion.h2 variants={item} className="mt-3 text-2xl text-muted sm:text-3xl">
          I&apos;m a <Typewriter words={profile.roles} />
        </motion.h2>
        <motion.p variants={item} className="mt-6 max-w-xl leading-relaxed text-muted">
          {profile.bio}
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap rounded-md border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
          >
            Get in touch
          </a>
          <a
            href="/portfolio/aman-garg-resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
          >
            Résumé
          </a>
          <div className="flex items-center gap-4 text-muted">
            <a
              href={profile.socials[0].href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-accent"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={profile.socials[1].href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-accent"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={`mailto:${profile.emails[0].value}`}
              aria-label="Email"
              className="transition-colors hover:text-accent"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
          {profile.roles.map((role) => (
            <span
              key={role}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
            >
              {role}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <div
        className={cn(
          "absolute bottom-8 left-1/2 hidden -translate-x-1/2 transition-opacity duration-500 lg:block",
          scrolled && "pointer-events-none opacity-0"
        )}
      >
        <motion.div variants={item} className="text-muted">
          <ArrowDown size={18} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
