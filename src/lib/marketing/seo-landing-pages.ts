import type { SiteLocale } from '../i18n';

export type SeoLandingSlug = 'rezept-app-ohne-abo';

export interface SeoLandingStep {
  badge: string;
  title: string;
  body: string;
}

export interface SeoLandingHighlight {
  title: string;
  body: string;
}

export interface SeoLandingComparisonRow {
  criterion: string;
  tastebuddy: string;
  competitor: string;
}

export interface SeoLandingFaq {
  question: string;
  answer: string;
}

export interface SeoLandingConfig {
  slug: SeoLandingSlug;
  locale: 'de' | 'en';
  path: string;
  ctaSlug: string;
  title: string;
  description: string;
  alternates?: Partial<Record<SiteLocale | 'x-default', string>>;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sourcePills: string[];
  heroScreen: string;
  heroScreenAlt: string;
  heroShareCard?: string;
  videoDemo?: {
    src: string;
    caption: string;
    ariaLabel: string;
  };
  highlightsHeading: string;
  highlights: SeoLandingHighlight[];
  comparison?: {
    heading: string;
    intro: string;
    competitorName: string;
    rows: SeoLandingComparisonRow[];
    note: string;
  };
  stepsEyebrow: string;
  stepsHeading: string;
  steps: [SeoLandingStep, SeoLandingStep, SeoLandingStep];
  hidePricingNoSubLink?: boolean;
  faqHeading: string;
  faqs: SeoLandingFaq[];
  closingHeading: string;
  closingBody: string;
  relatedLinks: { label: string; href: string }[];
  featureList: string[];
}

