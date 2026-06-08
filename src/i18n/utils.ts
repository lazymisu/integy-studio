import { es, type TranslationKey } from './es';
import { en } from './en';

const translations = { es, en } as const;

export type Locale = keyof typeof translations;

export function useTranslations(locale: string) {
  const t = translations[locale as Locale] ?? translations.es;
  return function get<K extends TranslationKey>(key: K): (typeof es)[K] {
    return (t as typeof es)[key] ?? es[key];
  };
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split('/');
  if (first === 'en') return 'en';
  return 'es';
}

export function getAlternateUrl(currentUrl: URL, targetLocale: Locale): string {
  const currentLocale = getLocaleFromUrl(currentUrl);
  if (currentLocale === targetLocale) return currentUrl.pathname;

  if (targetLocale === 'en') {
    return '/en' + currentUrl.pathname;
  } else {
    const parts = currentUrl.pathname.split('/');
    parts.splice(1, 1);
    return parts.join('/') || '/';
  }
}
