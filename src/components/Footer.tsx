"use client";

import { ArrowUpRight, Coffee } from "lucide-react";
import Image from "next/image";
import { useAppearance } from "@/components/providers/AppearanceProvider";
import { GithubIcon } from "@/components/ui/GithubIcon";
import {
  GITHUB_URL,
  KO_FI_URL,
  PLUGINS_DOC_URL,
  PORTFOLIO_URL,
  RELEASES_URL,
  SITE_URL,
  VERSION,
} from "@/data/content";

export function Footer() {
  const { t } = useAppearance();
  const year = 2026;

  const columns = [
    {
      title: t.footer.product,
      links: [
        { label: t.footer.links.themes, href: "#themes" },
        { label: t.footer.links.android, href: "#android" },
        { label: t.footer.links.install, href: "#install" },
      ],
    },
    {
      title: t.footer.resources,
      links: [
        { label: t.footer.links.plugins, href: PLUGINS_DOC_URL, external: true },
        { label: t.footer.links.releases, href: RELEASES_URL, external: true },
        {
          label: t.footer.links.license,
          href: `${GITHUB_URL}/blob/main/LICENSE`,
          external: true,
        },
      ],
    },
    {
      title: t.footer.community,
      links: [
        { label: t.footer.links.github, href: GITHUB_URL, external: true },
        { label: t.footer.links.kofi, href: KO_FI_URL, external: true },
        { label: t.footer.links.portfolio, href: PORTFOLIO_URL, external: true },
      ],
    },
  ];

  return (
    <footer className="relative mt-4 border-t border-[var(--border)] px-4 pb-8 pt-14 sm:px-6">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/logo.svg"
                alt=""
                width={32}
                height={32}
              />
              <span className="display text-xl">AuroraMP</span>
              <span className="surface-input mono px-1.5 py-0.5 text-[0.6rem] font-semibold text-[var(--muted)]">
                {VERSION}
              </span>
            </a>
            <p className="muted mt-4 text-sm leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={KO_FI_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary px-4 py-2.5 text-xs"
              >
                <Coffee size={14} aria-hidden="true" />
                {t.footer.links.kofi}
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost px-4 py-2.5 text-xs"
              >
                <GithubIcon size={14} />
                {t.footer.links.github}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mono text-[0.66rem] font-bold uppercase tracking-[0.17em] text-[var(--accent)]">
                {column.title}
              </h3>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="inline-flex items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--text-bright)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-5 text-[0.72rem] text-[var(--dim)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{t.footer.builtWith}</span>
            <a
              href={SITE_URL}
              className="mono font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              auroramp.m1nem.dev
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
