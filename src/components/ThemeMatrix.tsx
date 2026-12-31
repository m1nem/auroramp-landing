"use client";

import { AnimatePresence, m } from "framer-motion";
import { Check, LayoutGrid, Terminal } from "lucide-react";
import Image from "next/image";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT, Reveal } from "@/components/ui/Reveal";
import {
  THEMES,
  themeScreenshot,
  type ThemeId,
  type UiMode,
} from "@/data/themes";

const UI_OPTIONS: { id: UiMode; icon: typeof LayoutGrid }[] = [
  { id: "glass", icon: LayoutGrid },
  { id: "terminal", icon: Terminal },
];

export function ThemeMatrix() {
  const { t, theme, themeId, setThemeId, ui, setUi } = useAppearance();
  const copy = t.matrix.themes[themeId];
  const uiLabel = ui === "glass" ? t.matrix.glass : t.matrix.terminal;
  const screenshot = themeScreenshot(theme, ui);
  const alt = t.matrix.previewAlt
    .replace("{theme}", copy.name)
    .replace("{ui}", uiLabel);
  const activeIndex = THEMES.findIndex((item) => item.id === themeId) + 1;

  const selectTheme = (id: ThemeId) => setThemeId(id);

  return (
    <section id="themes" className="section-anchor relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow={t.matrix.eyebrow}
          title={t.matrix.title}
          body={t.matrix.body}
          align="center"
        />

        <Reveal className="mt-10" delay={0.05}>
          <div className="surface-strong p-3 sm:p-4">
            <div className="flex flex-col gap-3">
              <div>
                <div className="dim mono mb-2 flex items-center justify-between px-1 text-[0.62rem] uppercase tracking-[0.16em]">
                  <span>{t.matrix.themeLabel}</span>
                  <span>
                    {String(activeIndex).padStart(2, "0")} / 06
                  </span>
                </div>
                <div
                  className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6"
                  role="group"
                  aria-label={t.matrix.themeLabel}
                >
                  {THEMES.map((item) => {
                    const active = item.id === themeId;
                    const itemCopy = t.matrix.themes[item.id];
                    return (
                      <m.button
                        key={item.id}
                        type="button"
                        onClick={() => selectTheme(item.id)}
                        aria-pressed={active}
                        className={`relative overflow-hidden px-2.5 py-2.5 text-left transition-colors ${active ? "text-[var(--text-bright)]" : "text-[var(--muted)] hover:text-[var(--text-bright)]"}`}
                        whileTap={{ scale: 0.98 }}
                      >
                        {active ? (
                          <m.span
                            layoutId="active-theme"
                            className="absolute inset-0 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--accent-soft)]"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        ) : (
                          <span className="absolute inset-0 rounded-[var(--radius-sm)] border border-transparent bg-[var(--row)]" />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          <span
                            className="grid shrink-0 grid-cols-2 gap-0.5"
                            aria-hidden="true"
                          >
                            {item.swatches.map((color) => (
                              <span
                                key={color}
                                className="h-2 w-2 rounded-[2px] border border-black/20"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-[0.78rem] font-bold leading-tight">
                              {itemCopy.name}
                            </span>
                            <span className="dim mono block truncate text-[0.58rem] uppercase tracking-wider">
                              {item.slug.replace("-", " ")}
                            </span>
                          </span>
                        </span>
                      </m.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-3 sm:flex-row sm:items-end sm:justify-between">
                <p className="muted max-w-xl text-xs leading-relaxed sm:text-[0.78rem]">
                  {copy.tagline}
                </p>
                <div className="w-full shrink-0 sm:w-[310px]">
                  <div className="dim mono mb-2 px-1 text-[0.62rem] uppercase tracking-[0.16em]">
                    {t.matrix.interfaceLabel}
                  </div>
                  <div
                    className="surface-input grid grid-cols-2 gap-0.5 p-0.5"
                    role="group"
                    aria-label={t.matrix.interfaceLabel}
                  >
                    {UI_OPTIONS.map(({ id, icon: Icon }) => {
                      const active = ui === id;
                      return (
                        <m.button
                          key={id}
                          type="button"
                          onClick={() => setUi(id)}
                          aria-pressed={active}
                          className={`relative flex items-center justify-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[0.72rem] font-bold transition-colors ${active ? "text-[var(--accent-contrast)]" : "text-[var(--muted)] hover:text-[var(--text-bright)]"}`}
                          whileTap={{ scale: 0.98 }}
                        >
                          {active ? (
                            <m.span
                              layoutId="active-interface"
                              className="absolute inset-0 rounded-[calc(var(--radius-sm)-2px)] bg-[var(--accent)]"
                              transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            />
                          ) : null}
                          <span className="relative z-10 flex items-center gap-1.5">
                            <Icon size={14} aria-hidden="true" />
                            {id === "glass" ? t.matrix.glass : t.matrix.terminal}
                          </span>
                        </m.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
          <Reveal delay={0.08} className="min-w-0">
            <div className="surface-strong h-full overflow-hidden p-2 sm:p-3">
              <div className="mb-2 flex items-center justify-between gap-3 px-1.5 py-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--danger)] opacity-80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] opacity-80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--muted)] opacity-50" />
                </div>
                <span className="mono truncate text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                  {copy.name} · {uiLabel}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[0.62rem] font-bold text-[var(--accent)]">
                  <Check size={11} aria-hidden="true" />
                  {t.matrix.active}
                </span>
              </div>
              <div
                className="relative overflow-hidden rounded-[calc(var(--radius-sm)-2px)] border border-[var(--border)] bg-[var(--bg-deep)]"
                style={{ aspectRatio: "1440 / 771" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={`${themeId}-${ui}`}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.992 }}
                    transition={{ duration: 0.32, ease: EASE_OUT }}
                  >
                    <Image
                      src={screenshot}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 880px, 100vw"
                      className="object-cover"
                    />
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="min-w-0">
            <aside className="surface flex h-full flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">{t.matrix.themeLabel}</p>
                  <h3 className="display mt-2 text-2xl">{copy.name}</h3>
                </div>
                <div
                  className="grid shrink-0 grid-cols-2 gap-1"
                  aria-hidden="true"
                >
                  {theme.swatches.map((color) => (
                    <span
                      key={color}
                      className="h-5 w-5 rounded-[4px] border border-black/20"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <p className="muted mt-3 text-sm leading-relaxed">
                {copy.tagline}
              </p>
              <div className="my-4 h-px w-full bg-[var(--border)]" />
              <p className="text-sm leading-relaxed text-[var(--text-bright)]">
                {ui === "glass" ? t.matrix.glassNote : t.matrix.terminalNote}
              </p>
              <div className="mt-auto pt-5">
                <div className="surface-input mono flex items-center justify-between gap-2 px-3 py-2 text-[0.65rem] text-[var(--muted)]">
                  <span>{theme.background}</span>
                  <span className="text-[var(--accent)]">{theme.accent}</span>
                </div>
                <p className="dim mono mt-3 text-[0.62rem] leading-relaxed">
                  {t.matrix.hint}
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
