import { SITE_URL } from './marketing/app-links';

export const SUPPORTED_LOCALES = ['en', 'de', 'es', 'fr', 'pt', 'ro'] as const;
export type SiteLocale = (typeof SUPPORTED_LOCALES)[number];

export interface LocaleConfig {
  code: SiteLocale;
  label: string;
  nativeName: string;
  ogLocale: string;
  homePath: string;
  howItWorksPath: string;
  guidesPath: string;
  blogPath: string;
  currency: 'USD' | 'EUR';
}

export const LOCALE_CONFIG: Record<SiteLocale, LocaleConfig> = {
  en: {
    code: 'en',
    label: 'EN',
    nativeName: 'English',
    ogLocale: 'en_US',
    homePath: '/',
    howItWorksPath: '/how-it-works/',
    guidesPath: '/guides/',
    blogPath: '/en/blog/',
    currency: 'USD',
  },
  de: {
    code: 'de',
    label: 'DE',
    nativeName: 'Deutsch',
    ogLocale: 'de_DE',
    homePath: '/de/',
    howItWorksPath: '/de/so-funktioniert-es/',
    guidesPath: '/de/ratgeber/',
    blogPath: '/de/blog/',
    currency: 'EUR',
  },
  es: {
    code: 'es',
    label: 'ES',
    nativeName: 'Español',
    ogLocale: 'es_ES',
    homePath: '/es/',
    howItWorksPath: '/es/como-funciona/',
    guidesPath: '/guides/',
    blogPath: '/en/blog/',
    currency: 'EUR',
  },
  fr: {
    code: 'fr',
    label: 'FR',
    nativeName: 'Français',
    ogLocale: 'fr_FR',
    homePath: '/fr/',
    howItWorksPath: '/fr/comment-ca-marche/',
    guidesPath: '/guides/',
    blogPath: '/en/blog/',
    currency: 'EUR',
  },
  pt: {
    code: 'pt',
    label: 'PT',
    nativeName: 'Português',
    ogLocale: 'pt_PT',
    homePath: '/pt/',
    howItWorksPath: '/pt/como-funciona/',
    guidesPath: '/guides/',
    blogPath: '/en/blog/',
    currency: 'EUR',
  },
  ro: {
    code: 'ro',
    label: 'RO',
    nativeName: 'Română',
    ogLocale: 'ro_RO',
    homePath: '/ro/',
    howItWorksPath: '/ro/cum-functioneaza/',
    guidesPath: '/guides/',
    blogPath: '/en/blog/',
    currency: 'EUR',
  },
};

const GERMAN_ROOT_PATHS = new Set([
  '/instagram-rezepte-speichern',
  '/tiktok-rezepte-speichern',
  '/rezept-app-ohne-abo',
]);

export function detectLocaleFromPath(pathname: string): SiteLocale {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (GERMAN_ROOT_PATHS.has(normalized)) {
    return 'de';
  }
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === 'en') continue;
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return 'en';
}

export function isLandingRootPath(pathname: string): boolean {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return SUPPORTED_LOCALES.some((locale) => LOCALE_CONFIG[locale].homePath === normalized);
}

export function getLandingAlternates(): Record<SiteLocale | 'x-default', string> {
  return {
    en: `${SITE_URL}/`,
    de: `${SITE_URL}/de/`,
    es: `${SITE_URL}/es/`,
    fr: `${SITE_URL}/fr/`,
    pt: `${SITE_URL}/pt/`,
    ro: `${SITE_URL}/ro/`,
    'x-default': `${SITE_URL}/`,
  };
}

export function getHowItWorksAlternates(): Record<SiteLocale | 'x-default', string> {
  return {
    en: `${SITE_URL}/how-it-works/`,
    de: `${SITE_URL}/de/so-funktioniert-es/`,
    es: `${SITE_URL}/es/como-funciona/`,
    fr: `${SITE_URL}/fr/comment-ca-marche/`,
    pt: `${SITE_URL}/pt/como-funciona/`,
    ro: `${SITE_URL}/ro/cum-functioneaza/`,
    'x-default': `${SITE_URL}/how-it-works/`,
  };
}
