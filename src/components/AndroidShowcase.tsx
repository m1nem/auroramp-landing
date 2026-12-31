"use client";

import { m, useReducedMotion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT, Reveal } from "@/components/ui/Reveal";
import { ANDROID_SHOTS, type AndroidShotId } from "@/data/content";

export function AndroidShowcase() {
  const { t, ui } = useAppearance();
  const reduceMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState<AndroidShotId>("library");

  const goToShot = (id: AndroidShotId, focusTab = false) => {
    setActive(id);
    const index = ANDROID_SHOTS.findIndex((shot) => shot.id === id);
    if (focusTab) tabRefs.current[index]?.focus();
    const scroller = scrollerRef.current;
    const card = scroller?.children[index] as HTMLElement | undefined;
    if (scroller && card) {
      scroller.scrollTo({
        left: card.offsetLeft - scroller.offsetLeft,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (index + delta + ANDROID_SHOTS.length) % ANDROID_SHOTS.length;
    goToShot(ANDROID_SHOTS[nextIndex].id, true);
  };

  const onScrollerScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const center = scroller.scrollLeft + scroller.clientWidth / 2;
    let nearest = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    Array.from(scroller.children).forEach((node, index) => {
      const el = node as HTMLElement;
      const middle = el.offsetLeft + el.offsetWidth / 2;
      const distance = Math.abs(middle - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        nearest = index;
      }
    });
    const nextId = ANDROID_SHOTS[nearest]?.id;
    if (nextId) setActive(nextId);
  };

  return (
    <section id="android" className="section-anchor relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          eyebrow={t.android.eyebrow}
          title={t.android.title}
          body={t.android.body}
          align="center"
        />

        <Reveal className="mt-9" delay={0.05}>
          <div className="surface grid gap-5 p-5 sm:p-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1.5 text-[0.68rem] font-bold text-[var(--accent)]">
                <Globe size={13} aria-hidden="true" />
                {t.android.remoteBadge}
              </span>
              <h3 className="display mt-4 text-2xl sm:text-[1.8rem]">
                {t.android.remoteTitle}
              </h3>
              <p className="mono mt-2 text-xs text-[var(--accent)]">
                {t.android.remoteHost}
              </p>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {t.android.remotePoints.map((point) => (
                <li
                  key={point}
                  className="surface-row flex items-start gap-2.5 px-3.5 py-3 text-[0.8rem] leading-snug text-[var(--text-bright)]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div
          className="phone-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1 lg:hidden"
          role="tablist"
          aria-label={t.android.eyebrow}
        >
          {ANDROID_SHOTS.map((shot, index) => {
            const selected = active === shot.id;
            return (
              <m.button
                key={shot.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`android-tab-${shot.id}`}
                aria-selected={selected}
                aria-controls="android-gallery"
                tabIndex={selected ? 0 : -1}
                onClick={() => goToShot(shot.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`relative shrink-0 overflow-hidden px-3.5 py-2.5 text-xs font-bold transition-colors ${selected ? "text-[var(--accent-contrast)]" : "text-[var(--muted)]"}`}
              >
                {selected ? (
                  <m.span
                    layoutId="android-active-tab"
                    className="absolute inset-0 rounded-[var(--radius-pill)] bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface)]" />
                )}
                <span className="relative z-10">{t.android.tabs[shot.id]}</span>
              </m.button>
            );
          })}
        </div>

        <div
          ref={scrollerRef}
          id="android-gallery"
          className="phone-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
          role="tabpanel"
          aria-live="polite"
          onScroll={onScrollerScroll}
        >
          {ANDROID_SHOTS.map((shot, index) => (
            <Reveal
              key={shot.id}
              delay={index * 0.06}
              className="w-[min(78vw,300px)] shrink-0 snap-center lg:w-auto"
            >
              <figure
                id={`android-card-${shot.id}`}
                className="surface flex h-full flex-col p-3"
              >
                <div
                  className="surface-input relative overflow-hidden p-1.5"
                  style={{
                    borderRadius: ui === "glass" ? "2rem" : "0px",
                  }}
                >
                  <div
                    className="relative overflow-hidden bg-[var(--bg-deep)]"
                    style={{
                      aspectRatio: "540 / 1170",
                      borderRadius: ui === "glass" ? "1.55rem" : "0px",
                    }}
                  >
                    <Image
                      src={shot.src}
                      alt={`${t.android.tabs[shot.id]} — ${t.android.captions[shot.id]}`}
                      fill
                      sizes="(min-width: 1024px) 280px, 78vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 px-1 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--text-bright)]">
                      {t.android.tabs[shot.id]}
                    </span>
                    <span className="mono text-[0.62rem] text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="muted mt-1 text-xs leading-relaxed">
                    {t.android.captions[shot.id]}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <m.p
          className="dim mono mt-3 text-center text-[0.65rem] uppercase tracking-[0.14em] lg:hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          {t.android.swipeHint}
        </m.p>
      </div>
    </section>
  );
}
