"use client";

import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { Download, LayoutGrid, Menu, Terminal, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { GITHUB_URL, NAV_SECTION_IDS, VERSION } from "@/data/content";
import { EASE_OUT } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/GithubIcon";

type NavKey = "themes" | "lyrics" | "android" | "features" | "plugins" | "install";

const NAV_LABEL_KEYS: Record<(typeof NAV_SECTION_IDS)[number], NavKey> = {
  themes: "themes",
  lyrics: "lyrics",
  android: "android",
  features: "features",
  plugins: "plugins",
  install: "install",
};

function InterfacePill({ compact = false }: { compact?: boolean }) {
  const { ui, setUi, t } = useAppearance();
  const isGlass = ui === "glass";
  const switchUi = () => setUi(isGlass ? "terminal" : "glass");
  return (
    <m.button
      type="button"
      onClick={switchUi}
      className={`btn btn-ghost ${compact ? "w-full justify-between text-xs" : "px-3 py-2 text-xs"} gap-2`}
      aria-label={`${t.nav.interface}: ${isGlass ? t.nav.glass : t.nav.terminal}`}
      title={isGlass ? t.nav.glass : t.nav.terminal}
      whileTap={{ scale: 0.97 }}
    >
      <span className="flex items-center gap-2">
        <span className="relative flex h-4 w-4 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={ui}
              initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 12 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {isGlass ? (
                <LayoutGrid size={15} aria-hidden="true" />
              ) : (
                <Terminal size={15} aria-hidden="true" />
              )}
            </m.span>
          </AnimatePresence>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={ui}
            className="font-mono text-[0.7rem] font-semibold"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            {isGlass ? t.nav.glass : t.nav.terminal}
          </m.span>
        </AnimatePresence>
      </span>
      {compact ? <span className="dim text-[0.65rem]">↔</span> : null}
    </m.button>
  );
}

function LanguageSwitch({ fullWidth = false }: { fullWidth?: boolean }) {
  const { locale, setLocale, t } = useAppearance();
  return (
    <div
      className={`surface-input flex items-center gap-0.5 p-0.5 ${fullWidth ? "w-full justify-between" : ""}`}
      role="group"
      aria-label={t.nav.language}
    >
      {(["en", "pl"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            className={`relative rounded-[calc(var(--radius-sm)-2px)] px-2.5 py-1.5 font-mono text-[0.68rem] font-bold tracking-wider transition-colors ${fullWidth ? "flex-1" : ""} ${active ? "text-[var(--text-bright)]" : "text-[var(--muted)] hover:text-[var(--text-bright)]"}`}
            aria-pressed={active}
            aria-label={code === "en" ? "English" : "Polski"}
          >
            {active ? (
              <m.span
                layoutId="language-active"
                className="absolute inset-0 rounded-[calc(var(--radius-sm)-2px)] border border-[var(--border-strong)] bg-[var(--accent-soft)]"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { t } = useAppearance();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="nav-shell relative">
        <nav
          className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6"
          aria-label="Primary"
        >
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="AuroraMP home"
            onClick={() => setOpen(false)}
          >
            <span className="relative flex h-9 w-9 items-center justify-center">
              <Image
                src="/images/logo.svg"
                alt=""
                width={34}
                height={34}
                priority
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="display text-[1.15rem] tracking-[-0.04em]">
              AuroraMP
            </span>
            <span className="surface-input mono hidden px-1.5 py-0.5 text-[0.62rem] font-semibold text-[var(--muted)] sm:inline-flex">
              {VERSION}
            </span>
          </a>

          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-[var(--radius-pill)] px-3 py-2 text-[0.82rem] font-semibold text-[var(--muted)] transition-colors hover:bg-[var(--row)] hover:text-[var(--text-bright)]"
              >
                {t.nav[NAV_LABEL_KEYS[id]]}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex">
              <InterfacePill />
            </div>
            <div className="hidden sm:flex">
              <LanguageSwitch />
            </div>
            <div className="hidden sm:block">
              <a
                href="#install"
                className="btn btn-primary px-3.5 py-2 text-xs"
              >
                <Download size={14} aria-hidden="true" />
                {t.nav.download}
              </a>
            </div>
            <div className="lg:hidden">
              <button
                type="button"
                className="btn btn-ghost relative h-10 w-10 p-0"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t.nav.close : t.nav.menu}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={open ? "close" : "menu"}
                    initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  >
                    {open ? <X size={19} /> : <Menu size={19} />}
                  </m.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>
        <m.div
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)]"
          style={{ scaleX: progress, opacity: 0.65 }}
          aria-hidden="true"
        />
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <m.button
              type="button"
              className="fixed inset-0 z-40 bg-black/45 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-label={t.nav.close}
              tabIndex={-1}
            />
            <m.div
              id="mobile-menu"
              className="surface-solid fixed inset-x-3 top-[76px] z-50 overflow-hidden p-4 lg:hidden"
              style={{ boxShadow: "var(--shadow-card)" }}
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            >
              <div className="grid gap-1">
                {NAV_SECTION_IDS.map((id, index) => (
                  <m.a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="surface-row flex items-center justify-between px-4 py-3 text-sm font-semibold text-[var(--text-bright)]"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 + index * 0.03,
                      duration: 0.28,
                      ease: EASE_OUT,
                    }}
                  >
                    <span>{t.nav[NAV_LABEL_KEYS[id]]}</span>
                    <span className="mono text-xs text-[var(--accent)]">
                      0{index + 1}
                    </span>
                  </m.a>
                ))}
              </div>
              <div className="mt-4 grid gap-2">
                <InterfacePill compact />
                <LanguageSwitch fullWidth />
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="#install"
                    onClick={() => setOpen(false)}
                    className="btn btn-primary px-3 py-2.5 text-xs"
                  >
                    <Download size={14} aria-hidden="true" />
                    {t.nav.download}
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost px-3 py-2.5 text-xs"
                  >
                    <GithubIcon size={14} />
                    {t.nav.github}
                  </a>
                </div>
              </div>
              <p className="dim mono mt-3 text-center text-[0.62rem] uppercase tracking-[0.16em]">
                v1.8.0 · MIT
              </p>
            </m.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
