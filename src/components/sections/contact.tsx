"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { Section } from "@/components/section";
import { profile } from "@/content/profile";

function CopyEmailButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable (e.g. non-secure context) — silently ignore
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
    >
      {copied ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

function MessageForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Static-export friendly delivery: POST to FormSubmit's AJAX endpoint
  // (no backend on GitHub Pages, no account — the owner activates the form
  // once via the email FormSubmit sends on first submission). The fetch has
  // a hard timeout: if the service is slow or blocked, we fall back to a
  // prefilled mailto so the message is never lost in a spinner. Swapping to
  // Formspree/Web3Forms needs an owner-provided key; never add API routes.
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);
    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${profile.emails[0].value}`,
        {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `Portfolio hello from ${name.trim() || "a visitor"}`,
            _template: "table",
            _captcha: "false",
            _honey: "",
            name: name.trim(),
            replyEmail: email.trim(),
            message: message.trim(),
          }),
        }
      );
      if (!res.ok) throw new Error(`formsubmit responded ${res.status}`);
      const data = (await res.json()) as { success?: string | boolean };
      if (data.success === "false" || data.success === false) throw new Error("rejected");
      setState("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setState("error");
    } finally {
      clearTimeout(timeout);
    }
  }

  const inputClass =
    "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

  if (state === "sent") {
    return (
      <div className="space-y-3 py-8 text-center">
        <p className="font-mono text-sm text-accent">{"// message sent"}</p>
        <p className="text-sm leading-relaxed text-muted">
          Thanks for reaching out — I&apos;ll get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
        >
          send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-muted">
          name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-muted">
          email <span className="lowercase">(optional — so I can reply)</span>
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-muted">
          message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Say hello, or tell me what you're building…"
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex items-center gap-2 rounded-md border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send size={14} />
        {state === "sending" ? "sending…" : "Say hello"}
      </button>
      {state === "error" ? (
        <p className="font-mono text-xs text-muted">
          {"// couldn't send right now — "}
          <a
            href={`mailto:${profile.emails[0].value}`}
            className="text-accent underline underline-offset-4"
          >
            email me directly
          </a>
          {" instead"}
        </p>
      ) : (
        <p className="font-mono text-xs text-muted">{"// lands directly in my inbox"}</p>
      )}
    </form>
  );
}

export function Contact() {
  return (
    <Section id="contact" index={8} title="contact">
      <div className="flex min-h-[70vh] flex-col justify-center">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* form on the left; the right column stays light so the globe pin
              beside it stays visible */}
          <div className="rounded-lg border border-border bg-card p-6">
            <MessageForm />
          </div>
          <div className="max-w-md space-y-6">
            <p className="leading-relaxed text-muted">
              Whether you have a question, an opportunity, or just want to talk
              algorithms — drop a message or reach me directly:
            </p>
            <div className="space-y-2">
              {profile.emails.map((email) => (
                <div
                  key={email.value}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3"
                >
                  <Mail size={16} className="shrink-0 text-accent" />
                  <a
                    href={`mailto:${email.value}`}
                    className="font-mono text-sm transition-colors hover:text-accent"
                  >
                    {email.label}
                  </a>
                  <CopyEmailButton value={email.value} />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 font-mono text-sm">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
