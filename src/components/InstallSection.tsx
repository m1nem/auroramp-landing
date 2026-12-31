"use client";

import { AnimatePresence, m } from "framer-motion";
import {
  Apple,
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Download,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CopyButton } from "@/components/ui/CopyButton";
import { EASE_OUT, Reveal } from "@/components/ui/Reveal";
import {
  DOWNLOADS,
  INSTALL_COMMAND,
  PLATFORM_TABS,
  RELEASE_DOWNLOAD_BASE,
  RELEASES_URL,
  type PlatformTab,
} from "@/data/content";

const PLATFORM_ICONS: Record<PlatformTab, typeof Monitor> = {
  linux: Terminal,
  macos: Apple,
  android: Smartphone,
  windows: Monitor,
};

const INIT_SYSTEMS = [
  "systemd",
  "dinit",
  "runit",
  "s6",
  "openrc",
  "sysvinit",
  "shepherd",
];

const FLAG_KEYS = ["dryRun", "tag", "method", "uninstall"] as const;
const FLAG_NAMES: Record<(typeof FLAG_KEYS)[number], string> = {
  dryRun: "--dry-run",
  tag: "--tag <tag>",
  method: "--method <name>",
  uninstall: "--uninstall",
};

export function InstallSection() {
  const { t } = useAppearance();
  const [platform, setPlatform] = useState<PlatformTab>("linux");
  const items = DOWNLOADS.filter((item) => item.platform === platform);

  return (
    <section id="install" className="section-anchor relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow={t.install.eyebrow}
          title={t.install.title}
          body={t.install.body}
          align="center"
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <Reveal delay={0.04} className="min-w-0">
            <div className="surface-strong flex h-full flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="eyebrow">{t.install.oneLinerTitle}</span>
                  <h3 className="display mt-2 text-2xl sm:text-[1.75rem]">
                    {t.install.oneLinerTitle}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1.5 text-[0.67rem] font-bold text-[var(--accent)]">
                  <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                  {t.install.oneLinerBadge}
                </span>
              </div>

              <div className="surface-input mt-5 flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="dim mono mb-1.5 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.16em]">
                    <Terminal size={12} aria-hidden="true" />
                    {t.install.installCommandLabel}
                  </div>
                  <code className="mono block break-all text-[0.73rem] leading-relaxed text-[var(--text-bright)] sm:text-[0.78rem]">
                    {INSTALL_COMMAND}
                  </code>
                </div>
                <CopyButton
                  value={INSTALL_COMMAND}
                  label={t.install.copy}
                  copiedLabel={t.install.copied}
                  variant="primary"
                  className="shrink-0 px-4 py-2.5 text-xs"
                />
              </div>

              <div className="mt-5">
                <p className="dim mono mb-2.5 text-[0.62rem] uppercase tracking-[0.16em]">
                  {t.install.flagsTitle}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {FLAG_KEYS.map((key) => (
                    <div
                      key={key}
                      className="surface-row flex flex-col gap-1 px-3 py-2.5"
                    >
                      <code className="mono text-[0.72rem] font-bold text-[var(--accent)]">
                        {FLAG_NAMES[key]}
                      </code>
                      <span className="muted text-[0.74rem] leading-snug">
                        {t.install.flags[key]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border)] pt-5">
                <h4 className="display text-lg">{t.install.initTitle}</h4>
                <p className="muted mt-2 text-sm leading-relaxed">
                  {t.install.initBody}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {INIT_SYSTEMS.map((init) => (
                    <span
                      key={init}
                      className="surface-input mono px-2 py-1 text-[0.65rem] text-[var(--muted)]"
                    >
                      {init}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.09} className="min-w-0">
            <div className="surface flex h-full flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="display text-2xl">{t.install.platformsTitle}</h3>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mono inline-flex items-center gap-1 text-[0.68rem] font-semibold text-[var(--accent)] hover:underline"
                >
                  {t.install.allReleases}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>

              <div
                className="surface-input mt-4 grid grid-cols-2 gap-0.5 p-0.5 sm:grid-cols-4"
                role="tablist"
                aria-label={t.install.platformsTitle}
              >
                {PLATFORM_TABS.map((tab) => {
                  const Icon = PLATFORM_ICONS[tab];
                  const active = platform === tab;
                  return (
                    <m.button
                      key={tab}
                      type="button"
                      role="tab"
                      id={`platform-tab-${tab}`}
                      aria-selected={active}
                      aria-controls="platform-downloads"
                      onClick={() => setPlatform(tab)}
                      className={`relative flex items-center justify-center gap-1.5 px-2.5 py-2.5 text-[0.76rem] font-bold transition-colors ${active ? "text-[var(--accent-contrast)]" : "text-[var(--muted)] hover:text-[var(--text-bright)]"}`}
                      whileTap={{ scale: 0.98 }}
                    >
                      {active ? (
                        <m.span
                          layoutId="platform-active"
                          className="absolute inset-0 rounded-[calc(var(--radius-sm)-2px)] bg-[var(--accent)]"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      ) : null}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <Icon size={14} aria-hidden="true" />
                        {t.install.tabs[tab]}
                      </span>
                    </m.button>
                  );
                })}
              </div>

              <div
                id="platform-downloads"
                role="tabpanel"
                aria-labelledby={`platform-tab-${platform}`}
                className="mt-4 flex-1"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={platform}
                    className="grid gap-2.5"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  >
                    {items.map((item) => {
                      const method = t.install.methods[item.id];
                      const href = `${RELEASE_DOWNLOAD_BASE}/${item.file}`;
                      return (
                        <a
                          key={item.id}
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="surface-row group flex items-start gap-3 px-3.5 py-3.5"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                            <Download size={16} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-[var(--text-bright)]">
                                {method.name}
                              </span>
                              <span className="mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface-input)] px-1.5 py-0.5 text-[0.6rem] font-semibold text-[var(--accent)]">
                                {item.format}
                              </span>
                            </span>
                            <span className="mono dim mt-1 block break-all text-[0.65rem] leading-snug">
                              {item.file}
                            </span>
                            <span className="muted mt-1.5 block text-[0.76rem] leading-relaxed">
                              {method.note}
                            </span>
                          </span>
                          <ArrowDownToLine
                            size={16}
                            className="mt-1 shrink-0 text-[var(--muted)] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        </a>
                      );
                    })}
                  </m.div>
                </AnimatePresence>
              </div>

              <p className="dim mt-4 flex items-start gap-2 border-t border-[var(--border)] pt-4 text-[0.74rem] leading-relaxed">
                <Monitor size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.install.windowsNote}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
