"use client";

import { m } from "framer-motion";
import {
  Cpu,
  Image as ImageIcon,
  Languages,
  LayoutGrid,
  Library,
  Monitor,
  Puzzle,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FEATURE_ORDER } from "@/data/content";
import { THEMES, type ThemeId } from "@/data/themes";

const ICONS: Record<string, LucideIcon> = {
  engine: Cpu,
  interfaces: LayoutGrid,
  lyrics: Languages,
  remote: Wifi,
  library: Library,
  playback: SlidersHorizontal,
  coverCache: ImageIcon,
  plugins: Puzzle,
  android: Smartphone,
  desktop: Monitor,
  privacy: ShieldCheck,
};

const SPANS: Record<string, string> = {
  engine: "lg:col-span-7",
  interfaces: "lg:col-span-5",
  lyrics: "lg:col-span-4",
  remote: "lg:col-span-4",
  library: "lg:col-span-4",
  playback: "lg:col-span-5",
  coverCache: "lg:col-span-3",
  plugins: "lg:col-span-4",
  android: "lg:col-span-4",
  desktop: "lg:col-span-4",
  privacy: "lg:col-span-4",
};

const ENGINE_CHIPS = ["iced 0.14", "wgpu", "rodio", "symphonia", "SQLite · SQLx"];

export function FeaturesBento() {
  const { t, themeId, setThemeId } = useAppearance();

  return (
    <section id="features" className="section-anchor relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow={t.features.eyebrow}
          title={t.features.title}
          body={t.features.body}
          align="center"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {FEATURE_ORDER.map((key, index) => {
            const item = t.features.items[key];
            const Icon = ICONS[key] ?? Cpu;
            const emphasized = key === "engine" || key === "remote";
            return (
              <Reveal
                key={key}
                delay={(index % 3) * 0.05}
                className={`${SPANS[key] ?? "lg:col-span-4"} min-w-0`}
              >
                <m.div
                  className={`surface group relative flex h-full flex-col overflow-hidden p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6 ${emphasized ? "bg-[color-mix(in_srgb,var(--accent)_7%,var(--surface))]" : ""}`}
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={19} strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <span className="dim mono text-[0.64rem] font-semibold tracking-widest">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="display mt-4 text-xl sm:text-[1.35rem]">
                    {item.title}
                  </h3>
                  <p className="muted mt-2.5 text-sm leading-relaxed">
                    {item.body}
                  </p>

                  {key === "engine" ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {ENGINE_CHIPS.map((chip) => (
                        <span
                          key={chip}
                          className="surface-input mono px-2 py-1 text-[0.65rem] text-[var(--muted)]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {key === "interfaces" ? (
                    <div className="mt-5 flex flex-wrap items-center gap-1.5">
                      {THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setThemeId(theme.id as ThemeId)}
                          className="h-5 w-5 rounded-[4px] border border-black/20 transition-transform hover:scale-110"
                          style={{ backgroundColor: theme.accent }}
                          aria-label={t.matrix.themes[theme.id].name}
                          aria-pressed={themeId === theme.id}
                          title={t.matrix.themes[theme.id].name}
                        />
                      ))}
                      <span className="dim mono ml-1 text-[0.62rem] uppercase tracking-wider">
                        {t.matrix.themes[themeId].name}
                      </span>
                    </div>
                  ) : null}

                  {key === "plugins" ? (
                    <div className="mono dim mt-5 truncate text-[0.66rem]">
                      plugins/&lt;id&gt;/plugin.json
                    </div>
                  ) : null}

                  {key === "android" ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {["arm64-v8a", "armeabi-v7a", "Chaquopy 3.11"].map((chip) => (
                        <span
                          key={chip}
                          className="surface-input mono px-2 py-1 text-[0.65rem] text-[var(--muted)]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </m.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
