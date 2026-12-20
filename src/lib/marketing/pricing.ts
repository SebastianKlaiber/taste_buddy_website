import type { SiteLocale } from '../i18n';

export interface PricingTier {
  id: 'free' | 'annual' | 'lifetime';
  name: string;
  badge?: string;
  price: string;
  period: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export interface PricingLocaleCopy {
  eyebrow: string;
  heading: string;
  intro: string;
  tiers: PricingTier[];
  deHighlight?: {
    label: string;
    body: string;
  };
  ctaPrimary: string;
  ctaWeb: string;
  noSubLink?: {
    label: string;
    href: string;
  };
  footnote: string;
}

export const pricingCopy: Record<SiteLocale, PricingLocaleCopy> = {
  en: {
    eyebrow: 'Transparent pricing',
    heading: 'Start free. Upgrade only if you want more.',
    intro:
      'Save recipes for free, try Premium with a 7-day free trial, or unlock Lifetime with a one-time payment—no subscription lock-in.',
    tiers: [
      {
        id: 'free',
        name: 'Free',
        price: '$0',
        period: 'Free to start',
        summary: 'Ideal for trying TasteBuddy on iPhone, Android, and Web.',
        features: [
          'Save recipes from Instagram Reels, TikTok, Pinterest & websites (limited imports)',
          'Searchable cookbooks & serving adjustments',
          'Offline recipe access & cross-device sync',
          'Weekly Meal Plan, Shopping List & step-by-step Cooking Mode',
        ],
      },
      {
        id: 'annual',
        name: 'Premium Annual',
        badge: '7-day free trial',
        price: '$29.99',
        period: 'per year',
        summary: 'For everyone who saves a lot of recipes: no import limits.',
        highlighted: true,
        features: [
          'Unlimited imports from Instagram Reels, TikTok, Pinterest, websites, screenshots & PDFs',
          'Recipe translation & automatic unit conversion',
          'Everything in Free, including Meal Plan, Shopping List & Cooking Mode',
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime (Optional)',
        badge: 'No subscription required',
        price: 'One-time',
        period: 'Pay once, keep forever',
        summary: 'Prefer a recipe app without recurring bills? Unlock all Premium features permanently.',
        features: [
          'Every Premium feature included without recurring renewals',
          'Works across iOS, Android, and the Web App',
          'Current one-time price shown directly in the App Store & Google Play',
        ],
      },
    ],
    ctaPrimary: 'Start free in TasteBuddy',
    ctaWeb: 'Or open the Web App',
    footnote: 'Cancel anytime during the 7-day free trial before renewal. Store prices may vary slightly by region.',
  },
  de: {
    eyebrow: 'Transparente Preise',
    heading: 'Kostenlos starten – ganz ohne Abo-Zwang.',
    intro:
      'Teste TasteBuddy gratis, nutze das Jahresabo mit 7-Tage Free Trial oder entscheide dich für das optionale Lifetime-Paket per Einmalzahlung.',
    tiers: [
      {
        id: 'free',
        name: 'Free',
        price: '0 €',
        period: 'Kostenlos starten',
        summary: 'Zum Ausprobieren auf iPhone, Android und im Browser.',
        features: [
          'Rezepte aus Instagram Reels, TikTok, Pinterest & Websites speichern (begrenzte Importe)',
          'Durchsuchbare Kochbücher & Portionsanpassung',
          'Offline-Zugriff & Synchronisierung über alle Geräte',
          'Wochenplan, Einkaufsliste mit Knuspr-Integration & Kochmodus',
        ],
      },
      {
        id: 'annual',
        name: 'Premium Jahresabo',
        badge: '7-Tage Free Trial',
        price: '29,99 €',
        period: 'pro Jahr',
        summary: 'Für alle, die viele Rezepte speichern: ohne Import-Limit.',
        highlighted: true,
        features: [
          'Unbegrenzte Importe aus Instagram Reels, TikTok, Pinterest, Websites, Screenshots & PDFs',
          'Rezeptübersetzung & automatische Einheitenumrechnung',
          'Alles aus Free, inklusive Wochenplan, Einkaufsliste & Kochmodus',
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime (Optional)',
        badge: 'Kein Abo-Zwang',
        price: 'Einmalig',
        period: 'Einmal zahlen, dauerhaft nutzen',
        summary: 'Für alle, die eine Rezept-App ohne laufendes Abo möchten.',
        features: [
          'Alle Premium-Funktionen dauerhaft freigeschaltet',
          'Funktioniert auf iOS, Android & Web',
          'Aktueller Einmalpreis transparent im App Store & bei Google Play',
        ],
      },
    ],
    deHighlight: {
      label: 'In Deutschland inklusive',
      body: 'Verbinde Wochenplan und Einkaufsliste direkt mit der Knuspr-Integration – fehlende Zutaten landen deutlich schneller im Warenkorb.',
    },
    ctaPrimary: 'Kostenlos mit TasteBuddy starten',
    ctaWeb: 'Oder Web-App öffnen',
    noSubLink: {
      label: 'Mehr zur Rezept-App ohne Abo',
      href: '/rezept-app-ohne-abo/',
    },
    footnote: 'Während der 7-tägigen Testphase jederzeit kündbar. Verbindliche Preise siehst du direkt im App Store und bei Google Play.',
  },
  es: {
    eyebrow: 'Precios transparentes',
    heading: 'Empieza gratis. Sin obligación de suscripción.',
    intro:
      'Guarda recetas gratis, prueba Premium 7 días sin coste o elige el acceso Lifetime de pago único.',
    tiers: [
      {
        id: 'free',
        name: 'Free',
        price: '0 €',
        period: 'Empieza gratis',
        summary: 'Ideal para probar TasteBuddy en iPhone, Android y Web.',
        features: [
          'Importaciones limitadas desde Instagram Reels, TikTok, Pinterest y sitios web',
          'Recetarios con búsqueda y ajuste de porciones',
          'Acceso sin conexión y sincronización entre dispositivos',
          'Plan semanal, lista de compras y modo cocina paso a paso',
        ],
      },
      {
        id: 'annual',
        name: 'Premium Anual',
        badge: '7 días gratis',
        price: '29,99 €',
        period: 'al año',
        summary: 'Para quien guarda muchas recetas: sin límite de importaciones.',
        highlighted: true,
        features: [
          'Importaciones ilimitadas desde Instagram Reels, TikTok, Pinterest, webs, capturas y PDF',
          'Traducción de recetas y conversión automática de unidades',
          'Todo lo de Free, incluido plan semanal, lista de compras y modo cocina',
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime (Opcional)',
        badge: 'Pago único',
        price: 'Pago único',
        period: 'Sin suscripción obligatoria',
        summary: 'Desbloquea todas las funciones Premium con un solo pago.',
        features: [
          'Todas las funciones Premium sin renovaciones recurrentes',
          'Funciona en iOS, Android y aplicación web',
          'Precio único visible directamente en App Store y Google Play',
        ],
      },
    ],
    ctaPrimary: 'Empezar gratis',
    ctaWeb: 'O abrir la app web',
    footnote: 'Cancela en cualquier momento durante la prueba de 7 días. Los precios pueden variar según la tienda.',
  },
  fr: {
    eyebrow: 'Tarifs transparents',
    heading: 'Commencez gratuitement, sans abonnement imposé.',
    intro:
      'Enregistrez vos premières recettes gratuitement, essayez Premium pendant 7 jours ou choisissez l’option Lifetime en paiement unique.',
    tiers: [
      {
        id: 'free',
        name: 'Gratuit',
        price: '0 €',
        period: 'Pour démarrer',
        summary: 'Idéal pour découvrir TasteBuddy sur iPhone, Android et Web.',
        features: [
          'Imports limités depuis Instagram Reels, TikTok, Pinterest et sites web',
          'Livres de recettes avec recherche et ajustement des portions',
          'Accès hors ligne et synchronisation multi-appareils',
          'Planning de repas, liste de courses et mode cuisine pas à pas',
        ],
      },
      {
        id: 'annual',
        name: 'Premium Annuel',
        badge: 'Essai gratuit 7 jours',
        price: '29,99 €',
        period: 'par an',
        summary: 'Pour celles et ceux qui enregistrent beaucoup de recettes : sans limite d’imports.',
        highlighted: true,
        features: [
          'Imports illimités depuis Instagram Reels, TikTok, Pinterest, sites, captures et PDF',
          'Traduction des recettes et conversion automatique des unités',
          'Tout ce qui est inclus en version gratuite, dont le planning, la liste de courses et le mode cuisine',
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime (Optionnel)',
        badge: 'Sans abonnement',
        price: 'Paiement unique',
        period: 'Payez une fois',
        summary: 'Débloquez définitivement toutes les fonctions Premium sans abonnement récurrent.',
        features: [
          'Toutes les fonctionnalités Premium sans renouvellement',
          'Disponible sur iOS, Android et application web',
          'Tarif unique affiché dans l’App Store et sur Google Play',
        ],
      },
    ],
    ctaPrimary: 'Essayer gratuitement',
    ctaWeb: 'Ou ouvrir l’app web',
    footnote: 'Annulable à tout moment pendant l’essai gratuit de 7 jours. Tarifs définitifs dans les stores.',
  },
  pt: {
    eyebrow: 'Preços transparentes',
    heading: 'Comece grátis, sem assinatura obrigatória.',
    intro:
      'Salve receitas gratuitamente, teste o Premium por 7 dias grátis ou escolha o plano Lifetime com pagamento único.',
    tiers: [
      {
        id: 'free',
        name: 'Grátis',
        price: '0 €',
        period: 'Para começar',
        summary: 'Ideal para testar o TasteBuddy no iPhone, Android e Web.',
        features: [
          'Importações limitadas do Instagram Reels, TikTok, Pinterest e sites',
          'Livros de receitas com busca e ajuste de porções',
          'Acesso offline e sincronização entre dispositivos',
          'Plano semanal, lista de compras e modo cozinha passo a passo',
        ],
      },
      {
        id: 'annual',
        name: 'Premium Anual',
        badge: '7 dias grátis',
        price: '29,99 €',
        period: 'por ano',
        summary: 'Para quem salva muitas receitas: sem limite de importações.',
        highlighted: true,
        features: [
          'Importações ilimitadas do Instagram Reels, TikTok, Pinterest, sites, prints e PDFs',
          'Tradução de receitas e conversão automática de unidades',
          'Tudo do plano Grátis, incluindo plano semanal, lista de compras e modo cozinha',
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime (Opcional)',
        badge: 'Pagamento único',
        price: 'Pagamento único',
        period: 'Sem assinatura recorrente',
        summary: 'Libere todos os recursos Premium de forma definitiva com um pagamento único.',
        features: [
          'Todos os recursos Premium sem renovação recorrente',
          'Funciona no iOS, Android e app web',
          'Valor único exibido diretamente na App Store e Google Play',
        ],
      },
    ],
    ctaPrimary: 'Começar grátis',
    ctaWeb: 'Ou abrir o app web',
    footnote: 'Cancele quando quiser durante os 7 dias de teste. Valores finais exibidos na App Store e Google Play.',
  },
  ro: {
    eyebrow: 'Prețuri transparente',
    heading: 'Începe gratuit, fără abonament obligatoriu.',
    intro:
      'Salvează rețete gratuit, încearcă Premium 7 zile gratuit sau alege opțiunea Lifetime cu plată unică.',
    tiers: [
      {
        id: 'free',
        name: 'Gratuit',
        price: '0 €',
        period: 'Începe gratuit',
        summary: 'Ideal pentru a testa TasteBuddy pe iPhone, Android și Web.',
        features: [
          'Importuri limitate din Instagram Reels, TikTok, Pinterest și site-uri',
          'Cărți de bucate cu căutare și ajustarea porțiilor',
          'Acces offline și sincronizare între dispozitive',
          'Plan săptămânal, listă de cumpărături și mod de gătit pas cu pas',
        ],
      },
      {
        id: 'annual',
        name: 'Premium Anual',
        badge: '7 zile gratuit',
        price: '29,99 €',
        period: 'pe an',
        summary: 'Pentru cine salvează multe rețete: fără limită de importuri.',
        highlighted: true,
        features: [
          'Importuri nelimitate din Instagram Reels, TikTok, Pinterest, site-uri, capturi și PDF-uri',
          'Traducerea rețetelor și conversia automată a unităților',
          'Tot ce include varianta gratuită, inclusiv plan săptămânal, listă de cumpărături și mod de gătit',
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime (Opțional)',
        badge: 'Fără abonament',
        price: 'Plată unică',
        period: 'Plătești o singură dată',
        summary: 'Deblochezi definitiv toate funcțiile Premium fără reînnoiri recurente.',
        features: [
          'Toate funcțiile Premium fără abonament recurent',
          'Disponibil pe iOS, Android și aplicația web',
          'Prețul unic este afișat direct în App Store și Google Play',
        ],
      },
    ],
    ctaPrimary: 'Începe gratuit',
    ctaWeb: 'Sau deschide aplicația web',
    footnote: 'Anulezi oricând în cele 7 zile de testare gratuită. Prețurile finale apar în App Store și Google Play.',
  },
};
