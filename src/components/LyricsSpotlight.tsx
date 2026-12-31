"use client";

import { AnimatePresence, m } from "framer-motion";
import { Check, Languages, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT, Reveal } from "@/components/ui/Reveal";

type LyricsMode = "original" | "romanized";

const LYRIC_PREVIEW: Record<LyricsMode, { time: string; text: string }> = {
  original: { time: "0:10", text: "一二三四五分" },
  romanized: { time: "0:10", text: "ichi ni san yon go fun" },
};

export function LyricsSpotlight() {
  const { t } = useAppearance();
  const [mode, setMode] = useState<LyricsMode>("original");
  const isOriginal = mode === "original";
  const imageSrc = isOriginal
    ? "/images/lyrics-original.webp"
    : "/images/lyrics-romanized.webp";
  const imageAlt = isOriginal ? t.lyrics.originalAlt : t.lyrics.romanizedAlt;
  const caption = isOriginal
    ? t.lyrics.originalCaption
    : t.lyrics.romanizedCaption;
  const preview = LYRIC_PREVIEW[mode];

  return (
    <section id="lyrics" className="section-anchor relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow={t.lyrics.eyebrow}
          title={t.lyrics.title}
          body={t.lyrics.body}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <Reveal delay={0.06} className="min-w-0">
            <div className="surface-strong overflow-hidden p-2 sm:p-3">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1.5">
                <div
                  className="surface-input flex items-center gap-0.5 p-0.5"
                  role="group"
                  aria-label={t.lyrics.eyebrow}
                >
                  {(
                    [
                      { id: "original", label: t.lyrics.original, icon: Languages },
                      { id: "romanized", label: t.lyrics.romanized, icon: Sparkles },
                    ] as const
                  ).map(({ id, label, icon: Icon }) => {
                    const active = mode === id;
                    return (
                      <m.button
                        key={id}
                        type="button"
                        onClick={() => setMode(id)}
                        aria-pressed={active}
                        className={`relative flex items-center gap-1.5 px-3 py-2 text-[0.72rem] font-bold transition-colors ${active ? "text-[var(--accent-contrast)]" : "text-[var(--muted)] hover:text-[var(--text-bright)]"}`}
                        whileTap={{ scale: 0.98 }}
                      >
                        {active ? (
                          <m.span
                            layoutId="lyrics-active"
                            className="absolute inset-0 rounded-[calc(var(--radius-sm)-2px)] bg-[var(--accent)]"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        ) : null}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <Icon size={13} aria-hidden="true" />
                          {label}
                        </span>
                      </m.button>
                    );
                  })}
                </div>
                <span className="mono hidden text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)] sm:inline">
                  {caption}
                </span>
              </div>

              <div
                className="relative overflow-hidden rounded-[calc(var(--radius-sm)-2px)] border border-[var(--border)] bg-[var(--bg-deep)]"
                style={{ aspectRatio: "1440 / 900" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={mode}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.012 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.994 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  >
                    <Image
                      src={imageSrc}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="object-cover"
                    />
                  </m.div>
                </AnimatePresence>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg) 55%, transparent))",
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Live lyric bar: actual line from the Full Mode screenshot. */}
              <div className="surface-row relative mt-3 overflow-hidden px-4 py-3">
                <m.div
                  className="pointer-events-none absolute inset-y-0 left-0 w-2/3"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--accent-soft), color-mix(in srgb, var(--accent) 34%, transparent), transparent)",
                  }}
                  animate={{ x: ["-115%", "190%"] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="mono shrink-0 text-[0.68rem] font-bold text-[var(--accent)]">
                      {preview.time}
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <m.span
                        key={mode}
                        className="truncate text-sm font-semibold text-[var(--text-bright)] sm:text-base"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                      >
                        {preview.text}
                      </m.span>
                    </AnimatePresence>
                  </div>
                  <span className="mono hidden shrink-0 text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)] sm:inline">
                    {caption}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-4">
            <Reveal delay={0.1}>
              <div className="surface p-5 sm:p-6">
                <p className="eyebrow">LRC · FULL MODE</p>
                <h3 className="display mt-3 text-2xl sm:text-[1.7rem]">
                  {t.lyrics.fullModeTitle}
                </h3>
                <p className="muted mt-3 text-sm leading-relaxed sm:text-[0.95rem]">
                  {t.lyrics.fullModeBody}
                </p>
                <ul className="mt-5 grid gap-2.5">
                  {t.lyrics.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-bright)]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="surface relative overflow-hidden p-5 sm:p-6">
                <m.div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--accent), var(--accent-secondary), transparent)",
                  }}
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "linear" }}
                  aria-hidden="true"
                />
                <p className="eyebrow">LRCLIB + ROMAJI</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="surface-input px-3 py-2.5">
                    <div className="mono text-sm font-bold text-[var(--accent)]">
                      LRCLIB
                    </div>
                    <div className="dim mt-0.5 text-[0.68rem]">
                      + Lyrics.ovh
                    </div>
                  </div>
                  <div className="surface-input px-3 py-2.5">
                    <div className="mono text-sm font-bold text-[var(--accent)]">
                      {isOriginal ? "日本語" : "romaji"}
                    </div>
                    <div className="dim mt-0.5 text-[0.68rem]">
                      {isOriginal ? t.lyrics.original : t.lyrics.romanized}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
