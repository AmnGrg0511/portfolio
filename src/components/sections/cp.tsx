"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { Section } from "@/components/section";
import { BrandMark } from "@/components/simple-icon";
import { cpProfiles, achievements } from "@/content/cp";
import { item } from "@/lib/motion";
import atcoderLogo from "@/assets/atcoder.png";

const platformLogos = { atcoder: atcoderLogo } as const;

export function CP() {
  return (
    <Section id="cp" index={5} title="competitive programming">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cpProfiles.map((p) => {
          const content = (
            <>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {p.slug ? (
                    <BrandMark slug={p.slug} label={p.platform} size={16} />
                  ) : p.logoKey ? (
                    <Image
                      src={platformLogos[p.logoKey]}
                      alt=""
                      width={18}
                      height={18}
                      className="rounded object-contain"
                    />
                  ) : null}
                  <h3 className="font-mono text-sm font-semibold">{p.platform}</h3>
                </div>
                {p.url && <ExternalLink size={14} className="text-muted" />}
              </div>
              <p className="mt-2 font-mono text-xs text-muted">
                {p.handle ? `@${p.handle}` : "// handle pending"}
              </p>
            </>
          );

          return p.url ? (
            <motion.a
              key={p.platform}
              variants={item}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent"
            >
              {content}
            </motion.a>
          ) : (
            <motion.div
              key={p.platform}
              variants={item}
              className="rounded-lg border border-border bg-card p-5"
            >
              {content}
            </motion.div>
          );
        })}
      </div>

      <motion.div variants={item} className="mt-10">
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
          mentions
        </h3>
        <ul className="mt-3 space-y-2">
          {achievements.map((a) => {
            const label = (
              <>
                <span className="text-accent">▹</span> {a.title}
              </>
            );
            return (
              <li key={a.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {a.url ? (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-sm transition-colors hover:text-accent"
                  >
                    {label}
                    <ExternalLink
                      size={12}
                      className="text-muted transition-colors group-hover:text-accent"
                    />
                  </a>
                ) : (
                  <span className="font-mono text-sm">{label}</span>
                )}
                {a.when && (
                  <span className="font-mono text-xs text-muted">{a.when}</span>
                )}
              </li>
            );
          })}
        </ul>
      </motion.div>
    </Section>
  );
}
