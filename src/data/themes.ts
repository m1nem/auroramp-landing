export type ThemeId =
  | "ultraviolet"
  | "greenPhosphor"
  | "coolMonospace"
  | "amberCrt"
  | "crimsonNight"
  | "paperMono";

export type UiMode = "glass" | "terminal";

export type ThemeDefinition = {
  id: ThemeId;
  slug: string;
  name: string;
  background: string;
  accent: string;
  swatches: [string, string, string, string];
  dark: boolean;
};

export const THEMES: ThemeDefinition[] = [
  {
    id: "ultraviolet",
    slug: "ultraviolet",
    name: "Ultraviolet",
    background: "#0c0914",
    accent: "#a78bfa",
    swatches: ["#0c0914", "#151022", "#3b2d63", "#a78bfa"],
    dark: true,
  },
  {
    id: "greenPhosphor",
    slug: "green-phosphor",
    name: "Green Phosphor",
    background: "#0a0e0a",
    accent: "#22c55e",
    swatches: ["#0a0e0a", "#111812", "#234428", "#22c55e"],
    dark: true,
  },
  {
    id: "coolMonospace",
    slug: "cool-monospace",
    name: "Cool Monospace",
    background: "#0d1117",
    accent: "#38bdf8",
    swatches: ["#0d1117", "#161b22", "#30363d", "#38bdf8"],
    dark: true,
  },
  {
    id: "amberCrt",
    slug: "amber-crt",
    name: "Amber CRT",
    background: "#120d08",
    accent: "#f59e0b",
    swatches: ["#120d08", "#1c150d", "#4a3415", "#f59e0b"],
    dark: true,
  },
  {
    id: "crimsonNight",
    slug: "crimson-night",
    name: "Crimson Night",
    background: "#100809",
    accent: "#ef4444",
    swatches: ["#100809", "#1b0e10", "#4c1d24", "#ef4444"],
    dark: true,
  },
  {
    id: "paperMono",
    slug: "paper-mono",
    name: "Paper Mono",
    background: "#f5f2e8",
    accent: "#0f766e",
    swatches: ["#f5f2e8", "#fffdf7", "#c9c2ad", "#0f766e"],
    dark: false,
  },
];

export const THEME_MAP = Object.fromEntries(
  THEMES.map((theme) => [theme.id, theme]),
) as Record<ThemeId, ThemeDefinition>;

type Rgb = { r: number; g: number; b: number };

export function hexToRgb(value: string): Rgb {
  const hex = value.trim().replace(/^#/, "");
  const expanded =
    hex.length === 3
      ? hex
          .split("")
          .map((char) => char + char)
          .join("")
      : hex;
  const parsed = Number.parseInt(expanded, 16);
  return {
    r: (parsed >> 16) & 0xff,
    g: (parsed >> 8) & 0xff,
    b: parsed & 0xff,
  };
}

export function rgba(value: string, alpha: number): string {
  const { r, g, b } = hexToRgb(value);
  return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(3))})`;
}

export function mixHex(from: string, to: string, amount: number): string {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  const ratio = Math.min(1, Math.max(0, amount));
  const channel = (start: number, end: number) =>
    Math.round(start + (end - start) * ratio)
      .toString(16)
      .padStart(2, "0");
  return `#${channel(a.r, b.r)}${channel(a.g, b.g)}${channel(a.b, b.b)}`;
}

