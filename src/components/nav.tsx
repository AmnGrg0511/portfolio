"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Code2,
  GitBranch,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  PenLine,
  Settings2,
  Sun,
  User,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { blogs } from "@/content/blogs";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";

const allItems = [
  { id: "about", label: "About", icon: User },
  { id: "works", label: "Works", icon: Code2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Settings2 },
  { id: "cp", label: "CP", icon: GitBranch },
  { id: "blogs", label: "Blogs", icon: PenLine },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
];

// empty sections stay out of the nav until they have content
const items = allItems.filter((item) => item.id !== "blogs" || blogs.length > 0);

function Monogram() {
  return (
    <Link
      href="#about"
      className="font-mono text-lg text-foreground transition-colors hover:text-accent"
    >
      ~/Aman
    </Link>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:text-foreground"
    >
      <Sun size={18} className="hidden dark:block" />
      <Moon size={18} className="dark:hidden" />
    </button>
  );
}

function NavList({ active, onNavigate }: { active: string | null; onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map(({ id, label, icon: Icon }, i) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
              active === id ? "text-foreground" : "text-muted hover:text-foreground"
            )}
          >
            <span
              className={cn(
                "font-mono text-xs",
                active === id ? "text-accent" : "text-muted group-hover:text-accent"
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <Icon
              size={16}
              className={cn("shrink-0", active === id ? "text-accent" : "text-muted")}
            />
            <span className="relative">
              {label}
              <span
                className={cn(
                  "absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300",
                  active === id && "w-full"
                )}
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Socials() {
  return (
    <div className="flex items-center gap-4">
      {profile.socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className="text-muted transition-colors hover:text-accent"
        >
          {s.label === "GitHub" ? <GithubIcon size={18} /> : <LinkedinIcon size={18} />}
        </a>
      ))}
    </div>
  );
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const ids = items.map((i) => i.id);

export function Nav() {
  const active = useScrollSpy(ids);
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-border bg-background px-6 py-8 lg:flex">
        <Monogram />
        <nav className="mt-12 flex-1">
          <NavList active={active} />
        </nav>
        <div className="flex items-center justify-between">
          <Socials />
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur lg:hidden">
        <Monogram />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:text-foreground"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu panel */}
      {open && (
        <div className="fixed inset-x-0 top-16 z-30 border-b border-border bg-background px-6 pb-6 pt-2 lg:hidden">
          <nav>
            <NavList active={active} onNavigate={() => setOpen(false)} />
          </nav>
          <div className="mt-4">
            <Socials />
          </div>
        </div>
      )}
    </>
  );
}
