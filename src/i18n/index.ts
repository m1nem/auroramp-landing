import { en, type Translation } from "./en";
import { pl } from "./pl";

export type Locale = "en" | "pl";

export const dictionaries: Record<Locale, Translation> = { en, pl };

export function getDictionary(locale: Locale): Translation {
  return dictionaries[locale];
}

export type { Translation };
