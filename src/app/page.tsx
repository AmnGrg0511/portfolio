import { Nav } from "@/components/nav";
import { GlobeLayer } from "@/components/globe-lazy";
import { SectionKeys } from "@/components/section-keys";
import { About } from "@/components/sections/about";
import { Works } from "@/components/sections/works";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { CP } from "@/components/sections/cp";
import { Blogs } from "@/components/sections/blogs";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { blogs } from "@/content/blogs";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <>
      <GlobeLayer />
      <SectionKeys />
      <Nav />
      <main className="relative z-10 pb-16 lg:pl-72">
        <About />
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
          <Works />
          <Experience />
          <Skills />
          <CP />
          {blogs.length > 0 && <Blogs />}
          <Education />
          <Contact />
        </div>
      </main>
      {/* fixed footer — always visible */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/80 backdrop-blur lg:left-72">
        <div className="flex items-center justify-between gap-4 px-6 py-2.5 sm:px-10">
          <p className="hidden min-w-0 truncate font-mono text-xs text-muted sm:block">
            &ldquo;{profile.quote.text}&rdquo; — {profile.quote.author}
          </p>
          <p className="ml-auto shrink-0 font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name} · built with Next.js +
            Tailwind ·{" "}
            <kbd className="rounded border border-border px-1">j</kbd>
            <kbd className="rounded border border-border px-1">k</kbd> to
            navigate
          </p>
        </div>
      </footer>
    </>
  );
}
