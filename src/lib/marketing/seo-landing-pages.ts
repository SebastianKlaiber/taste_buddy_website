import { SITE_URL } from './app-links';
import type { SiteLocale } from '../i18n';

export type SeoLandingSlug =
  | 'instagram-rezepte-speichern'
  | 'tiktok-rezepte-speichern'
  | 'rezept-app-ohne-abo'
  | 'save-instagram-recipes'
  | 'recime-alternative';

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
  'instagram-rezepte-speichern': {
    slug: 'instagram-rezepte-speichern',
    locale: 'de',
    path: '/instagram-rezepte-speichern/',
    ctaSlug: 'seo-instagram-de',
    title: 'Instagram Rezepte speichern: Reels als Rezept | TasteBuddy',
    description:
      'Speichere Instagram Reels & Posts per Teilen-Menü als klares Rezept mit Zutaten, Wochenplan, Einkaufsliste & Knuspr-Integration. Kostenlos testen.',
    alternates: {
      en: `${SITE_URL}/save-instagram-recipes/`,
      de: `${SITE_URL}/instagram-rezepte-speichern/`,
      'x-default': `${SITE_URL}/save-instagram-recipes/`,
    },
    breadcrumbLabel: 'Instagram Rezepte speichern',
    eyebrow: 'Instagram Reels & Posts',
    h1: 'Instagram Rezepte speichern – statt sie im Gespeichert-Ordner zu verlieren.',
    intro:
      'Teile ein Instagram Reel oder einen Rezept-Post direkt an TasteBuddy. Aus Captions, verlinkten Blogs oder Story-Screenshots wird in Sekunden ein sauberes Rezept mit Zutaten, Portionen, Wochenplan und Einkaufsliste inkl. Knuspr-Integration.',
    sourcePills: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs'],
    heroScreen: '/images/tastebuddy-rezepte-speichern.webp',
    heroScreenAlt: 'Instagram Reel über das Teilen-Menü in TasteBuddy als Rezept speichern',
    heroShareCard: '/images/share-card-de.webp',
    highlightsHeading: 'Warum TasteBuddy besser ist als Instagrams Gespeichert-Ordner',
    highlights: [
      {
        title: 'Zutaten & Schritte ohne Video-Spulen',
        body: 'Statt mit nassen Händen ständig das Reel neu zu starten, liest du Zutaten und Schritte sauber geordnet – inklusive Portionsumrechnung und Kochmodus.',
      },
      {
        title: 'Dauerhaft sicher & offline verfügbar',
        body: 'Wird ein Reel gelöscht oder privat gestellt, bleibt dein gespeichertes Rezept trotzdem in deinem Kochbuch – durchsuchbar nach Zutat und jederzeit offline lesbar.',
      },
      {
        title: 'Wochenplan, Einkaufsliste & Knuspr',
        body: 'Übertrage gespeicherte Instagram-Rezepte direkt in deinen Wochenplan und deine Einkaufsliste – in Deutschland sogar mit direkter Knuspr-Integration.',
      },
    ],
    stepsEyebrow: 'In 3 Schritten vom Reel zum Essen',
    stepsHeading: 'Teilen. Importieren. Kochen & Einkaufen.',
    steps: [
      {
        badge: '01 · Teilen',
        title: 'Reel in Instagram an TasteBuddy teilen',
        body: 'Tippe beim Instagram Reel oder Beitrag auf Teilen und wähle TasteBuddy – oder importiere bei ablaufenden Stories einfach einen Screenshot.',
      },
      {
        badge: '02 · TasteBuddy',
        title: 'Zutaten, Schritte & Quelle sauber strukturiert',
        body: 'TasteBuddy erstellt im Hintergrund dein fertiges Rezept inklusive Portionen, automatischer Einheitenumrechnung und gespeichertem Original-Link.',
      },
      {
        badge: '03 · Kochen & Einkaufen',
        title: 'Planen, einkaufen und entspannt kochen',
        body: 'Setze das Gericht auf deinen Wochenplan, übernimm alle Zutaten auf die Einkaufsliste (inkl. Knuspr-Integration) und koche Schritt für Schritt im Kochmodus.',
      },
    ],
    faqHeading: 'Häufige Fragen zu Instagram-Rezepten',
    faqs: [
      {
        question: 'Wie speichere ich ein Rezept aus einem Instagram Reel?',
        answer:
          'Tippe in Instagram beim Reel oder Beitrag auf das Teilen-Symbol und wähle TasteBuddy aus dem Teilen-Menü. Alternativ kopierst du den Link und fügst ihn in TasteBuddy ein. Die App erstellt daraus ein bearbeitbares Rezept mit Zutaten und Schritten.',
      },
      {
        question: 'Funktionieren auch Instagram Stories und Karussell-Posts?',
        answer:
          'Ja. Bei Instagram Stories oder Bild-Karussells ohne Link machst du einfach einen Screenshot und importierst das Bild direkt in TasteBuddy – bevor die Story nach 24 Stunden verschwindet.',
      },
      {
        question: 'Was kostet TasteBuddy?',
        answer:
          'Du kannst TasteBuddy kostenlos im Free Tier starten. TasteBuddy Premium kostet 29,99 €/Jahr inklusive 7-Tage Free Trial. Wenn du kein Abo möchtest, gibt es optional ein einmaliges Lifetime-Paket ohne Abo-Zwang.',
      },
      {
        question: 'Kann ich Zutaten aus Instagram-Rezepten direkt über Knuspr bestellen?',
        answer:
          'Ja. In Deutschland verbindet TasteBuddy deinen Wochenplan und deine Einkaufsliste direkt mit der Knuspr-Integration, sodass fehlende Zutaten deutlich schneller im Warenkorb landen.',
      },
      {
        question: 'Läuft TasteBuddy auf iPhone, Android und im Browser?',
        answer:
          'Ja. Deine gespeicherten Instagram-Rezepte synchronisieren automatisch zwischen iOS, Android und der TasteBuddy Web-App.',
      },
    ],
    closingHeading: 'Dein nächstes Instagram-Rezept landet heute auf dem Tisch.',
    closingBody:
      'Starte kostenlos im Free Tier – mit 7-Tage Free Trial für Premium oder optionalem Lifetime ohne Abo-Zwang.',
    relatedLinks: [
      { label: 'TikTok Rezepte speichern', href: '/tiktok-rezepte-speichern/' },
      { label: 'Rezept-App ohne Abo', href: '/rezept-app-ohne-abo/' },
      { label: 'So funktioniert TasteBuddy', href: '/de/so-funktioniert-es/' },
      { label: 'Rezept-App mit Einkaufsliste', href: '/de/solutions/recipe-app-with-shopping-list/' },
    ],
    featureList: [
      'Instagram Reels & Posts per Teilen-Menü speichern',
      'TikTok, Pinterest, Websites & Screenshots importieren',
      'Durchsuchbares Kochbuch & Offline-Zugriff',
      'Wochenplan, Einkaufsliste & Knuspr-Integration',
      'Free Tier, Jahresabo 29,99 € (7-Tage Free Trial) oder optionales Lifetime',
    ],
  },

  'tiktok-rezepte-speichern': {
    slug: 'tiktok-rezepte-speichern',
    locale: 'de',
    path: '/tiktok-rezepte-speichern/',
    ctaSlug: 'seo-tiktok-de',
    title: 'TikTok Rezepte speichern: Videos als Kochrezept | TasteBuddy',
    description:
      'TikTok-Rezepte per Teilen-Menü in Sekunden speichern: Zutaten, Schritte, Wochenplan, Einkaufsliste & Knuspr-Integration statt endlos Videos spulen.',
    breadcrumbLabel: 'TikTok Rezepte speichern',
    eyebrow: 'TikTok Rezept-Import',
    h1: 'TikTok Rezepte speichern – und endlich ohne Pausieren nachkochen.',
    intro:
      'Schluss mit vergessenen TikTok-Favoriten und hektischem Zurückspulen am Herd. Teile ein TikTok-Video direkt an TasteBuddy und erhalte ein klares Rezept mit Zutaten, Schritten, Wochenplan und Einkaufsliste inkl. Knuspr-Integration.',
    sourcePills: ['TikTok', 'Instagram Reels', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs'],
    heroScreen: '/images/tastebuddy-rezepte-speichern.webp',
    heroScreenAlt: 'TikTok Rezept über das Teilen-Menü in TasteBuddy speichern',
    heroShareCard: '/images/share-card-de.webp',
    videoDemo: {
      src: '/videos/tiktok_import_demo.mp4',
      caption: 'Live-Beispiel: TikTok-Link teilen und direkt als strukturiertes Rezept mit Zutaten und Schritten speichern.',
      ariaLabel: 'Videobeispiel zum Speichern eines TikTok-Rezepts in TasteBuddy',
    },
    highlightsHeading: 'Vom 30-Sekunden-Clip zum entspannten Feierabendessen',
    highlights: [
      {
        title: 'Weiterscrollen während dem Import',
        body: 'Tippe in TikTok auf Teilen → TasteBuddy. Das Rezept entsteht im Hintergrund – auf dem iPhone siehst du den Fortschritt sogar direkt als Live-Aktivität.',
      },
      {
        title: 'Zutaten suchen & Portionen anpassen',
        body: 'Finde jedes gespeicherte TikTok-Rezept in Sekunden nach Zutat oder Titel, skaliere Portionen mit einem Tipp und rechne US-Cups automatisch in Gramm um.',
      },
      {
        title: 'Direkt in Wochenplan, Einkaufsliste & Knuspr',
        body: 'Mache aus deinen TikTok-Ideen einen konkreten Wochenplan und übernimm alle Zutaten automatisch auf deine Einkaufsliste – in Deutschland inkl. Knuspr-Integration.',
      },
    ],
    stepsEyebrow: 'In 3 Schritten vom TikTok zum Abendessen',
    stepsHeading: 'Teilen. Importieren. Kochen & Einkaufen.',
    steps: [
      {
        badge: '01 · Teilen',
        title: 'TikTok-Video an TasteBuddy senden',
        body: 'Öffne das Rezeptvideo in TikTok, tippe auf Teilen und wähle TasteBuddy – oder füge den Link bzw. die verlinkte Blog-URL direkt in der App ein.',
      },
      {
        badge: '02 · TasteBuddy',
        title: 'Aus Video & Caption wird eine Rezeptkarte',
        body: 'Zutaten, Mengen, Schritte und der Link zum Originalvideo landen strukturiert in deinem Kochbuch – komplett bearbeitbar und offline verfügbar.',
      },
      {
        badge: '03 · Kochen & Einkaufen',
        title: 'Wochenplan, Einkaufsliste & Kochmodus',
        body: 'Plane das Rezept für diese Woche, nutze die Einkaufsliste inkl. Knuspr-Integration und arbeite jeden Schritt entspannt mit Timern im Kochmodus ab.',
      },
    ],
    faqHeading: 'Häufige Fragen zum Speichern von TikTok-Rezepten',
    faqs: [
      {
        question: 'Wie speichere ich TikTok-Rezepte als geschriebenes Rezept?',
        answer:
          'Tippe in der TikTok-App auf Teilen und wähle TasteBuddy aus dem Teilen-Menü. TasteBuddy liest die verfügbaren Rezeptdetails aus und speichert Zutaten, Zubereitungsschritte und die Originalquelle übersichtlich in deinem Kochbuch.',
      },
      {
        question: 'Was passiert, wenn die Mengenangaben im Link-in-Bio stehen?',
        answer:
          'Kein Problem: Kopiere einfach die verlinkte Website-URL des Foodblogs und teile oder füge sie in TasteBuddy ein. Auch fehlende Details lassen sich jederzeit schnell ergänzen.',
      },
      {
        question: 'Kann ich TikTok-Rezepte kostenlos speichern?',
        answer:
          'Ja. Du startest kostenlos im Free Tier mit begrenzten Importen. Für unbegrenzte Importe, Wochenplan, Einkaufsliste inkl. Knuspr-Integration und Kochmodus gibt es das Jahresabo für 29,99 € (inkl. 7-Tage Free Trial) oder optionales Lifetime ohne Abo-Zwang.',
      },
      {
        question: 'Bleiben meine Rezepte erhalten, wenn das TikTok gelöscht wird?',
        answer:
          'Ja. Sobald das Rezept in TasteBuddy gespeichert ist, gehört der Eintrag zu deiner persönlichen Sammlung und bleibt auch offline abrufbar.',
      },
      {
        question: 'Funktioniert der TikTok-Import auf iPhone, Android und im Web?',
        answer:
          'Ja. TasteBuddy ist für iOS, Android und als Web-App verfügbar und synchronisiert dein gesamtes Kochbuch automatisch zwischen allen Geräten.',
      },
    ],
    closingHeading: 'Speichere das nächste TikTok-Rezept in 5 Sekunden.',
    closingBody:
      'Kostenlos testen auf iOS, Android und im Web – mit 7-Tage Free Trial oder optionalem Lifetime ohne Abo.',
    relatedLinks: [
      { label: 'Instagram Rezepte speichern', href: '/instagram-rezepte-speichern/' },
      { label: 'Rezept-App ohne Abo', href: '/rezept-app-ohne-abo/' },
      { label: 'Rezepte organisieren', href: '/de/solutions/organize-saved-recipes/' },
      { label: 'Beste Apps zum Rezepte speichern', href: '/de/best/apps-to-save-recipes/' },
    ],
    featureList: [
      'TikTok-Rezepte per Teilen-Menü importieren',
      'Instagram Reels, Pinterest, Websites & Screenshots speichern',
      'Portionsanpassung, Einheitenumrechnung & Kochmodus',
      'Wochenplan, Einkaufsliste & Knuspr-Integration',
      'Free Tier, Jahresabo 29,99 € (7-Tage Free Trial) oder optionales Lifetime',
    ],
  },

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
        body: 'Starte ohne Kreditkarte im Free Tier. Wenn du unbegrenzte Importe, Wochenplan & Einkaufsliste dauerhaft ohne wiederkehrende Kosten willst, wähle einfach die optionale Lifetime-Einmalzahlung.',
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
      { label: 'Instagram Rezepte speichern', href: '/instagram-rezepte-speichern/' },
      { label: 'TikTok Rezepte speichern', href: '/tiktok-rezepte-speichern/' },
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

  'save-instagram-recipes': {
    slug: 'save-instagram-recipes',
    locale: 'en',
    path: '/save-instagram-recipes/',
    ctaSlug: 'seo-instagram-en',
    title: 'Save Instagram Recipes: Turn Reels Into Cookbooks | TasteBuddy',
    description:
      'Save Instagram Reels and recipe posts in one tap. TasteBuddy turns captions, links, and screenshots into a searchable cookbook, meal plan & grocery list.',
    alternates: {
      en: `${SITE_URL}/save-instagram-recipes/`,
      de: `${SITE_URL}/instagram-rezepte-speichern/`,
      'x-default': `${SITE_URL}/save-instagram-recipes/`,
    },
    breadcrumbLabel: 'Save Instagram Recipes',
    eyebrow: 'Instagram Reels & Posts',
    h1: 'Save Instagram recipes in one tap—and actually cook them.',
    intro:
      'Stop losing great Reels inside endless Instagram Saved folders. Share any Instagram Reel or post straight to TasteBuddy to get clean ingredients, step-by-step instructions, meal plans, and shopping lists across iOS, Android, and Web.',
    sourcePills: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs'],
    heroScreen: '/images/tastebuddy-save-recipes.webp',
    heroScreenAlt: 'Sharing an Instagram recipe Reel directly to TasteBuddy',
    heroShareCard: '/images/share-card.webp',
    highlightsHeading: 'Built for the recipes you actually find on Instagram',
    highlights: [
      {
        title: 'Share sheet import without breaking your scroll',
        body: 'Tap Share in Instagram, pick TasteBuddy, and keep scrolling. Your recipe builds in the background—with iOS Live Activity progress on your Lock Screen.',
      },
      {
        title: 'Works for Reels, captions, linked blogs & Stories',
        body: 'Extract ingredients from Reel captions or linked food blogs—and screenshot expiring Stories or carousel slides to import them just as cleanly.',
      },
      {
        title: 'From saved Reel to weekly plan and grocery list',
        body: 'Search your personal cookbook by ingredient, scale servings, convert cups to grams, drop meals into your weekly plan, and cook hands-free with timers.',
      },
    ],
    stepsEyebrow: '3 steps from Instagram Reel to dinner',
    stepsHeading: 'Share. Save in TasteBuddy. Cook & shop.',
    steps: [
      {
        badge: '01 · Share',
        title: 'Send any Instagram Reel or post to TasteBuddy',
        body: 'Tap Share on an Instagram Reel or recipe post and select TasteBuddy—or import a screenshot from an Instagram Story before it expires.',
      },
      {
        badge: '02 · TasteBuddy',
        title: 'Clean ingredients, steps & original source',
        body: 'TasteBuddy turns the post into an editable, offline-ready recipe card with serving adjustments, unit conversion, and the original link attached.',
      },
      {
        badge: '03 · Cook & shop',
        title: 'Plan the week, shop faster & cook step by step',
        body: 'Add saved Instagram recipes to your weekly Meal Plan, generate a grouped Shopping List, and follow clear instructions with built-in timers in Cooking Mode.',
      },
    ],
    faqHeading: 'Instagram recipe saving FAQ',
    faqs: [
      {
        question: 'How do I save recipes from Instagram Reels without copy-pasting?',
        answer:
          'Tap the Share button on any public Instagram Reel or post and choose TasteBuddy from your iPhone or Android share sheet. You can also paste the link in the TasteBuddy web app.',
      },
      {
        question: 'Can I save recipes from Instagram Stories or carousel images?',
        answer:
          'Yes. Since Stories disappear after 24 hours and carousels often put ingredients on images, just take a screenshot and import the image into TasteBuddy.',
      },
      {
        question: 'What happens if the creator deletes the Instagram post later?',
        answer:
          'Your imported recipe stays safely stored in your personal TasteBuddy cookbook—editable, searchable, and available offline even if the original post disappears.',
      },
      {
        question: 'How much does TasteBuddy cost?',
        answer:
          'TasteBuddy has a Free tier to get started. TasteBuddy Premium is $29.99/year with a 7-day free trial—or choose the optional one-time Lifetime unlock with no subscription lock-in.',
      },
      {
        question: 'Does TasteBuddy work on iPhone, Android, and desktop web?',
        answer:
          'Yes. TasteBuddy syncs your saved Instagram, TikTok, Pinterest, and website recipes seamlessly across iOS, Android, and the Web App.',
      },
    ],
    closingHeading: 'Turn your Instagram saves into this week’s dinners.',
    closingBody:
      'Start free on iOS, Android, or the Web App—with a 7-day free trial for Annual ($29.99/yr) or optional one-time Lifetime.',
    relatedLinks: [
      { label: 'ReciMe alternative', href: '/recime-alternative/' },
      { label: 'Import recipes from TikTok', href: '/import/tiktok/' },
      { label: 'How TasteBuddy works', href: '/how-it-works/' },
      { label: 'Meal planning from saved recipes', href: '/features/meal-planning/' },
    ],
    featureList: [
      'Save Instagram Reels, posts, and Story screenshots',
      'Import from TikTok, Pinterest, websites, and PDFs',
      'Searchable cookbook with offline access and serving scaling',
      'Weekly Meal Plan, grouped Shopping List & Cooking Mode',
      'Free tier, $29.99/year (7-day free trial), or optional Lifetime',
    ],
  },

  'recime-alternative': {
    slug: 'recime-alternative',
    locale: 'en',
    path: '/recime-alternative/',
    ctaSlug: 'seo-recime-en',
    title: 'ReciMe Alternative: Fair Pricing & Lifetime Option | TasteBuddy',
    description:
      'Looking for a ReciMe alternative? Save recipes from Instagram Reels, TikTok, Pinterest & websites on iOS, Android & Web—with Free, $29.99/yr & Lifetime.',
    breadcrumbLabel: 'ReciMe Alternative',
    eyebrow: 'TasteBuddy vs. ReciMe',
    h1: 'A ReciMe alternative with transparent pricing and an optional Lifetime plan.',
    intro:
      'Love saving recipes from Instagram Reels and TikTok, but want fair pricing, an optional one-time Lifetime unlock, and full support for Pinterest, food blogs, screenshots, PDFs, and handwritten cards across iOS, Android, and Web? Meet TasteBuddy.',
    sourcePills: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs'],
    heroScreen: '/images/landing-recipe-detail.webp',
    heroScreenAlt: 'Clean structured recipe view in TasteBuddy on iPhone',
    highlightsHeading: 'Why cooks switch from ReciMe to TasteBuddy',
    highlights: [
      {
        title: 'Fair pricing—including a no-subscription Lifetime option',
        body: 'Start on the Free tier, go Premium Annual at $29.99/year (with a 7-day free trial), or unlock Lifetime once with no recurring subscription pressure.',
      },
      {
        title: 'Every source, not only social feeds',
        body: 'Import Instagram Reels, TikToks, Pinterest Pins, and food blogs alongside screenshots, PDFs, cookbook photos, and handwritten family cards in one clean cookbook.',
      },
      {
        title: 'True iOS, Android & Web parity',
        body: 'Full experience across iPhone (including Share Sheet & Lock Screen Live Activities), Android, and the browser Web App—built by an independent developer, with no ads.',
      },
    ],
    comparison: {
      heading: 'TasteBuddy vs. ReciMe at a glance',
      intro:
        'A straightforward overview based on public store listings and core daily workflows so you can pick the recipe organizer that fits your kitchen.',
      competitorName: 'ReciMe',
      rows: [
        {
          criterion: 'Pricing flexibility',
          tastebuddy: 'Free tier, Annual $29.99/yr (7-day free trial), or optional one-time Lifetime',
          competitor: 'Free download with recurring in-app subscription tiers',
        },
        {
          criterion: 'Social & web imports',
          tastebuddy: 'Instagram Reels, TikTok, Pinterest, websites & food blogs',
          competitor: 'Social media posts & web links',
        },
        {
          criterion: 'Offline & paper recipes',
          tastebuddy: 'Screenshots, PDFs, cookbook photos & handwritten recipe cards',
          competitor: 'Primarily centered on social video & web imports',
        },
        {
          criterion: 'Platforms & sync',
          tastebuddy: 'iOS, Android & Web App with full cross-device sync',
          competitor: 'iOS, Android (Android 12+) & Web',
        },
        {
          criterion: 'Meal planning & cooking',
          tastebuddy: 'Weekly Meal Plan, grouped Shopping List, Cooking Mode + Lock Screen timers',
          competitor: 'Meal planner & grocery list sorted by aisle or recipe',
        },
      ],
      note: 'Store pricing and app features can change over time—check the App Store or Google Play for current details.',
    },
    stepsEyebrow: 'Switch in 3 simple steps',
    stepsHeading: 'Share. Organize in TasteBuddy. Cook & shop.',
    steps: [
      {
        badge: '01 · Share',
        title: 'Capture your active recipes right away',
        body: 'Share Instagram Reels, TikToks, Pinterest Pins, or website URLs straight to TasteBuddy—or import screenshots and PDFs you already have on your phone.',
      },
      {
        badge: '02 · TasteBuddy',
        title: 'Keep every dish clean, searchable & editable',
        body: 'Search by ingredient, scale servings, convert units automatically, translate foreign-language recipes, and read your cookbook offline on any device.',
      },
      {
        badge: '03 · Cook & shop',
        title: 'Turn saved recipes into dinner',
        body: 'Pick meals for your Weekly Meal Plan, send ingredients to your Shopping List, and cook step by step with built-in timers in Cooking Mode.',
      },
    ],
    faqHeading: 'Switching from ReciMe FAQ',
    faqs: [
      {
        question: 'Why choose TasteBuddy as a ReciMe alternative?',
        answer:
          'TasteBuddy gives you one-tap importing for Instagram Reels, TikTok, Pinterest, websites, screenshots, and PDFs across iOS, Android, and Web—paired with transparent pricing ($29.99/year with a 7-day free trial) and an optional one-time Lifetime unlock with no forced subscription.',
      },
      {
        question: 'Does TasteBuddy have a free tier and a free trial?',
        answer:
          'Yes. You can start on TasteBuddy’s Free tier with limited imports, searchable cookbooks, serving scaling, and offline access. TasteBuddy Premium includes a 7-day free trial on the $29.99/year plan.',
      },
      {
        question: 'Can I buy TasteBuddy once without a recurring subscription?',
        answer:
          'Yes. Alongside the Free tier and $29.99/year plan, TasteBuddy offers an optional one-time Lifetime purchase so you never feel locked into a recurring bill.',
      },
      {
        question: 'How do I move my favorite recipes over from ReciMe?',
        answer:
          'Start by saving the 10–15 recipes you actually cook most often via their original Instagram, TikTok, Pinterest, or blog links—or import screenshots of custom dishes. Then send every new recipe straight to TasteBuddy.',
      },
      {
        question: 'Does TasteBuddy include meal planning and a grocery list?',
        answer:
          'Yes. TasteBuddy Premium (Annual or Lifetime) includes the Weekly Meal Plan, automatically grouped Shopping List, step-by-step Cooking Mode with timers, translation, and automatic unit conversion.',
      },
    ],
    closingHeading: 'Try the indie ReciMe alternative built for daily cooking.',
    closingBody:
      'Start free on iOS, Android, or Web—try Premium free for 7 days ($29.99/yr) or unlock Lifetime once.',
    relatedLinks: [
      { label: 'Save Instagram recipes', href: '/save-instagram-recipes/' },
      { label: 'Full TasteBuddy vs ReciMe comparison', href: '/comparisons/tastebuddy-vs-recime/' },
      { label: 'Best ReciMe alternatives overview', href: '/alternatives/recime/' },
      { label: 'Best apps to save recipes', href: '/best/apps-to-save-recipes/' },
    ],
    featureList: [
      'Save recipes from Instagram Reels, TikTok, Pinterest & websites',
      'Import screenshots, PDFs, and handwritten recipe cards',
      'Free tier, $29.99/year (7-day free trial), or optional one-time Lifetime',
      'Cross-platform sync on iOS, Android & Web App',
      'Weekly Meal Plan, Shopping List & Cooking Mode',
    ],
  },
};
