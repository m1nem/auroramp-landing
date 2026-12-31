# AuroraMP Landing Page

Official landing page for [AuroraMP](https://github.com/m1nem/auroramp), served at **https://auroramp.m1nem.dev**.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion (`LazyMotion` + `domAnimation`/layout features), and lucide-react.

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Production

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm start
```

## Architecture

- `src/i18n/en.ts`, `src/i18n/pl.ts` — typed EN/PL dictionaries with compile-time key parity.
- `src/data/themes.ts` — the six AuroraMP palettes and Liquid Glass / Audio Terminal token builder, mirroring `Tokens::from_palette` in the Rust app. The site defaults to **Green Phosphor + Liquid Glass**.
- `src/data/content.ts` — release assets, repository links, Android screenshots, feature ordering.
- `src/components/providers/` — appearance state (theme, interface, locale, `localStorage`, `<html lang>`) and reduced-motion motion provider.
- `src/components/` — modular sections: navbar, hero, theme matrix, lyrics spotlight, Android showcase, features bento, marketplace, install/downloads, footer.
- `public/images/` — optimized WebP screenshots converted from the AuroraMP repository (`docs/screenshots/`) plus `og-image.jpg` and the app logo.
- `src/app/robots.ts`, `src/app/sitemap.ts` — SEO routes for `https://auroramp.m1nem.dev`.
