"use client";

import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { CopyButton } from "@/components/ui/CopyButton";
import { EASE_OUT } from "@/components/ui/Reveal";
import {
  INSTALL_COMMAND,
  LATEST_RELEASE_URL,
  VERSION,
} from "@/data/content";
import { heroScreenshot } from "@/data/themes";

export function Hero() {
  const { t, themeId, ui, theme } = useAppearance();
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const imageScaleValue = useTransform(scrollYProgress, [0, 1], [1, 0.955]);

  const screenshot = heroScreenshot(theme, ui);
  const isDefaultHero = themeId === "ultraviolet" && ui === "glass";
  const aspectRatio = isDefaultHero ? "1288 / 904" : "1440 / 771";
  const themeCopy = t.matrix.themes[theme.id];
  const uiLabel = ui === "glass" ? t.nav.glass : t.nav.terminal;

  const stats = [
    t.hero.stats.combinations,
    t.hero.stats.engine,
    t.hero.stats.android,
    t.hero.stats.bundled,
  ];

  return (
    <section
      ref={heroRef}
      className="section-anchor relative overflow-x-clip px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="relative z-10">
          <m.span
            className="surface inline-flex items-center gap-2 px-3 py-1.5 text-[0.68rem] font-semibold tracking-wide text-[var(--muted)] sm:text-xs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span className="font-mono">{t.hero.eyebrow}</span>
          </m.span>

          <m.h1
            className="display mt-6 text-[2.65rem] leading-[0.95] sm:text-[3.4rem] lg:text-[3.75rem] xl:text-[4.1rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT }}
          >
            <span className="block">{t.hero.title1}</span>
            <span className="hero-accent mt-1 block">{t.hero.titleAccent}</span>
          </m.h1>

          <m.p
            className="muted mt-6 max-w-xl text-[0.98rem] leading-relaxed sm:text-[1.06rem]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT }}
          >
            {t.hero.body}
          </m.p>

          <m.div
            className="mt-7 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
          >
            <a href="#install" className="btn btn-primary px-5 py-3 text-sm">
              <Download size={16} aria-hidden="true" />
              {t.hero.primary}
            </a>
            <CopyButton
              value={INSTALL_COMMAND}
              label={t.hero.secondary}
              copiedLabel={t.hero.copied}
              variant="ghost"
              className="px-4 py-3 text-sm"
            />
          </m.div>

          <m.div
            className="dim mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.26 }}
          >
            <span>{t.hero.secondaryHint}</span>
            <a
              href={LATEST_RELEASE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {VERSION} · GitHub Releases
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </m.div>

          <m.div
            className="mt-8 grid grid-cols-2 gap-2.5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="surface px-3.5 py-3"
              >
                <div className="mono whitespace-nowrap text-[0.95rem] font-bold text-[var(--text-bright)]">
                  {stat.value}
                </div>
                <div className="dim mt-1 text-[0.67rem] leading-tight sm:text-[0.7rem]">
                  {stat.label}
                </div>
              </div>
            ))}
          </m.div>
        </div>

        <m.div
          className="relative"
          style={{
            y: reduceMotion ? 0 : imageY,
            scale: reduceMotion ? 1 : imageScaleValue,
            transformOrigin: "center top",
          }}
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
        >
          <div
            className="pointer-events-none absolute -inset-10 -z-10 opacity-70"
            style={{
              background:
                "radial-gradient(60% 55% at 55% 45%, var(--accent-glow), transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div className="surface-strong relative overflow-hidden p-2 sm:p-3">
            <div className="mb-2 flex items-center justify-between gap-3 px-1.5 py-1">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--danger)] opacity-80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] opacity-80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--muted)] opacity-50" />
              </div>
              <span className="mono truncate text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                aurora / {themeCopy.name.toLowerCase()} · {uiLabel}
              </span>
              <span className="surface-input mono hidden shrink-0 px-2 py-0.5 text-[0.6rem] font-semibold text-[var(--accent)] sm:inline-flex">
                {t.hero.windowLabel}
              </span>
            </div>
            <div
              className="relative overflow-hidden rounded-[calc(var(--radius-sm)-2px)] border border-[var(--border)] bg-[var(--bg-deep)]"
              style={{ aspectRatio }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={`${themeId}-${ui}`}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.018 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.34, ease: EASE_OUT }}
                >
                  <Image
                    src={screenshot}
                    alt={`${themeCopy.name} — ${uiLabel}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover"
                  />
                </m.div>
              </AnimatePresence>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 70%, color-mix(in srgb, var(--bg) 42%, transparent))",
                }}
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="dim mono mt-3 flex items-center justify-between px-2 text-[0.62rem] uppercase tracking-[0.16em]">
            <span>{themeCopy.tagline}</span>
            <span className="hidden sm:inline">m1nem/auroramp</span>
          </div>
        </m.div>
      </div>

      <m.a
        href="#themes"
        className="dim mono mx-auto mt-12 hidden w-fit items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] transition-colors hover:text-[var(--accent)] lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        {t.hero.scroll}
        <m.span
          animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={14} aria-hidden="true" />
        </m.span>
      </m.a>
    </section>
  );
}
