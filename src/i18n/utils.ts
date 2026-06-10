import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { ui, type TranslationDictionary } from "@/i18n/ui";

export const isLocale = (value: string): value is Locale => {
  return locales.includes(value as Locale);
};

export const getLocaleFromPath = (pathname: string): Locale => {
  const [, maybeLocale] = pathname.split("/");
  return maybeLocale && isLocale(maybeLocale) ? maybeLocale : defaultLocale;
};

export const getPathWithoutLocale = (pathname: string): string => {
  const cleanPath = pathname || "/";
  const nextPath = cleanPath.replace(/^\/(en|es|fr)(?=\/|$)/, "");
  return nextPath === "" ? "/" : nextPath;
};

export const localePath = (locale: Locale, path = "/"): string => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") {
    return `/${locale}/`;
  }

  return `/${locale}${normalizedPath}`;
};

export const useTranslations = (pathname: string): TranslationDictionary => {
  const locale = getLocaleFromPath(pathname);
  return ui[locale];
};
