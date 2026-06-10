import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { ui, type TranslationDictionary } from "@/i18n/ui";

const baseUrl = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

const stripBase = (pathname: string): string => {
  const cleanPath = pathname || "/";
  if (!baseUrl || baseUrl === "") {
    return cleanPath;
  }

  if (cleanPath === baseUrl) {
    return "/";
  }

  return cleanPath.startsWith(`${baseUrl}/`)
    ? cleanPath.slice(baseUrl.length)
    : cleanPath;
};

export const withBase = (path: string): string => {
  if (!path || path === "/") {
    return baseUrl || "/";
  }

  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
};

export const isLocale = (value: string): value is Locale => {
  return locales.includes(value as Locale);
};

export const getLocaleFromPath = (pathname: string): Locale => {
  const [, maybeLocale] = stripBase(pathname).split("/");
  return maybeLocale && isLocale(maybeLocale) ? maybeLocale : defaultLocale;
};

export const getPathWithoutLocale = (pathname: string): string => {
  const cleanPath = stripBase(pathname);
  const nextPath = cleanPath.replace(/^\/(en|es|fr)(?=\/|$)/, "");
  return nextPath === "" ? "/" : nextPath;
};

export const localePath = (locale: Locale, path = "/"): string => {
  const normalizedPath = stripBase(path.startsWith("/") ? path : `/${path}`);
  if (normalizedPath === "/") {
    return withBase(`/${locale}/`);
  }

  return withBase(`/${locale}${normalizedPath}`);
};

export const useTranslations = (pathname: string): TranslationDictionary => {
  const locale = getLocaleFromPath(pathname);
  return ui[locale];
};
