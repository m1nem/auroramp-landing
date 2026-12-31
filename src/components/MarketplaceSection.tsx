"use client";

import { m } from "framer-motion";
import { ArrowUpRight, Download, MessageCircle, Puzzle } from "lucide-react";
import Image from "next/image";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PLUGINS_DOC_URL, PLUGINS_REPO_URL } from "@/data/content";

export function MarketplaceSection() {
  const { t } = useAppearance();

  const cards = [
    {
      key: "ytdlp",
      icon: Download,
      title: t.marketplace.ytdlpTitle,
      body: t.marketplace.ytdlpBody,
    },
    {
      key: "registry",
      icon: Puzzle,
      title: t.marketplace.registryTitle,
      body: t.marketplace.registryBody,
    },
    {
      key: "review",
      icon: MessageCircle,
      title: t.marketplace.reviewTitle,
      body: t.marketplace.reviewBody,
    },
  ];

  return (
    <section id="plugins" className="section-anchor relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow={t.marketplace.eyebrow}
          title={t.marketplace.title}
          body={t.marketplace.body}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,0.97fr)] lg:items-start">
          <Reveal className="min-w-0 lg:sticky lg:top-24" delay={0.05}>
            <div className="surface-strong overflow-hidden p-2 sm:p-3">
              <div className="mb-2 flex items-center justify-between gap-3 px-1.5 py-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--danger)] opacity-80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] opacity-80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--muted)] opacity-50" />
                </div>
                <span className="mono truncate text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                  aurora / marketplace / plugins
                </span>
                <span className="surface-input mono hidden shrink-0 px-2 py-0.5 text-[0.6rem] font-semibold text-[var(--accent)] sm:inline-flex">
                  v1.8.0
                </span>
              </div>
              <div
                className="relative overflow-hidden rounded-[calc(var(--radius-sm)-2px)] border border-[var(--border)] bg-[var(--bg-deep)]"
                style={{ aspectRatio: "1288 / 904" }}
              >
                <Image
                  src="/images/desktop-marketplace.webp"
                  alt={t.marketplace.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 px-1">
                {t.marketplace.bullets.map((item) => (
                  <span
                    key={item}
                    className="surface-input mono px-2 py-1 text-[0.64rem] text-[var(--muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-3.5">
            {cards.map(({ key, icon: Icon, title, body }, index) => (
              <Reveal key={key} delay={0.08 + index * 0.05}>
                <m.div
                  className="surface p-5 sm:p-6"
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="display text-xl">{title}</h3>
                      <p className="muted mt-2 text-sm leading-relaxed">{body}</p>
                      {key === "registry" ? (
                        <code className="surface-input mono mt-3 inline-block px-2.5 py-1.5 text-[0.68rem] text-[var(--accent)]">
                          plugins/&lt;id&gt;/plugin.json
                        </code>
                      ) : null}
                    </div>
                  </div>
                </m.div>
              </Reveal>
            ))}

            <Reveal delay={0.22}>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={PLUGINS_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary px-4 py-2.5 text-xs"
                >
                  <Puzzle size={14} aria-hidden="true" />
                  {t.marketplace.repoCta}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href={PLUGINS_DOC_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost px-4 py-2.5 text-xs"
                >
                  {t.marketplace.cta}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