function relativeLuminance(value: string): number {
  const { r, g, b } = hexToRgb(value);
  const channel = (v: number) => {
    const n = v / 255;
    return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function readableTextColor(background: string): string {
  const lum = relativeLuminance(background);
  const blackContrast = (lum + 0.05) / 0.05;
  const whiteContrast = 1.05 / (lum + 0.05);
  return blackContrast >= whiteContrast ? "#000000" : "#ffffff";
}

export type CssVars = Record<`--${string}`, string>;

/**
 * Mirrors `Tokens::from_palette` in aurora-desktop-rust/src/theme.rs so the
 * landing page uses the same palette math as the native app.
 */
export function buildCssVars(
  theme: ThemeDefinition,
  ui: UiMode,
): CssVars {
  const background = theme.background;
  const accent = theme.accent;
  const dark = theme.dark;
  const textHex = dark ? "#f1f5f9" : "#111827";
  const accentContrast = readableTextColor(accent);
  const panelHex = mixHex(background, textHex, 0.065);
  const inputHex = dark
    ? mixHex(background, "#000000", 0.34)
    : mixHex(background, "#ffffff", 0.62);
  const hoverHex = mixHex(background, accent, 0.13);
  const borderHex = mixHex(background, accent, 0.24);
  const textBrightHex = dark ? "#ffffff" : "#000000";
  const glassBaseHex = dark
    ? mixHex(background, "#ffffff", 0.08)
    : mixHex(background, "#ffffff", 0.72);
  const glassElevatedHex = dark
    ? mixHex(background, "#ffffff", 0.13)
    : mixHex(background, "#ffffff", 0.88);
  const glassInputHex = dark
    ? mixHex(background, "#000000", 0.18)
    : mixHex(background, "#ffffff", 0.55);
  const glassBorder = dark
    ? "rgba(255, 255, 255, 0.14)"
    : "rgba(15, 23, 42, 0.12)";
  const glassBorderStrong = dark
    ? "rgba(255, 255, 255, 0.26)"
    : "rgba(15, 23, 42, 0.20)";
  const glassHighlight = dark
    ? "rgba(255, 255, 255, 0.22)"
    : "rgba(255, 255, 255, 0.70)";
  const glassTextHex = dark ? "#f4f7fb" : "#111827";
  const glassMutedHex = dark
    ? mixHex(glassTextHex, glassBaseHex, 0.32)
    : mixHex(glassTextHex, glassBaseHex, 0.38);
  const accentSecondary = mixHex(accent, "#ffffff", dark ? 0.2 : 0.28);
  const mutedHex = mixHex(textHex, background, 0.34);
  const dimHex = mixHex(textHex, background, 0.52);
  const aurora1 = rgba(accent, dark ? 0.3 : 0.22);
  const aurora2 = rgba(accentSecondary, dark ? 0.22 : 0.18);
  const aurora3 = rgba(
    mixHex(accentSecondary, background, dark ? 0.2 : 0.35),
    dark ? 0.16 : 0.12,
  );
  const shadowColor = rgba(
    mixHex(background, "#000000", 0.65),
    dark ? 0.45 : 0.16,
  );

  const base: CssVars = {
    "--bg": background,
    "--bg-deep": mixHex(background, "#000000", dark ? 0.35 : 0.08),
    "--panel": panelHex,
    "--input": inputHex,
    "--hover": hoverHex,
    "--border-accent": borderHex,
    "--text": glassTextHex,
    "--text-bright": "#ffffff",
    "--accent": accent,
    "--accent-secondary": accentSecondary,
    "--accent-contrast": accentContrast,
    "--danger": "#ef4444",
    "--aurora-1": aurora1,
    "--aurora-2": aurora2,
    "--aurora-3": aurora3,
    "--shadow-color": shadowColor,
    "--surface-sheen": glassHighlight,
  };

  if (ui === "glass") {
    return {
      ...base,
      "--surface": rgba(glassBaseHex, dark ? 0.58 : 0.62),
      "--surface-strong": rgba(glassElevatedHex, dark ? 0.72 : 0.78),
      "--surface-solid": glassElevatedHex,
      "--surface-input": rgba(glassInputHex, dark ? 0.55 : 0.5),
      "--row": rgba(glassBaseHex, dark ? 0.36 : 0.4),
      "--row-hover": rgba(glassElevatedHex, dark ? 0.52 : 0.6),
      "--border": glassBorder,
      "--border-strong": glassBorderStrong,
      "--highlight": glassHighlight,
      "--text": glassTextHex,
      "--text-bright": textBrightHex,
      "--muted": glassMutedHex,
      "--dim": mutedHex,
      "--accent-soft": rgba(accent, dark ? 0.2 : 0.16),
      "--accent-glow": rgba(accent, dark ? 0.38 : 0.28),
      "--radius": "24px",
      "--radius-sm": "16px",
      "--radius-xs": "10px",
      "--radius-pill": "999px",
      "--blur": "16px",
      "--shadow-card": `0 24px 70px -30px ${shadowColor}`,
      "--font-ui": "var(--font-arimo), Arial, Helvetica, sans-serif",
      "--font-display": "var(--font-arimo), Arial, Helvetica, sans-serif",
      "--grid-line": rgba(accent, dark ? 0.055 : 0.07),
      "--bg-grid": "0 0",
    };
  }

  return {
    ...base,
    "--surface": panelHex,
    "--surface-strong": mixHex(background, accent, 0.1),
    "--surface-solid": panelHex,
    "--surface-input": inputHex,
    "--row": panelHex,
    "--row-hover": hoverHex,
    "--border": borderHex,
    "--border-strong": accent,
    "--highlight": dark
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(0, 0, 0, 0.04)",
    "--text": textHex,
    "--text-bright": textBrightHex,
    "--muted": mutedHex,
    "--dim": dimHex,
    "--accent-soft": mixHex(background, accent, 0.14),
    "--accent-glow": rgba(accent, 0),
    "--radius": "0px",
    "--radius-sm": "0px",
    "--radius-xs": "0px",
    "--radius-pill": "0px",
    "--blur": "0px",
    "--shadow-card": "none",
    "--font-ui": "var(--font-jetbrains), ui-monospace, monospace",
    "--font-display": "var(--font-jetbrains), ui-monospace, monospace",
    "--grid-line": rgba(accent, dark ? 0.1 : 0.08),
    "--bg-grid": "24px 24px",
  };
}

export function themeScreenshot(theme: ThemeDefinition, ui: UiMode): string {
  return `/images/theme-${theme.slug}-${ui}.webp`;
}

export function heroScreenshot(theme: ThemeDefinition, ui: UiMode): string {
  if (theme.id === "ultraviolet" && ui === "glass") {
    return "/images/desktop-home.webp";
  }
  return themeScreenshot(theme, ui);
}
