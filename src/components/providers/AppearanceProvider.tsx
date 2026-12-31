"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { dictionaries, type Locale, type Translation } from "@/i18n";
import {
  buildCssVars,
  THEME_MAP,
  type CssVars,
  type ThemeDefinition,
  type ThemeId,
  type UiMode,
} from "@/data/themes";

type AppearanceContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: ThemeDefinition;
  themeId: ThemeId;
  setThemeId: (themeId: ThemeId) => void;
  ui: UiMode;
  setUi: (ui: UiMode) => void;
  t: Translation;
  cssVars: CssVars;
};

const AppearanceContext = createContext<AppearanceContextValue | null>(null);

const STORAGE_KEYS = {
  locale: "auroramp-landing-locale",
  theme: "auroramp-landing-theme",
  ui: "auroramp-landing-ui",
} as const;

const THEME_IDS = Object.keys(THEME_MAP) as ThemeId[];

function isThemeId(value: string | null): value is ThemeId {
  return value !== null && (THEME_IDS as string[]).includes(value);
}

function isUiMode(value: string | null): value is UiMode {
  return value === "glass" || value === "terminal";
}

function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "pl";
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [themeId, setThemeIdState] = useState<ThemeId>("greenPhosphor");
  const [ui, setUiState] = useState<UiMode>("glass");
  const [hydrated, setHydrated] = useState(false);
  const [langPulse, setLangPulse] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const storedLocale = window.localStorage.getItem(STORAGE_KEYS.locale);
        const storedTheme = window.localStorage.getItem(STORAGE_KEYS.theme);
        const storedUi = window.localStorage.getItem(STORAGE_KEYS.ui);

        if (isLocale(storedLocale)) {
          setLocaleState(storedLocale);
        } else if (window.navigator.language.toLowerCase().startsWith("pl")) {
          setLocaleState("pl");
        }
        if (isThemeId(storedTheme)) setThemeIdState(storedTheme);
        if (isUiMode(storedUi)) setUiState(storedUi);
      } catch {
        // Storage can be unavailable in strict privacy modes; defaults still work.
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const theme = THEME_MAP[themeId];
  const cssVars = useMemo(() => buildCssVars(theme, ui), [theme, ui]);
  const t = dictionaries[locale];

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.locale, locale);
      window.localStorage.setItem(STORAGE_KEYS.theme, themeId);
      window.localStorage.setItem(STORAGE_KEYS.ui, ui);
    } catch {
      // Ignore storage write failures.
    }
    const html = document.documentElement;
    html.lang = locale;
    html.dataset.theme = themeId;
    html.dataset.ui = ui;
    html.style.colorScheme = theme.dark ? "dark" : "light";
    document.body.style.backgroundColor = theme.background;
  }, [hydrated, locale, theme, themeId, ui]);

  useEffect(() => {
    if (langPulse === 0) return;
    const node = rootRef.current;
    if (!node) return;
    node.classList.remove("lang-swap");
    // Restart the CSS animation without remounting the page tree.
    void node.offsetWidth;
    node.classList.add("lang-swap");
    const timer = window.setTimeout(() => {
      node.classList.remove("lang-swap");
    }, 360);
    return () => window.clearTimeout(timer);
  }, [langPulse]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      setLocaleState(next);
      setLangPulse((pulse) => pulse + 1);
    },
    [locale],
  );

  const setThemeId = useCallback((next: ThemeId) => {
    setThemeIdState(next);
  }, []);

  const setUi = useCallback((next: UiMode) => {
    setUiState(next);
  }, []);

  const value = useMemo<AppearanceContextValue>(
    () => ({
      locale,
      setLocale,
      theme,
      themeId,
      setThemeId,
      ui,
      setUi,
      t,
      cssVars,
    }),
    [cssVars, locale, setLocale, setThemeId, setUi, t, theme, themeId, ui],
  );

  return (
    <AppearanceContext.Provider value={value}>
      <div
        ref={rootRef}
        className="app-root min-h-screen"
        data-ui={ui}
        data-theme={themeId}
        style={cssVars as CSSProperties}
      >
        {children}
      </div>
    </AppearanceContext.Provider>
  );
}

export function useAppearance(): AppearanceContextValue {
  const context = useContext(AppearanceContext);
  if (!context) {
    throw new Error("useAppearance must be used inside AppearanceProvider");
  }
  return context;
}
