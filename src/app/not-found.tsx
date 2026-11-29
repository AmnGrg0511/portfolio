import Link from "next/link";
import { profile } from "@/content/profile";

export const metadata = {
  title: "404 — page not found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm text-accent">{"// 404"}</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Nothing here
      </h1>
      <p className="max-w-sm leading-relaxed text-muted">
        This path doesn&apos;t exist — but {profile.shortName} does. Head back
        to the homepage.
      </p>
      <Link
        href="/"
        className="rounded-md border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
      >
        Return home
      </Link>
    </main>
  );
}