export const seoLandingPages: Record<SeoLandingSlug, SeoLandingConfig> = {
  'rezept-app-ohne-abo': {
    slug: 'rezept-app-ohne-abo',
    locale: 'de',
    path: '/rezept-app-ohne-abo/',
    ctaSlug: 'seo-no-sub-de',
    title: 'Rezept-App ohne Abo: Einmalig Lifetime oder Free | TasteBuddy',
    description:
      'Rezept-App ohne Abo-Zwang: Starte kostenlos oder wähle optionales Lifetime per Einmalzahlung. Import aus Instagram, TikTok, Pinterest & Websites.',
    breadcrumbLabel: 'Rezept-App ohne Abo',
    eyebrow: 'Kein Abo-Zwang',
    h1: 'Die moderne Rezept-App ohne Abo-Zwang.',
    intro:
      'Viele Rezept-Apps sperren deine eigene Sammlung hinter teuren Pflicht-Abos. Bei TasteBuddy entscheidest du selbst: Starte dauerhaft im Free Tier, teste Premium 7 Tage kostenlos (29,99 €/Jahr) oder kaufe optional einmalig Lifetime – für iOS, Android & Web.',
    sourcePills: ['Free Tier', 'Optionales Lifetime', 'Instagram Reels', 'TikTok', 'Pinterest & Websites'],
    heroScreen: '/images/landing-recipe-collection-de.webp',
    heroScreenAlt: 'TasteBuddy Rezeptsammlung auf Deutsch ohne Abo-Zwang',
    highlightsHeading: 'Warum TasteBuddy für alle passt, die keine Abo-Falle wollen',
    highlights: [
      {
        title: 'Free Tier oder einmalig Lifetime',
        body: 'Starte ohne Kreditkarte im Free Tier. Wochenplan & Einkaufsliste sind für alle enthalten. Wenn du unbegrenzte Importe dauerhaft ohne wiederkehrende Kosten willst, wähle einfach die optionale Lifetime-Einmalzahlung.',
      },
      {
        title: 'Ein Konto für iOS, Android & Web',
        body: 'Anders als klassische Einmalkauf-Apps musst du TasteBuddy nicht für jedes Gerät neu kaufen – dein Kochbuch synchronisiert automatisch zwischen iPhone, Android und Browser.',
      },
      {
        title: 'Modernes Importieren + Knuspr-Integration',
        body: 'Importiere aus Instagram Reels, TikTok, Pinterest, Websites, Screenshots und PDFs – inklusive Wochenplan, Einkaufsliste und Knuspr-Integration für deinen Wocheneinkauf.',
      },
    ],
    stepsEyebrow: 'In 3 Schritten zu deinem eigenen Kochbuch',
    stepsHeading: 'Teilen. Sammeln. Kochen & Einkaufen.',
    steps: [
      {
        badge: '01 · Teilen',
        title: 'Alle Rezepte an einem Ort sammeln',
        body: 'Teile Links aus Instagram Reels, TikTok, Pinterest und Websites oder importiere Screenshots, PDFs und abfotografierte Familienrezepte.',
      },
      {
        badge: '02 · TasteBuddy',
        title: 'Deine Sammlung – sauber, offline & durchsuchbar',
        body: 'Durchsuche dein Kochbuch nach Zutaten, passe Portionen an und greife auf iPhone, Android und im Web offline auf deine Rezepte zu.',
      },
      {
        badge: '03 · Kochen & Einkaufen',
        title: 'Wochenplan, Einkaufsliste & Knuspr-Integration',
        body: 'Plane deine Woche aus deinen eigenen Rezepten, übernimm Zutaten auf die Einkaufsliste inkl. Knuspr-Integration und koche im übersichtlichen Kochmodus.',
      },
    ],
    hidePricingNoSubLink: true,
    faqHeading: 'Häufige Fragen zur Rezept-App ohne Abo',
    faqs: [
      {
        question: 'Kann ich TasteBuddy wirklich ohne laufendes Abo nutzen?',
        answer:
          'Ja. Du kannst TasteBuddy dauerhaft kostenlos im Free Tier nutzen (mit begrenzten Importen, Kochbüchern, Suche, Portionsanpassung und Offline-Zugriff) oder alle Premium-Funktionen optional per einmaligem Lifetime-Kauf ohne Abo-Zwang freischalten.',
      },
      {
        question: 'Welche Preisoptionen gibt es bei TasteBuddy?',
        answer:
          'Es gibt drei transparente Optionen: 1) Free Tier (0 €), 2) Premium Jahresabo für 29,99 €/Jahr inklusive 7-Tage Free Trial und 3) optionales Lifetime gegen Einmalzahlung (aktueller Einmalpreis direkt im App Store und bei Google Play).',
      },
      {
        question: 'Muss ich die App für iPhone, Android und Web getrennt kaufen?',
        answer:
          'Nein. Dein TasteBuddy-Konto funktioniert geräteübergreifend auf iOS, Android und in der Web-App – anders als bei Apps, die pro Plattform separat abgerechnet werden.',
      },
      {
        question: 'Welche Funktionen sind in Premium / Lifetime enthalten?',
        answer:
          'Du erhältst unbegrenzte Rezept-Importe aus Instagram Reels, TikTok, Pinterest, Websites, Screenshots & PDFs sowie Wochenplan, Einkaufsliste inkl. Knuspr-Integration, Kochmodus mit Timern, Rezeptübersetzung, Einheitenumrechnung und geschätzte Nährwerte.',
      },
      {
        question: 'Wie unterscheidet sich TasteBuddy von Paprika oder Chefkoch?',
        answer:
          'TasteBuddy verbindet modernen Social-Import (Instagram Reels, TikTok, Pinterest) mit Website- und Screenshot-Import, geräteübergreifendem Sync sowie Wochenplan, Einkaufsliste & Knuspr-Integration – und bleibt dabei wahlweise abo-frei per Lifetime-Option.',
      },
    ],
    closingHeading: 'Dein Kochbuch gehört dir – ohne Abo-Zwang.',
    closingBody:
      'Starte kostenlos auf iPhone, Android oder im Web und entscheide erst später zwischen Jahresabo (29,99 €, 7 Tage gratis) oder einmaligem Lifetime.',
    relatedLinks: [
      { label: 'Instagram Rezepte speichern', href: '/de/import/instagram/' },
      { label: 'TikTok Rezepte speichern', href: '/de/import/tiktok/' },
      { label: 'TasteBuddy vs. Paprika', href: '/de/comparisons/tastebuddy-vs-paprika/' },
      { label: 'Die besten Apps zum Rezepte speichern', href: '/de/best/apps-to-save-recipes/' },
    ],
    featureList: [
      'Free Tier zum kostenlosen Starten',
      'Optionales Lifetime gegen Einmalzahlung ohne Abo-Zwang',
      'Premium Jahresabo 29,99 €/Jahr inkl. 7-Tage Free Trial',
      'Import aus Instagram Reels, TikTok, Pinterest, Websites, Screenshots & PDFs',
      'Wochenplan, Einkaufsliste & Knuspr-Integration auf iOS, Android & Web',
    ],
  },
};
