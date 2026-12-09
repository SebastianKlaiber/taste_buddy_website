import type { SiteLocale } from '../i18n';

export interface BringPathCard {
  badge: string;
  title: string;
  summary: string;
  steps: string[];
}

export interface BringHowToStep {
  label: string;
  title: string;
  body: string;
  detail: string;
  image: string;
  alt: string;
  stageTag: string;
}

export interface BringHighlight {
  title: string;
  body: string;
}

export interface BringFaqItem {
  question: string;
  answer: string;
}

export interface BringRelatedLink {
  label: string;
  href: string;
}

export interface BringIntegrationCopy {
  title: string;
  description: string;
  socialImage: string;
  socialImageAlt: string;
  homeLabel: string;
  guidesLabel: string;
  breadcrumbLabel: string;
  breadcrumbAria: string;
  eyebrow: string;
  h1: string;
  intro: string;
  iosAria: string;
  androidAria: string;
  webCta: string;
  heroPills: string[];
  heroVisualAria: string;
  heroLeftCaption: string;
  heroRightCaption: string;
  pathsEyebrow: string;
  pathsHeading: string;
  pathsIntro: string;
  paths: [BringPathCard, BringPathCard];
  stepsEyebrow: string;
  stepsHeading: string;
  stepsIntro: string;
  steps: BringHowToStep[];
  highlightsEyebrow: string;
  highlightsHeading: string;
  highlights: BringHighlight[];
  privacyEyebrow: string;
  privacyHeading: string;
  privacyBody: string;
  privacyPoints: string[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: BringFaqItem[];
  closingEyebrow: string;
  closingHeading: string;
  closingBody: string;
  relatedHeading: string;
  relatedLinks: BringRelatedLink[];
  howToTools: string[];
  featureList: string[];
}

export const bringIntegrationCopy: Record<SiteLocale, BringIntegrationCopy> = {
  en: {
    title: 'Send Recipes to Bring! Shopping List App | TasteBuddy',
    description:
      'Send recipe ingredients or your weekly meal plan from TasteBuddy straight to the Bring! shopping list app—no Bring! login needed, for iOS & Android.',
    socialImage: '/images/bring-integration-og.webp',
    socialImageAlt: 'TasteBuddy shopping list exported directly into the Bring! shopping list app',
    homeLabel: 'Home',
    guidesLabel: 'Guides & FAQ',
    breadcrumbLabel: 'Bring! Integration',
    breadcrumbAria: 'Breadcrumb',
    eyebrow: 'TasteBuddy × Bring! · v2.6.4+',
    h1: 'Send recipe ingredients straight to your Bring! shopping list.',
    intro:
      'Save recipes from Instagram, TikTok, Pinterest, food blogs, or screenshots in TasteBuddy—then hand off a single recipe or your entire weekly shopping list to the Bring! app in one tap, with quantities, units, and zero account linking.',
    iosAria: 'Download TasteBuddy on the App Store',
    androidAria: 'Get TasteBuddy on Google Play',
    webCta: 'Open Web App',
    heroPills: [
      'iOS & Android',
      'No Bring! login needed',
      'Scale servings first',
      'Shared household lists',
      '1-hour private snapshot',
    ],
    heroVisualAria: 'TasteBuddy shopping list flowing into the Bring! import screen with 8 recognized ingredients',
    heroLeftCaption: 'TasteBuddy shopping list',
    heroRightCaption: 'Bring! import view',
    pathsEyebrow: 'Two ways to export',
    pathsHeading: 'Export one recipe or your whole weekly meal plan.',
    pathsIntro:
      'Whether you are picking up ingredients for tonight’s dinner or doing a full weekend grocery run, TasteBuddy hands your items off to Bring! without manual retyping.',
    paths: [
      {
        badge: 'Path 01 · Single recipe',
        title: 'Directly from any recipe',
        summary: 'Great when you want to cook one saved dish and only buy the ingredients you do not already have at home.',
        steps: [
          'Open any saved recipe in TasteBuddy.',
          'Tap “Add to shopping list”, scale the servings, and check only the ingredients you need.',
          'Tap “Send to Bring!” to open the Bring! import screen right away.',
        ],
      },
      {
        badge: 'Path 02 · Full shopping list',
        title: 'From your TasteBuddy shopping list',
        summary: 'Ideal after planning several dinners in your TasteBuddy meal plan and collecting all ingredients in one list.',
        steps: [
          'Open the Shopping List tab in TasteBuddy.',
          'Tap the top-right menu (⋮) and choose “Send to Bring!”.',
          'All open items—including amounts and units—transfer to Bring! in one batch.',
        ],
      },
    ],
    stepsEyebrow: 'Step-by-step guide',
    stepsHeading: 'How to import recipes from TasteBuddy into Bring!',
    stepsIntro:
      'Make sure you have TasteBuddy v2.6.4 or newer and the Bring! app installed on your iPhone or Android device. The full transfer takes less than 15 seconds.',
    steps: [
      {
        label: 'Step 01 · Pick & scale',
        title: 'Open a recipe or build your weekly shopping list',
        body: 'Start from any recipe you saved from TikTok, Instagram, websites, or screenshots. Adjust servings directly on the recipe card or combine multiple planned meals in your TasteBuddy shopping list.',
        detail: 'Uncheck pantry staples like salt, oil, or spices before exporting so only what you actually need to buy goes to Bring!.',
        image: '/images/landing-recipe-detail.webp',
        alt: 'TasteBuddy recipe detail screen with ingredients and serving adjustment',
        stageTag: 'TasteBuddy · 01',
      },
      {
        label: 'Step 02 · Send to Bring!',
        title: 'Tap “Send to Bring!” in the recipe sheet or list menu',
        body: 'Inside a recipe, open “Add to shopping list” and choose “Send to Bring!”. On the full TasteBuddy shopping list, tap the three-dot menu (⋮) in the top right and select “Send to Bring!” to send every open item with quantities and units.',
        detail: 'No Bring! password, OAuth sign-in, or permanent account connection is required.',
        image: '/images/tastebuddy-shopping-list-bring.webp',
        alt: 'TasteBuddy shopping list grouped by supermarket aisle with the top-right menu to send items to Bring!',
        stageTag: 'TasteBuddy · 02',
      },
      {
        label: 'Step 03 · Confirm in Bring!',
        title: 'Choose your active Bring! list and add all ingredients',
        body: 'Bring! opens automatically on its official import screen with all recognized ingredients, quantities, and tile icons ready to go. Pick the Bring! list you want—such as your shared household list—and tap “Add ingredients”.',
        detail: 'Your partner or family sees the new items in Bring! immediately, organized with Bring!’s familiar icons.',
        image: '/images/bring-import-tastebuddy.webp',
        alt: 'Bring! shopping list import view displaying 8 TasteBuddy ingredients with quantities, icons, active list selector, and add button',
        stageTag: 'Bring! · 03',
      },
    ],
    highlightsEyebrow: 'Why cooks use both together',
    highlightsHeading: 'The best of TasteBuddy’s cookbook and Bring!’s grocery aisle.',
    highlights: [
      {
        title: 'Save from anywhere, shop in Bring!',
        body: 'Use TasteBuddy to capture recipes from Instagram Reels, TikTok, Pinterest, food blogs, PDFs, and handwritten cards—without giving up the shared Bring! list your household already loves.',
      },
      {
        title: 'Quantities & units stay intact',
        body: 'Scaled amounts like 250 g, 800 ml, or 5 sticks are passed cleanly into Bring!’s tile view so you never have to double-check quantities in the supermarket.',
      },
      {
        title: 'Built for shared households',
        body: 'Select any of your Bring! lists—Home, Weekly Shop, Party—right inside the Bring! import confirmation so everyone stays synced in real time.',
      },
      {
        title: 'Single dish or entire week',
        body: 'Export ingredients from one recipe card in seconds, or send all open items from your combined weekly meal plan in a single batch.',
      },
      {
        title: 'Works on iOS and Android',
        body: 'Available in TasteBuddy v2.6.4 and newer on both iPhone and Android via Bring!’s official import deeplink.',
      },
      {
        title: 'Zero setup friction',
        body: 'Skip API keys, account pairing, or extra subscriptions for the export bridge. Just tap “Send to Bring!” whenever you are ready to shop.',
      },
    ],
    privacyEyebrow: 'Privacy by design',
    privacyHeading: 'No Bring! account linking. Short-lived private snapshots.',
    privacyBody:
      'TasteBuddy never asks for your Bring! credentials and never accesses your private Bring! lists. When you tap “Send to Bring!”, TasteBuddy creates a temporary, unguessable snapshot URL solely for Bring!’s official recipe importer.',
    privacyPoints: [
      'Valid for 1 hour only—export links automatically expire after 60 minutes.',
      'Marked with noindex, nofollow so search engines never crawl or index your shopping list.',
      'Served with Cache-Control: no-store so temporary exports are never cached publicly.',
      'No personal account details are shared—only the list title and the ingredients you chose to export.',
    ],
    faqEyebrow: 'FAQ',
    faqHeading: 'Questions about TasteBuddy & Bring!',
    faqs: [
      {
        question: 'How do I send recipes from TasteBuddy to Bring!?',
        answer:
          'You have two options: open any recipe, tap “Add to shopping list”, scale servings, select the ingredients you need, and tap “Send to Bring!”. Or open your TasteBuddy shopping list, tap the menu (⋮) in the top right, and choose “Send to Bring!” to transfer all open items at once.',
      },
      {
        question: 'Do I need to connect my Bring! account or log in inside TasteBuddy?',
        answer:
          'No. TasteBuddy uses the official Bring! import deeplink, so you never have to enter your Bring! login or link accounts. Bring! simply opens directly on your phone with your ingredients ready to confirm.',
      },
      {
        question: 'Can I send an entire weekly meal plan to Bring! in one go?',
        answer:
          'Yes. Add all your planned recipes to your TasteBuddy shopping list first, check off what you already have at home, and then tap the menu (⋮) → “Send to Bring!”. Every remaining open item transfers together with its quantity and unit.',
      },
      {
        question: 'Can I pick which Bring! shopping list receives the ingredients?',
        answer:
          'Yes. When Bring! opens the import view, you can choose your active list at the bottom (for example your shared household list) before tapping “Add ingredients”.',
      },
      {
        question: 'Which devices and TasteBuddy version support Bring! export?',
        answer:
          'The Bring! integration works on both iOS (iPhone) and Android starting with TasteBuddy v2.6.4. Just make sure the Bring! shopping list app is installed on the same device.',
      },
      {
        question: 'How does TasteBuddy handle privacy when sending my shopping list to Bring!?',
        answer:
          'For each export, TasteBuddy generates a short-lived snapshot containing only the exported ingredients so Bring!’s official importer can read them. The link expires automatically after 1 hour and is served with noindex, nofollow and Cache-Control: no-store.',
      },
      {
        question: 'Can I also use TasteBuddy’s own shopping list without Bring!?',
        answer:
          'Absolutely. TasteBuddy includes its own categorized household shopping list across iOS, Android, and Web. The Bring! integration is completely optional for households that already shop with Bring!.',
      },
    ],
    closingEyebrow: 'Cook what you save',
    closingHeading: 'Turn saved recipes into a ready-to-shop Bring! list.',
    closingBody:
      'Download TasteBuddy for iOS or Android (v2.6.4+), import your favorite recipes from anywhere, and send ingredients straight to Bring! in one tap.',
    relatedHeading: 'Explore more TasteBuddy guides',
    relatedLinks: [
      { label: 'How TasteBuddy works', href: '/how-it-works/' },
      { label: 'Recipe app with shopping list', href: '/solutions/recipe-app-with-shopping-list/' },
      { label: 'Meal planning from saved recipes', href: '/features/meal-planning/' },
      { label: 'Save Instagram recipes', href: '/import/instagram/' },
      { label: 'Save TikTok recipes', href: '/import/tiktok/' },
      { label: 'All TasteBuddy features', href: '/features/' },
      { label: 'Guides & FAQ', href: '/guides/' },
    ],
    howToTools: ['TasteBuddy App (v2.6.4 or newer)', 'Bring! Shopping List App (iOS or Android)'],
    featureList: [
      'Send recipe ingredients directly to the Bring! shopping list app',
      'Export entire weekly shopping lists with quantities and units in one tap',
      'Scale recipe servings and deselect pantry staples before exporting',
      'Official Bring! import deeplink with no account login required',
      'Privacy-first 1-hour temporary snapshot (noindex, Cache-Control: no-store)',
      'Works on iOS and Android across shared Bring! household lists',
    ],
  },

  de: {
    title: 'Rezepte an Bring! senden: Einkaufsliste-Guide | TasteBuddy',
    description:
      'Sende Rezept-Zutaten oder deinen ganzen Wochenplan aus TasteBuddy direkt in deine Bring! Einkaufsliste – ohne Bring!-Login, für iOS & Android.',
    socialImage: '/images/bring-integration-og-de.webp',
    socialImageAlt: 'TasteBuddy Einkaufsliste direkt in die Bring! Einkaufslisten-App importiert',
    homeLabel: 'Startseite',
    guidesLabel: 'Ratgeber & FAQ',
    breadcrumbLabel: 'Bring!-Integration',
    breadcrumbAria: 'Navigationspfad',
    eyebrow: 'TasteBuddy × Bring! · ab v2.6.4',
    h1: 'Rezepte und Zutaten direkt an deine Bring! Einkaufsliste senden.',
    intro:
      'Speichere Rezepte aus Instagram, TikTok, Pinterest, Foodblogs oder Screenshots in TasteBuddy – und übergib einzelne Rezepte oder deine komplette Wochenplan-Einkaufsliste mit einem Tipp an die Bring! App. Inklusive Mengen, Einheiten und ganz ohne Bring!-Login.',
    iosAria: 'TasteBuddy im App Store laden',
    androidAria: 'TasteBuddy bei Google Play laden',
    webCta: 'Web-App öffnen',
    heroPills: [
      'iOS & Android',
      'Kein Bring!-Login nötig',
      'Portionen skalieren',
      'Gemeinsame Haushaltslisten',
      '1 Std. privater Snapshot',
    ],
    heroVisualAria: 'TasteBuddy Einkaufsliste und Bring!-Importansicht mit 8 automatisch erkannten Zutaten',
    heroLeftCaption: 'TasteBuddy Einkaufsliste',
    heroRightCaption: 'Bring! Import-Ansicht',
    pathsEyebrow: 'Zwei Wege zu Bring!',
    pathsHeading: 'Ein einzelnes Rezept oder den ganzen Wochenplan übergeben.',
    pathsIntro:
      'Egal ob du schnell die Zutaten für das heutige Abendessen brauchst oder den kompletten Wocheneinkauf vorbereitest – mit TasteBuddy landet alles ohne Abtippen in Bring!.',
    paths: [
      {
        badge: 'Weg 01 · Einzelnes Rezept',
        title: 'Direkt aus jedem Rezept',
        summary: 'Ideal, wenn du ein gespeichertes Gericht kochen und nur die fehlenden Zutaten einkaufen möchtest.',
        steps: [
          'Öffne ein beliebiges Rezept in TasteBuddy.',
          'Tippe auf „Zur Einkaufsliste hinzufügen“, skaliere die Portionen und wähle die benötigten Zutaten aus.',
          'Tippe auf „An Bring! senden“ – Bring! öffnet direkt die Import-Ansicht.',
        ],
      },
      {
        badge: 'Weg 02 · Komplette Einkaufsliste',
        title: 'Aus der TasteBuddy Einkaufsliste',
        summary: 'Perfekt für deinen ganzen Wochenplan: Sammle mehrere Rezepte in TasteBuddy und sende alles in einem Rutsch.',
        steps: [
          'Öffne in TasteBuddy den Tab „Einkaufsliste“.',
          'Tippe oben rechts auf das Menü (⋮) und wähle „An Bring! senden“.',
          'Alle offenen Artikel werden inkl. Mengen & Einheiten gebündelt an Bring! übergeben.',
        ],
      },
    ],
    stepsEyebrow: 'Schritt-für-Schritt-Anleitung',
    stepsHeading: 'So importierst du Rezept-Zutaten aus TasteBuddy in Bring!',
    stepsIntro:
      'Alles, was du brauchst, ist TasteBuddy ab Version 2.6.4 und die installierte Bring! App auf iOS oder Android. Der komplette Export dauert nur wenige Sekunden.',
    steps: [
      {
        label: 'Schritt 01 · Auswählen & skalieren',
        title: 'Rezept öffnen oder Wochenplan-Einkaufsliste zusammenstellen',
        body: 'Starte bei einem Rezept aus TikTok, Instagram, Foodblogs oder Screenshots. Passe die Portionen direkt im Rezept an oder füge mehrere Gerichte aus deinem Wochenplan zur TasteBuddy Einkaufsliste hinzu.',
        detail: 'Hake Vorräte wie Salz, Öl oder Gewürze vorher ab, damit wirklich nur fehlende Zutaten in deiner Bring!-Liste landen.',
        image: '/images/landing-recipe-detail-de.webp',
        alt: 'TasteBuddy Rezeptansicht auf Deutsch mit Zutatenliste und Portionsanpassung',
        stageTag: 'TasteBuddy · 01',
      },
      {
        label: 'Schritt 02 · An Bring! senden',
        title: '„An Bring! senden“ im Rezept oder über das Menü (⋮) tippen',
        body: 'Direkt im Rezept findest du „An Bring! senden“ unter „Zur Einkaufsliste hinzufügen“. Für deine gesamte TasteBuddy Einkaufsliste tippst du oben rechts auf das Menü (⋮) und wählst „An Bring! senden“ – alle offenen Artikel inkl. Mengen und Einheiten werden auf einmal übergeben.',
        detail: 'Kein Bring!-Passwort, kein OAuth-Login und keine dauerhafte Konto-Verknüpfung erforderlich.',
        image: '/images/tastebuddy-shopping-list-bring.webp',
        alt: 'TasteBuddy Einkaufsliste nach Supermarkt-Kategorien sortiert mit dem Drei-Punkte-Menü zum Export an Bring!',
        stageTag: 'TasteBuddy · 02',
      },
      {
        label: 'Schritt 03 · In Bring! bestätigen',
        title: 'Aktive Bring!-Liste wählen und Zutaten hinzufügen',
        body: 'Bring! öffnet automatisch die offizielle Import-Ansicht mit allen erkannten Zutaten, Mengen und Kachel-Icons. Wähle unten deine aktive Bring!-Liste (z. B. deine gemeinsame Haushaltsliste „Zuhause“) und tippe auf „Zutaten hinzufügen“.',
        detail: 'Alle Haushaltsmitglieder sehen die neuen Artikel sofort synchron in der gemeinsamen Bring!-Einkaufsliste.',
        image: '/images/bring-import-tastebuddy.webp',
        alt: 'Bring! Import-Bildschirm mit 8 erkannten Zutaten aus TasteBuddy inkl. Mengen, Icons, Listenauswahl Zuhause und Hinzufügen-Button',
        stageTag: 'Bring! · 03',
      },
    ],
    highlightsEyebrow: 'Warum die Kombination im Alltag überzeugt',
    highlightsHeading: 'Deine Rezeptsammlung in TasteBuddy – dein Einkauf in Bring!.',
    highlights: [
      {
        title: 'Rezepte überall speichern, mit Bring! einkaufen',
        body: 'Sammle Rezepte aus Instagram Reels, TikTok, Pinterest, Foodblogs, PDFs und Screenshots in TasteBuddy – ohne die gewohnte Bring!-Haushaltsliste aufzugeben.',
      },
      {
        title: 'Mengen, Einheiten & Icons sauber erkannt',
        body: 'Skalierte Angaben wie 250 g Orangensaft, 100 g brauner Zucker oder 800 ml schwarzer Tee erscheinen direkt als klare Bring!-Kacheln mit Mengenangabe.',
      },
      {
        title: 'Ideal für gemeinsame Haushaltslisten',
        body: 'Wähle beim Import in Bring! gezielt deine aktive Liste aus – z. B. Zuhause, Wocheneinkauf oder Party – und halte Partner oder WG automatisch synchron.',
      },
      {
        title: 'Einzelgericht oder kompletter Wochenplan',
        body: 'Sende entweder die Zutaten eines einzelnen Rezepts direkt nach dem Skalieren oder alle offenen Posten deiner gesamten Wochenplan-Einkaufsliste in einem Rutsch.',
      },
      {
        title: 'Funktioniert auf iOS & Android',
        body: 'Ab TasteBuddy v2.6.4 auf iPhone und Android nutzbar – über den offiziellen Bring!-Import-Deeplink.',
      },
      {
        title: 'Sofort startklar ohne Einrichtung',
        body: 'Keine Account-Verknüpfung, keine komplizierten Einstellungen: Wenn Bring! auf deinem Smartphone installiert ist, funktioniert „An Bring! senden“ sofort.',
      },
    ],
    privacyEyebrow: 'Datenschutz & Einfachheit',
    privacyHeading: 'Ohne Bring!-Login. Kurzlebiger, nicht-indexierter Snapshot.',
    privacyBody:
      'TasteBuddy fragt niemals nach deinen Bring!-Zugangsdaten und greift nicht auf deine bestehenden Bring!-Listen zu. Beim Tippen auf „An Bring! senden“ erzeugt TasteBuddy lediglich einen kurzlebigen, nicht erratbaren Snapshot für den offiziellen Bring!-Importer.',
    privacyPoints: [
      'Nur 1 Stunde gültig – der temporäre Export-Link läuft nach 60 Minuten automatisch ab.',
      'Mit noindex, nofollow versehen, sodass Suchmaschinen deine Liste niemals erfassen.',
      'Ausgeliefert mit Cache-Control: no-store ohne öffentliche Zwischenspeicherung.',
      'Es werden keine persönlichen Kontodaten übergeben – nur der Listentitel und die gewählten Zutaten.',
    ],
    faqEyebrow: 'Häufige Fragen',
    faqHeading: 'FAQ zur TasteBuddy × Bring! Integration',
    faqs: [
      {
        question: 'Wie sende ich ein Rezept aus TasteBuddy an die Bring! App?',
        answer:
          'Öffne das gewünschte Rezept in TasteBuddy, tippe auf „Zur Einkaufsliste hinzufügen“, passe bei Bedarf Portionen und Zutatenauswahl an und tippe auf „An Bring! senden“. Bring! öffnet automatisch die Import-Ansicht, in der du die Zutaten mit einem Tipp hinzufügst.',
      },
      {
        question: 'Kann ich meine komplette Wochenplan-Einkaufsliste an Bring! übertragen?',
        answer:
          'Ja. Öffne in TasteBuddy deine Einkaufsliste mit allen Zutaten aus dem Wochenplan, hake Vorräte ab und tippe oben rechts auf das Menü (⋮) → „An Bring! senden“. Alle offenen Artikel werden inkl. Mengen und Einheiten gemeinsam an Bring! übergeben.',
      },
      {
        question: 'Muss ich mein Bring!-Konto mit TasteBuddy verknüpfen?',
        answer:
          'Nein. Es ist weder ein Bring!-Login noch eine Account-Verknüpfung nötig. TasteBuddy nutzt den offiziellen Bring!-Import-Deeplink, der direkt die auf deinem Smartphone installierte Bring! App öffnet.',
      },
      {
        question: 'Kann ich auswählen, in welche Bring!-Liste die Zutaten importiert werden?',
        answer:
          'Ja. In der Bring!-Import-Ansicht wählst du unten über „Aktive Liste“ einfach deine gewünschte Liste aus – zum Beispiel deine gemeinsame Haushaltsliste – und tippst anschließend auf „Zutaten hinzufügen“.',
      },
      {
        question: 'Ab welcher Version und auf welchen Geräten funktioniert die Bring!-Integration?',
        answer:
          'Die Bring!-Integration steht ab TasteBuddy Version 2.6.4 sowohl auf iOS (iPhone) als auch auf Android zur Verfügung. Voraussetzung ist lediglich die installierte Bring! App.',
      },
      {
        question: 'Was passiert aus Datenschutzsicht mit meiner Einkaufsliste beim Export?',
        answer:
          'Beim Export erstellt TasteBuddy einen kurzlebigen, nicht-indexierten Snapshot (1 Stunde gültig, noindex, nofollow, Cache-Control: no-store), damit der offizielle Bring!-Importer die Zutaten einmalig auslesen kann. Danach ist der Link automatisch abgelaufen.',
      },
      {
        question: 'Brauche ich Bring! zwingend oder hat TasteBuddy auch eine eigene Einkaufsliste?',
        answer:
          'Du kannst TasteBuddy komplett mit der integrierten, nach Supermarkt-Kategorien sortierten Haushalts-Einkaufsliste (inkl. Knuspr-Integration) nutzen. Die Bring!-Übergabe ist ein praktisches Extra für alle, die beim Einkaufen bereits auf Bring! setzen.',
      },
    ],
    closingEyebrow: 'Vom Rezept direkt in den Einkaufswagen',
    closingHeading: 'Sende dein nächstes Rezept in Sekunden an Bring!.',
    closingBody:
      'Lade TasteBuddy für iOS oder Android (ab v2.6.4), speichere Rezepte aus Social Media & Foodblogs und übernimm alle Zutaten mit einem Tipp in deine Bring! Einkaufsliste.',
    relatedHeading: 'Weitere hilfreiche TasteBuddy Seiten',
    relatedLinks: [
      { label: 'So funktioniert TasteBuddy', href: '/de/so-funktioniert-es/' },
      { label: 'Rezept-App mit Einkaufsliste', href: '/de/solutions/recipe-app-with-shopping-list/' },
      { label: 'TikTok-Rezepte speichern', href: '/de/import/tiktok/' },
      { label: 'Instagram-Rezepte speichern', href: '/de/import/instagram/' },
      { label: 'Rezept-App ohne Abo', href: '/rezept-app-ohne-abo/' },
      { label: 'Ratgeber & FAQ', href: '/de/ratgeber/' },
    ],
    howToTools: ['TasteBuddy App (ab v2.6.4)', 'Bring! Einkaufslisten-App (iOS oder Android)'],
    featureList: [
      'Rezept-Zutaten direkt aus TasteBuddy an die Bring! Einkaufsliste senden',
      'Komplette Wochenplan-Einkaufsliste mit Mengen & Einheiten in einem Rutsch exportieren',
      'Portionen skalieren und vorhandene Vorräte vor dem Export abwählen',
      'Offizieller Bring!-Import-Deeplink ohne Bring!-Login oder Kontoverknüpfung',
      'Datenschutzfreundlicher 1-Stunden-Snapshot (noindex, Cache-Control: no-store)',
      'Funktioniert auf iOS & Android mit gemeinsamen Bring!-Haushaltslisten',
    ],
  },

  es: {
    title: 'Enviar recetas a Bring! Lista de la compra | TasteBuddy',
    description:
      'Envía ingredientes de recetas o tu menú semanal desde TasteBuddy a la app de lista de la compra Bring!, sin iniciar sesión en Bring!, en iOS y Android.',
    socialImage: '/images/bring-integration-og.webp',
    socialImageAlt: 'Lista de la compra de TasteBuddy exportada directamente a la app Bring!',
    homeLabel: 'Inicio',
    guidesLabel: 'Guías y FAQ',
    breadcrumbLabel: 'Integración con Bring!',
    breadcrumbAria: 'Ruta de navegación',
    eyebrow: 'TasteBuddy × Bring! · desde v2.6.4',
    h1: 'Envía los ingredientes de tus recetas directo a Bring!.',
    intro:
      'Guarda recetas de Instagram, TikTok, Pinterest, blogs o capturas en TasteBuddy y transfiere una receta o toda tu lista semanal a la app Bring! con un toque, conservando cantidades y unidades sin vincular cuentas.',
    iosAria: 'Descargar TasteBuddy en el App Store',
    androidAria: 'Descargar TasteBuddy en Google Play',
    webCta: 'Abrir app web',
    heroPills: [
      'iOS y Android',
      'Sin iniciar sesión en Bring!',
      'Ajuste de porciones',
      'Listas compartidas',
      'Enlace privado de 1 hora',
    ],
    heroVisualAria: 'Lista de compras de TasteBuddy importada en la pantalla de Bring! con 8 ingredientes',
    heroLeftCaption: 'Lista de TasteBuddy',
    heroRightCaption: 'Vista de importación Bring!',
    pathsEyebrow: 'Dos formas de exportar',
    pathsHeading: 'Envía una sola receta o todo tu plan semanal.',
    pathsIntro:
      'Tanto si vas a comprar para la cena de hoy como para toda la semana, TasteBuddy pasa tus ingredientes a Bring! sin copiarlos a mano.',
    paths: [
      {
        badge: 'Opción 01 · Receta individual',
        title: 'Directamente desde cualquier receta',
        summary: 'Ideal cuando quieres cocinar un plato concreto y comprar solo lo que te falta en casa.',
        steps: [
          'Abre cualquier receta guardada en TasteBuddy.',
          'Toca «Añadir a la lista de compras», ajusta las porciones y marca los ingredientes que necesitas.',
          'Toca «Enviar a Bring!» para abrir la vista de importación en Bring!.',
        ],
      },
      {
        badge: 'Opción 02 · Lista completa',
        title: 'Desde tu lista de compras de TasteBuddy',
        summary: 'Perfecto para tu menú semanal completo: reúne varias recetas y pásalas todas de una vez.',
        steps: [
          'Abre tu lista de compras en TasteBuddy.',
          'Toca el menú (⋮) arriba a la derecha y elige «Enviar a Bring!».',
          'Todos los artículos pendientes pasan a Bring! con sus cantidades y unidades.',
        ],
      },
    ],
    stepsEyebrow: 'Guía paso a paso',
    stepsHeading: 'Cómo importar ingredientes de TasteBuddy en Bring!',
    stepsIntro:
      'Solo necesitas TasteBuddy v2.6.4 o superior y la app Bring! instalada en tu iPhone o Android. El envío tarda unos segundos.',
    steps: [
      {
        label: 'Paso 01 · Elegir y ajustar',
        title: 'Abre una receta o prepara tu lista semanal',
        body: 'Empieza desde cualquier receta guardada de TikTok, Instagram, blogs o capturas. Escala las raciones o combina varias comidas de tu plan semanal en la lista de TasteBuddy.',
        detail: 'Desmarca básicos que ya tengas en la despensa antes de exportar.',
        image: '/images/landing-recipe-detail.webp',
        alt: 'Vista de receta en TasteBuddy con ingredientes y selector de porciones',
        stageTag: 'TasteBuddy · 01',
      },
      {
        label: 'Paso 02 · Enviar a Bring!',
        title: 'Toca «Enviar a Bring!» en la receta o en el menú (⋮)',
        body: 'Desde una receta, abre «Añadir a la lista de compras» y pulsa «Enviar a Bring!». Desde la lista completa de TasteBuddy, abre el menú (⋮) y selecciona «Enviar a Bring!» para enviar todos los artículos pendientes.',
        detail: 'No necesitas iniciar sesión en Bring! ni vincular cuentas.',
        image: '/images/tastebuddy-shopping-list-bring.webp',
        alt: 'Lista de la compra en TasteBuddy agrupada por pasillos con el menú para enviar a Bring!',
        stageTag: 'TasteBuddy · 02',
      },
      {
        label: 'Paso 03 · Confirmar en Bring!',
        title: 'Elige tu lista activa de Bring! y añade los ingredientes',
        body: 'Bring! abre automáticamente la vista oficial de importación con los ingredientes, cantidades e iconos reconocidos. Selecciona tu lista activa (por ejemplo la lista compartida del hogar) y toca «Añadir ingredientes».',
        detail: 'Todos los miembros de tu lista en Bring! verán los productos al instante.',
        image: '/images/bring-import-tastebuddy.webp',
        alt: 'Pantalla de importación de Bring! mostrando 8 ingredientes con cantidades, iconos y botón para añadir',
        stageTag: 'Bring! · 03',
      },
    ],
    highlightsEyebrow: 'Lo mejor de ambas apps',
    highlightsHeading: 'Organiza recetas en TasteBuddy y haz la compra en Bring!.',
    highlights: [
      {
        title: 'Guarda desde cualquier sitio, compra en Bring!',
        body: 'Importa recetas de Instagram, TikTok, Pinterest, blogs o capturas en TasteBuddy sin abandonar tu lista compartida de Bring!.',
      },
      {
        title: 'Cantidades y unidades intactas',
        body: 'Las medidas escaladas (gramos, mililitros, unidades) llegan limpias a las fichas visuales de Bring!.',
      },
      {
        title: 'Pensado para listas compartidas',
        body: 'Elige en Bring! exactamente en qué lista del hogar quieres guardar los ingredientes al confirmar.',
      },
      {
        title: 'Una receta o toda la semana',
        body: 'Envía ingredientes de un solo plato o transfiere de golpe todos los productos pendientes de tu menú semanal.',
      },
      {
        title: 'Disponible en iOS y Android',
        body: 'Funciona desde TasteBuddy v2.6.4 en iPhone y Android mediante el enlace oficial de importación de Bring!.',
      },
      {
        title: 'Privacidad por defecto',
        body: 'Sin contraseñas ni cuentas conectadas: cada exportación usa un enlace temporal que caduca en 1 hora.',
      },
    ],
    privacyEyebrow: 'Privacidad y sencillez',
    privacyHeading: 'Sin vincular tu cuenta de Bring!. Enlace temporal de 1 hora.',
    privacyBody:
      'TasteBuddy nunca pide tus credenciales de Bring! ni accede a tus listas. Al pulsar «Enviar a Bring!», genera un snapshot temporal que solo lee el importador oficial de Bring!.',
    privacyPoints: [
      'Caduca automáticamente tras 1 hora (60 minutos).',
      'Marcado con noindex, nofollow para que ningún buscador indexe tu lista.',
      'Servido con Cache-Control: no-store sin caché pública.',
      'Solo incluye el título de la lista y los ingredientes que eliges exportar.',
    ],
    faqEyebrow: 'Preguntas frecuentes',
    faqHeading: 'Dudas sobre TasteBuddy y Bring!',
    faqs: [
      {
        question: '¿Cómo envío recetas de TasteBuddy a Bring!?',
        answer:
          'Puedes hacerlo directamente desde una receta (Añadir a la lista → escalar porciones → Enviar a Bring!) o desde la lista de compras completa de TasteBuddy mediante el menú (⋮) → Enviar a Bring!.',
      },
      {
        question: '¿Tengo que conectar mi cuenta de Bring! en TasteBuddy?',
        answer:
          'No. TasteBuddy utiliza el deeplink oficial de importación de Bring!, así que no necesitas iniciar sesión ni vincular cuentas.',
      },
      {
        question: '¿Puedo enviar todo mi plan semanal a Bring! de una sola vez?',
        answer:
          'Sí. Añade tus recetas del menú semanal a la lista de compras de TasteBuddy y usa el menú (⋮) → «Enviar a Bring!» para transferir todos los artículos pendientes juntos.',
      },
      {
        question: '¿Qué dispositivos y versión de TasteBuddy son compatibles?',
        answer:
          'La integración funciona en iOS y Android a partir de TasteBuddy v2.6.4 junto con la app Bring! instalada en el dispositivo.',
      },
      {
        question: '¿Cómo protege TasteBuddy la privacidad de mi lista?',
        answer:
          'Cada exportación genera un enlace temporal válido durante 1 hora con noindex, nofollow y Cache-Control: no-store únicamente para el importador oficial de Bring!.',
      },
    ],
    closingEyebrow: 'Del recetario al supermercado',
    closingHeading: 'Lleva tus recetas guardadas a Bring! en un toque.',
    closingBody:
      'Descarga TasteBuddy para iOS o Android (v2.6.4+), organiza tus recetas favoritas y envía los ingredientes directo a tu lista de Bring!.',
    relatedHeading: 'Explora más sobre TasteBuddy',
    relatedLinks: [
      { label: 'Cómo funciona TasteBuddy', href: '/es/como-funciona/' },
      { label: 'App de recetas con lista de compras', href: '/solutions/recipe-app-with-shopping-list/' },
      { label: 'Plan semanal con tus recetas', href: '/features/meal-planning/' },
      { label: 'Guardar recetas de Instagram', href: '/import/instagram/' },
      { label: 'Guardar recetas de TikTok', href: '/import/tiktok/' },
      { label: 'Guías y FAQ', href: '/guides/' },
    ],
    howToTools: ['App TasteBuddy (v2.6.4 o superior)', 'App Bring! (iOS o Android)'],
    featureList: [
      'Enviar ingredientes de recetas directo a la app Bring!',
      'Exportar toda la lista de la compra semanal con cantidades y unidades',
      'Escalar porciones y desmarcar básicos antes de exportar',
      'Deeplink oficial de Bring! sin iniciar sesión ni vincular cuentas',
      'Snapshot temporal privado de 1 hora (noindex, Cache-Control: no-store)',
      'Compatible con iOS y Android',
    ],
  },

  fr: {
    title: 'Envoyer vos recettes vers Bring! Courses | TasteBuddy',
    description:
      'Importez les ingrédients d’une recette ou de votre menu de la semaine depuis TasteBuddy vers la liste de courses Bring! — sans compte Bring!, iOS et Android.',
    socialImage: '/images/bring-integration-og.webp',
    socialImageAlt: 'Liste de courses TasteBuddy exportée directement dans l’application Bring!',
    homeLabel: 'Accueil',
    guidesLabel: 'Guides & FAQ',
    breadcrumbLabel: 'Intégration Bring!',
    breadcrumbAria: 'Fil d’Ariane',
    eyebrow: 'TasteBuddy × Bring! · dès v2.6.4',
    h1: 'Envoyez les ingrédients de vos recettes vers Bring! en un geste.',
    intro:
      'Enregistrez vos recettes depuis Instagram, TikTok, Pinterest, des blogs ou des captures dans TasteBuddy, puis envoyez une recette ou toute votre liste de courses de la semaine vers Bring! — avec quantités, unités et sans connexion de compte.',
    iosAria: 'Télécharger TasteBuddy dans l’App Store',
    androidAria: 'Télécharger TasteBuddy sur Google Play',
    webCta: 'Ouvrir l’app web',
    heroPills: [
      'iOS & Android',
      'Sans connexion Bring!',
      'Portions ajustables',
      'Listes partagées',
      'Lien privé valable 1 h',
    ],
    heroVisualAria: 'Liste de courses TasteBuddy importée dans Bring! avec 8 ingrédients reconnus',
    heroLeftCaption: 'Liste de courses TasteBuddy',
    heroRightCaption: 'Vue d’import Bring!',
    pathsEyebrow: 'Deux façons d’exporter',
    pathsHeading: 'Exportez une recette précise ou tout votre planning.',
    pathsIntro:
      'Pour un dîner improvisé ou les courses de toute la semaine, TasteBuddy transfère vos ingrédients dans Bring! sans rien recopier.',
    paths: [
      {
        badge: 'Option 01 · Une recette',
        title: 'Directement depuis n’importe quelle recette',
        summary: 'Idéal pour cuisiner un plat précis et n’acheter que les ingrédients qui vous manquent.',
        steps: [
          'Ouvrez une recette enregistrée dans TasteBuddy.',
          'Touchez « Ajouter à la liste de courses », ajustez les portions et sélectionnez les ingrédients voulus.',
          'Touchez « Envoyer vers Bring! » pour ouvrir immédiatement l’import dans Bring!.',
        ],
      },
      {
        badge: 'Option 02 · Liste complète',
        title: 'Depuis votre liste de courses TasteBuddy',
        summary: 'Parfait pour votre menu de la semaine : regroupez plusieurs recettes et transférez tout en une fois.',
        steps: [
          'Ouvrez votre liste de courses dans TasteBuddy.',
          'Touchez le menu (⋮) en haut à droite puis « Envoyer vers Bring! ».',
          'Tous les articles ouverts arrivent dans Bring! avec leurs quantités et unités.',
        ],
      },
    ],
    stepsEyebrow: 'Guide étape par étape',
    stepsHeading: 'Comment transférer vos ingrédients de TasteBuddy vers Bring!',
    stepsIntro:
      'Il suffit d’avoir TasteBuddy v2.6.4 (ou plus récent) et l’application Bring! installée sur votre iPhone ou Android.',
    steps: [
      {
        label: 'Étape 01 · Choisir & ajuster',
        title: 'Ouvrez une recette ou préparez votre liste de la semaine',
        body: 'Partez d’une recette sauvegardée depuis TikTok, Instagram, un blog ou une capture. Ajustez le nombre de portions ou rassemblez plusieurs repas planifiés dans votre liste TasteBuddy.',
        detail: 'Décochez ce que vous avez déjà dans vos placards avant d’exporter.',
        image: '/images/landing-recipe-detail.webp',
        alt: 'Fiche recette TasteBuddy avec liste d’ingrédients et ajustement des portions',
        stageTag: 'TasteBuddy · 01',
      },
      {
        label: 'Étape 02 · Envoyer vers Bring!',
        title: 'Touchez « Envoyer vers Bring! » depuis la recette ou le menu (⋮)',
        body: 'Dans une recette, ouvrez « Ajouter à la liste de courses » puis touchez « Envoyer vers Bring! ». Depuis votre liste de courses TasteBuddy, ouvrez le menu (⋮) en haut à droite et choisissez « Envoyer vers Bring! ».',
        detail: 'Aucun mot de passe Bring! ni liaison de compte requis.',
        image: '/images/tastebuddy-shopping-list-bring.webp',
        alt: 'Liste de courses TasteBuddy classée par rayon avec le menu d’export vers Bring!',
        stageTag: 'TasteBuddy · 02',
      },
      {
        label: 'Étape 03 · Confirmer dans Bring!',
        title: 'Sélectionnez votre liste Bring! active et ajoutez les ingrédients',
        body: 'Bring! ouvre automatiquement son écran d’import officiel avec tous les ingrédients reconnus, leurs quantités et leurs icônes. Choisissez votre liste active (par exemple la liste partagée du foyer) et touchez « Ajouter ».',
        detail: 'Votre foyer voit immédiatement les articles ajoutés dans Bring!.',
        image: '/images/bring-import-tastebuddy.webp',
        alt: 'Écran d’import Bring! affichant 8 ingrédients TasteBuddy avec quantités, icônes et choix de liste active',
        stageTag: 'Bring! · 03',
      },
    ],
    highlightsEyebrow: 'Pourquoi les combiner',
    highlightsHeading: 'Votre carnet de recettes TasteBuddy, vos courses dans Bring!.',
    highlights: [
      {
        title: 'Enregistrez partout, achetez avec Bring!',
        body: 'Centralisez vos recettes Instagram, TikTok, Pinterest, blogs et captures dans TasteBuddy tout en gardant la liste partagée Bring! de votre foyer.',
      },
      {
        title: 'Quantités et unités préservées',
        body: 'Les quantités ajustées (grammes, millilitres, pièces) apparaissent clairement sous chaque tuile Bring!.',
      },
      {
        title: 'Conçu pour les listes partagées',
        body: 'Choisissez la liste Bring! cible directement lors de la confirmation d’import.',
      },
      {
        title: 'Un plat ou toute la semaine',
        body: 'Exportez une seule recette ou envoyez l’ensemble des articles ouverts de votre planning hebdomadaire d’un coup.',
      },
      {
        title: 'iOS et Android pris en charge',
        body: 'Disponible dès TasteBuddy v2.6.4 sur iPhone et Android via le lien d’import officiel de Bring!.',
      },
      {
        title: 'Aucune configuration',
        body: 'Pas de compte à connecter : dès que Bring! est installé, le bouton « Envoyer vers Bring! » fonctionne immédiatement.',
      },
    ],
    privacyEyebrow: 'Confidentialité par conception',
    privacyHeading: 'Aucune liaison de compte Bring!. Lien éphémère valable 1 heure.',
    privacyBody:
      'TasteBuddy ne demande jamais vos identifiants Bring! et n’accède pas à vos listes. Chaque export crée un instantané temporaire uniquement lisible par l’importateur officiel Bring!.',
    privacyPoints: [
      'Valable 1 heure seulement — expiration automatique après 60 minutes.',
      'Balisé noindex, nofollow pour rester invisible aux moteurs de recherche.',
      'Servi avec Cache-Control: no-store afin d’éviter toute mise en cache publique.',
      'Seuls le titre de la liste et les ingrédients choisis sont transmis.',
    ],
    faqEyebrow: 'FAQ',
    faqHeading: 'Questions sur TasteBuddy × Bring!',
    faqs: [
      {
        question: 'Comment envoyer une recette TasteBuddy vers Bring! ?',
        answer:
          'Ouvrez une recette, touchez « Ajouter à la liste de courses », ajustez les portions et touchez « Envoyer vers Bring! ». Ou depuis la liste de courses complète de TasteBuddy, ouvrez le menu (⋮) → « Envoyer vers Bring! ».',
      },
      {
        question: 'Dois-je connecter mon compte Bring! dans TasteBuddy ?',
        answer:
          'Non. TasteBuddy utilise le lien d’import officiel de Bring! : aucun identifiant Bring! ni connexion de compte n’est nécessaire.',
      },
      {
        question: 'Puis-je exporter tout mon menu de la semaine vers Bring! en une fois ?',
        answer:
          'Oui. Ajoutez vos repas planifiés à la liste de courses TasteBuddy puis utilisez le menu (⋮) → « Envoyer vers Bring! » pour transférer tous les articles ouverts ensemble.',
      },
      {
        question: 'Quelle version de TasteBuddy est requise ?',
        answer:
          'L’intégration Bring! est disponible sur iOS et Android à partir de TasteBuddy v2.6.4 avec l’application Bring! installée.',
      },
      {
        question: 'Mes données de liste de courses restent-elles privées ?',
        answer:
          'Oui. L’export repose sur un lien temporaire valable 1 heure, protégé par noindex, nofollow et Cache-Control: no-store.',
      },
    ],
    closingEyebrow: 'De la recette au panier',
    closingHeading: 'Envoyez votre prochaine recette dans Bring! en un instant.',
    closingBody:
      'Téléchargez TasteBuddy sur iOS ou Android (v2.6.4+), enregistrez vos recettes préférées et transférez leurs ingrédients vers Bring! en un tap.',
    relatedHeading: 'Découvrir plus sur TasteBuddy',
    relatedLinks: [
      { label: 'Comment fonctionne TasteBuddy', href: '/fr/comment-ca-marche/' },
      { label: 'App de recettes avec liste de courses', href: '/solutions/recipe-app-with-shopping-list/' },
      { label: 'Planifier vos repas', href: '/features/meal-planning/' },
      { label: 'Sauvegarder des recettes Instagram', href: '/import/instagram/' },
      { label: 'Sauvegarder des recettes TikTok', href: '/import/tiktok/' },
      { label: 'Guides & FAQ', href: '/guides/' },
    ],
    howToTools: ['Application TasteBuddy (v2.6.4 ou plus récente)', 'Application Bring! (iOS ou Android)'],
    featureList: [
      'Envoyer les ingrédients d’une recette directement vers Bring!',
      'Exporter toute une liste de courses hebdomadaire avec quantités et unités',
      'Ajuster les portions et filtrer ses placards avant l’export',
      'Lien d’import officiel Bring! sans connexion de compte',
      'Instantané privé valable 1 heure (noindex, Cache-Control: no-store)',
      'Fonctionne sur iOS et Android',
    ],
  },

  pt: {
    title: 'Enviar receitas para a lista Bring! | TasteBuddy',
    description:
      'Envie ingredientes de receitas ou seu plano semanal do TasteBuddy direto para o app de lista de compras Bring! — sem login no Bring!, para iOS e Android.',
    socialImage: '/images/bring-integration-og.webp',
    socialImageAlt: 'Lista de compras do TasteBuddy exportada diretamente para o aplicativo Bring!',
    homeLabel: 'Início',
    guidesLabel: 'Guias e FAQ',
    breadcrumbLabel: 'Integração Bring!',
    breadcrumbAria: 'Caminho de navegação',
    eyebrow: 'TasteBuddy × Bring! · a partir da v2.6.4',
    h1: 'Envie ingredientes das suas receitas direto para o Bring!.',
    intro:
      'Salve receitas do Instagram, TikTok, Pinterest, blogs ou prints no TasteBuddy e envie uma receita ou toda a sua lista de compras da semana para o app Bring! com um toque — com quantidades, unidades e sem vincular contas.',
    iosAria: 'Baixar TasteBuddy na App Store',
    androidAria: 'Baixar TasteBuddy no Google Play',
    webCta: 'Abrir App Web',
    heroPills: [
      'iOS e Android',
      'Sem login no Bring!',
      'Ajuste de porções',
      'Listas compartilhadas',
      'Link privado de 1 hora',
    ],
    heroVisualAria: 'Lista de compras do TasteBuddy enviada para a tela de importação do Bring! com 8 ingredientes',
    heroLeftCaption: 'Lista do TasteBuddy',
    heroRightCaption: 'Importação no Bring!',
    pathsEyebrow: 'Duas formas de exportar',
    pathsHeading: 'Envie uma única receita ou o cardápio inteiro da semana.',
    pathsIntro:
      'Seja para o jantar de hoje ou para a compra do mês, o TasteBuddy passa os ingredientes para o Bring! sem digitação manual.',
    paths: [
      {
        badge: 'Opção 01 · Receita única',
        title: 'Direto de qualquer receita',
        summary: 'Ideal para preparar um prato salvo e comprar apenas os itens que faltam na despensa.',
        steps: [
          'Abra qualquer receita salva no TasteBuddy.',
          'Toque em “Adicionar à lista de compras”, ajuste as porções e escolha os ingredientes necessários.',
          'Toque em “Enviar para o Bring!” para abrir a importação imediatamente.',
        ],
      },
      {
        badge: 'Opção 02 · Lista completa',
        title: 'Da lista de compras do TasteBuddy',
        summary: 'Perfeito após montar seu plano semanal: envie todos os itens abertos de uma só vez.',
        steps: [
          'Abra a aba Lista de Compras no TasteBuddy.',
          'Toque no menu (⋮) no canto superior direito e selecione “Enviar para o Bring!”.',
          'Todos os itens abertos vão juntos para o Bring! com quantidades e unidades.',
        ],
      },
    ],
    stepsEyebrow: 'Passo a passo',
    stepsHeading: 'Como importar ingredientes do TasteBuddy no Bring!',
    stepsIntro:
      'Basta ter o TasteBuddy v2.6.4 ou superior e o app Bring! instalado no iPhone ou Android.',
    steps: [
      {
        label: 'Passo 01 · Selecionar e escalar',
        title: 'Abra uma receita ou monte sua lista semanal',
        body: 'Comece por qualquer receita salva de TikTok, Instagram, sites ou prints. Ajuste as porções ou combine vários pratos do plano semanal na lista do TasteBuddy.',
        detail: 'Desmarque itens que você já tem em casa antes de exportar.',
        image: '/images/landing-recipe-detail.webp',
        alt: 'Tela de detalhes da receita no TasteBuddy com ingredientes e ajuste de porções',
        stageTag: 'TasteBuddy · 01',
      },
      {
        label: 'Passo 02 · Enviar para o Bring!',
        title: 'Toque em “Enviar para o Bring!” na receita ou no menu (⋮)',
        body: 'Na receita, abra “Adicionar à lista de compras” e toque em “Enviar para o Bring!”. Na lista de compras completa do TasteBuddy, use o menu (⋮) no topo direito e escolha “Enviar para o Bring!”.',
        detail: 'Não é preciso conectar sua conta do Bring! nem digitar senha.',
        image: '/images/tastebuddy-shopping-list-bring.webp',
        alt: 'Lista de compras do TasteBuddy organizada por categoria com menu para exportar ao Bring!',
        stageTag: 'TasteBuddy · 02',
      },
      {
        label: 'Passo 03 · Confirmar no Bring!',
        title: 'Escolha sua lista ativa no Bring! e adicione os itens',
        body: 'O Bring! abre automaticamente a tela oficial de importação com os ingredientes, quantidades e ícones reconhecidos. Escolha a lista ativa (como a lista compartilhada da casa) e toque em “Adicionar ingredientes”.',
        detail: 'Todos na sua lista compartilhada do Bring! veem os ingredientes na hora.',
        image: '/images/bring-import-tastebuddy.webp',
        alt: 'Tela de importação do Bring! exibindo 8 ingredientes do TasteBuddy com quantidades, ícones e botão de adicionar',
        stageTag: 'Bring! · 03',
      },
    ],
    highlightsEyebrow: 'Por que usar os dois juntos',
    highlightsHeading: 'Suas receitas organizadas no TasteBuddy, suas compras no Bring!.',
    highlights: [
      {
        title: 'Salve de qualquer lugar, compre no Bring!',
        body: 'Centralize receitas do Instagram, TikTok, Pinterest, blogs e prints no TasteBuddy mantendo a lista compartilhada do Bring!.',
      },
      {
        title: 'Quantidades e unidades preservadas',
        body: 'Medidas ajustadas chegam organizadas nos cards visuais do Bring! para você não errar no mercado.',
      },
      {
        title: 'Pronto para listas compartilhadas',
        body: 'Selecione em qual lista do Bring! deseja adicionar os itens diretamente na tela de confirmação.',
      },
      {
        title: 'Um prato ou a semana inteira',
        body: 'Exporte ingredientes de uma única receita ou envie todos os itens abertos do plano semanal de uma vez.',
      },
      {
        title: 'Funciona no iOS e Android',
        body: 'Disponível a partir do TasteBuddy v2.6.4 usando o deeplink oficial de importação do Bring!.',
      },
      {
        title: 'Privacidade em primeiro lugar',
        body: 'Sem login no Bring! e com link temporário de 1 hora que nunca é indexado.',
      },
    ],
    privacyEyebrow: 'Privacidade e simplicidade',
    privacyHeading: 'Sem login do Bring!. Link temporário válido por 1 hora.',
    privacyBody:
      'O TasteBuddy nunca pede sua senha do Bring! nem acessa suas listas. Ao tocar em “Enviar para o Bring!”, é criado um snapshot temporário lido apenas pelo importador oficial do Bring!.',
    privacyPoints: [
      'Expira automaticamente após 1 hora (60 minutos).',
      'Protegido com noindex, nofollow para nunca aparecer em buscadores.',
      'Servido com Cache-Control: no-store sem armazenamento público em cache.',
      'Apenas o título da lista e os ingredientes selecionados são enviados.',
    ],
    faqEyebrow: 'FAQ',
    faqHeading: 'Dúvidas sobre TasteBuddy × Bring!',
    faqs: [
      {
        question: 'Como enviar receitas do TasteBuddy para o Bring!?',
        answer:
          'Abra uma receita, toque em “Adicionar à lista de compras”, ajuste as porções e toque em “Enviar para o Bring!”. Ou abra sua lista de compras do TasteBuddy e toque no menu (⋮) → “Enviar para o Bring!”.',
      },
      {
        question: 'Preciso fazer login na minha conta do Bring! dentro do TasteBuddy?',
        answer:
          'Não. O TasteBuddy usa o deeplink oficial de importação do Bring!, sem exigir login nem vinculação de contas.',
      },
      {
        question: 'Posso enviar o plano semanal inteiro para o Bring! de uma vez?',
        answer:
          'Sim. Adicione as receitas da semana à lista de compras do TasteBuddy e use o menu (⋮) → “Enviar para o Bring!” para exportar todos os itens abertos juntos.',
      },
      {
        question: 'Qual versão do TasteBuddy suporta o envio para o Bring!?',
        answer:
          'A integração está disponível no iOS e Android a partir do TasteBuddy v2.6.4 com o app Bring! instalado.',
      },
      {
        question: 'Como funciona a privacidade na exportação?',
        answer:
          'Cada envio cria um snapshot temporário válido por apenas 1 hora com noindex, nofollow e Cache-Control: no-store.',
      },
    ],
    closingEyebrow: 'Da receita ao supermercado',
    closingHeading: 'Envie sua próxima receita para o Bring! em segundos.',
    closingBody:
      'Baixe o TasteBuddy para iOS ou Android (v2.6.4+), salve suas receitas favoritas e transfira os ingredientes para o Bring! com um toque.',
    relatedHeading: 'Explore mais no TasteBuddy',
    relatedLinks: [
      { label: 'Como funciona o TasteBuddy', href: '/pt/como-funciona/' },
      { label: 'App de receitas com lista de compras', href: '/solutions/recipe-app-with-shopping-list/' },
      { label: 'Planejamento semanal de refeições', href: '/features/meal-planning/' },
      { label: 'Salvar receitas do Instagram', href: '/import/instagram/' },
      { label: 'Salvar receitas do TikTok', href: '/import/tiktok/' },
      { label: 'Guias e FAQ', href: '/guides/' },
    ],
    howToTools: ['App TasteBuddy (v2.6.4 ou superior)', 'App Bring! (iOS ou Android)'],
    featureList: [
      'Enviar ingredientes de receitas diretamente para o app Bring!',
      'Exportar toda a lista semanal com quantidades e unidades em um toque',
      'Ajustar porções e filtrar despensa antes de exportar',
      'Deeplink oficial do Bring! sem login nem vinculação de conta',
      'Snapshot privado de 1 hora (noindex, Cache-Control: no-store)',
      'Funciona em iOS e Android',
    ],
  },

  ro: {
    title: 'Trimite rețete în lista de cumpărături Bring! | TasteBuddy',
    description:
      'Trimite ingredientele din rețete sau planul săptămânal din TasteBuddy direct în aplicația Bring!, fără cont Bring! conectat, pe iOS și Android.',
    socialImage: '/images/bring-integration-og.webp',
    socialImageAlt: 'Lista de cumpărături TasteBuddy exportată direct în aplicația Bring!',
    homeLabel: 'Acasă',
    guidesLabel: 'Ghiduri și FAQ',
    breadcrumbLabel: 'Integrare Bring!',
    breadcrumbAria: 'Cale de navigare',
    eyebrow: 'TasteBuddy × Bring! · din v2.6.4',
    h1: 'Trimite ingredientele din rețete direct în lista ta Bring!.',
    intro:
      'Salvează rețete din Instagram, TikTok, Pinterest, bloguri sau capturi în TasteBuddy, apoi trimite o singură rețetă sau întreaga listă de cumpărături a săptămânii în aplicația Bring! cu o singură atingere — cu cantități, unități și fără conectare de cont.',
    iosAria: 'Descarcă TasteBuddy din App Store',
    androidAria: 'Descarcă TasteBuddy din Google Play',
    webCta: 'Deschide aplicația web',
    heroPills: [
      'iOS și Android',
      'Fără login Bring!',
      'Scalare porții',
      'Liste partajate',
      'Link privat 1 oră',
    ],
    heroVisualAria: 'Lista de cumpărături TasteBuddy importată în Bring! cu 8 ingrediente recunoscute',
    heroLeftCaption: 'Lista TasteBuddy',
    heroRightCaption: 'Ecranul de import Bring!',
    pathsEyebrow: 'Două moduri de export',
    pathsHeading: 'Trimite o singură rețetă sau întregul plan săptămânal.',
    pathsIntro:
      'Fie că pregătești cina din această seară sau cumpărăturile pentru toată săptămâna, TasteBuddy trimite ingredientele în Bring! fără copiere manuală.',
    paths: [
      {
        badge: 'Calea 01 · O singură rețetă',
        title: 'Direct din orice rețetă',
        summary: 'Ideal când vrei să gătești un preparat salvat și să cumperi doar ingredientele care îți lipsesc.',
        steps: [
          'Deschide orice rețetă salvată în TasteBuddy.',
          'Atinge „Adaugă la lista de cumpărături”, ajustează porțiile și bifează ingredientele necesare.',
          'Atinge „Trimite în Bring!” pentru a deschide imediat ecranul de import Bring!.',
        ],
      },
      {
        badge: 'Calea 02 · Lista completă',
        title: 'Din lista de cumpărături TasteBuddy',
        summary: 'Perfect pentru planul săptămânal: adună ingredientele din mai multe rețete și trimite-le odată.',
        steps: [
          'Deschide fila Lista de cumpărături din TasteBuddy.',
          'Atinge meniul (⋮) din dreapta sus și alege „Trimite în Bring!”.',
          'Toate articolele deschise se transferă în Bring! cu cantități și unități.',
        ],
      },
    ],
    stepsEyebrow: 'Ghid pas cu pas',
    stepsHeading: 'Cum imporți ingrediente din TasteBuddy în Bring!',
    stepsIntro:
      'Ai nevoie doar de TasteBuddy v2.6.4 sau mai nou și de aplicația Bring! instalată pe iPhone sau Android.',
    steps: [
      {
        label: 'Pasul 01 · Alege și ajustează',
        title: 'Deschide o rețetă sau pregătește lista săptămânală',
        body: 'Pornește de la orice rețetă salvată din TikTok, Instagram, site-uri sau capturi. Ajustează porțiile sau adună mai multe mese planificate în lista de cumpărături TasteBuddy.',
        detail: 'Debifează ingredientele pe care le ai deja în cămară înainte de export.',
        image: '/images/landing-recipe-detail.webp',
        alt: 'Ecranul de detalii al unei rețete în TasteBuddy cu ingrediente și ajustare porții',
        stageTag: 'TasteBuddy · 01',
      },
      {
        label: 'Pasul 02 · Trimite în Bring!',
        title: 'Atinge „Trimite în Bring!” din rețetă sau din meniul (⋮)',
        body: 'În rețetă, deschide „Adaugă la lista de cumpărături” și alege „Trimite în Bring!”. Din lista completă TasteBuddy, deschide meniul (⋮) din dreapta sus și selectează „Trimite în Bring!”.',
        detail: 'Nu ai nevoie de parolă Bring! și nici de conectarea contului.',
        image: '/images/tastebuddy-shopping-list-bring.webp',
        alt: 'Lista de cumpărături TasteBuddy grupată pe categorii cu meniul de trimitere în Bring!',
        stageTag: 'TasteBuddy · 02',
      },
      {
        label: 'Pasul 03 · Confirmă în Bring!',
        title: 'Alege lista activă din Bring! și adaugă ingredientele',
        body: 'Bring! deschide automat ecranul oficial de import cu toate ingredientele, cantitățile și pictogramele recunoscute. Alege lista ta activă (de exemplu lista partajată a familiei) și atinge „Adaugă ingredientele”.',
        detail: 'Toți membrii listei tale din Bring! văd instant produsele noi.',
        image: '/images/bring-import-tastebuddy.webp',
        alt: 'Ecranul de import Bring! cu 8 ingrediente din TasteBuddy, cantități, pictograme și buton de adăugare',
        stageTag: 'Bring! · 03',
      },
    ],
    highlightsEyebrow: 'De ce merg excelent împreună',
    highlightsHeading: 'Colecția ta de rețete în TasteBuddy, cumpărăturile în Bring!.',
    highlights: [
      {
        title: 'Salvează de oriunde, cumpără cu Bring!',
        body: 'Salvează rețete din Instagram, TikTok, Pinterest, bloguri și capturi în TasteBuddy fără să renunți la lista ta Bring!.',
      },
      {
        title: 'Cantități și unități păstrate corect',
        body: 'Cantitățile scalate apar clar pe cartonașele Bring!, astfel încât să cumperi exact cât ai nevoie.',
      },
      {
        title: 'Ideal pentru liste partajate',
        body: 'Alege lista Bring! dorită direct în ecranul de confirmare al importului.',
      },
      {
        title: 'O rețetă sau toată săptămâna',
        body: 'Exportă ingredientele unui singur fel sau toate articolele din planul săptămânal dintr-o singură atingere.',
      },
      {
        title: 'Pe iOS și Android',
        body: 'Disponibil din TasteBuddy v2.6.4 pe iPhone și Android prin deeplink-ul oficial de import Bring!.',
      },
      {
        title: 'Confidențialitate din start',
        body: 'Fără autentificare Bring! și cu un link temporar de 1 oră neindexat de motoarele de căutare.',
      },
    ],
    privacyEyebrow: 'Confidențialitate și simplitate',
    privacyHeading: 'Fără conectare de cont Bring!. Snapshot temporar de 1 oră.',
    privacyBody:
      'TasteBuddy nu îți cere niciodată datele de autentificare Bring! și nu accesează listele tale. La export, generează un snapshot temporar citit exclusiv de importatorul oficial Bring!.',
    privacyPoints: [
      'Valabil doar 1 oră — expiră automat după 60 de minute.',
      'Marcat cu noindex, nofollow pentru a nu fi indexat de motoarele de căutare.',
      'Servit cu Cache-Control: no-store fără stocare în cache public.',
      'Conține doar titlul listei și ingredientele selectate pentru export.',
    ],
    faqEyebrow: 'Întrebări frecvente',
    faqHeading: 'Întrebări despre TasteBuddy × Bring!',
    faqs: [
      {
        question: 'Cum trimit rețete din TasteBuddy în aplicația Bring!?',
        answer:
          'Deschide o rețetă, atinge „Adaugă la lista de cumpărături”, ajustează porțiile și alege „Trimite în Bring!”. Sau din lista de cumpărături TasteBuddy, deschide meniul (⋮) → „Trimite în Bring!”.',
      },
      {
        question: 'Trebuie să îmi conectez contul Bring! în TasteBuddy?',
        answer:
          'Nu. TasteBuddy folosește deeplink-ul oficial de import Bring!, așa că nu este nevoie de login sau conectare de cont.',
      },
      {
        question: 'Pot trimite tot planul săptămânal în Bring! deodată?',
        answer:
          'Da. Adaugă rețetele planificate în lista de cumpărături TasteBuddy și folosește meniul (⋮) → „Trimite în Bring!” pentru a trimite toate articolele deschise împreună.',
      },
      {
        question: 'Ce versiune de TasteBuddy este necesară?',
        answer:
          'Integrarea funcționează pe iOS și Android începând cu TasteBuddy v2.6.4, cu aplicația Bring! instalată pe telefon.',
      },
      {
        question: 'Cum sunt protejate datele listei mele la export?',
        answer:
          'Fiecare export creează un snapshot temporar valabil 1 oră, cu noindex, nofollow și Cache-Control: no-store.',
      },
    ],
    closingEyebrow: 'De la rețetă la cumpărături',
    closingHeading: 'Trimite următoarea rețetă în Bring! în câteva secunde.',
    closingBody:
      'Descarcă TasteBuddy pentru iOS sau Android (v2.6.4+), salvează rețetele preferate și trimite ingredientele direct în Bring!.',
    relatedHeading: 'Descoperă mai mult din TasteBuddy',
    relatedLinks: [
      { label: 'Cum funcționează TasteBuddy', href: '/ro/cum-functioneaza/' },
      { label: 'Aplicație de rețete cu listă de cumpărături', href: '/solutions/recipe-app-with-shopping-list/' },
      { label: 'Planificare săptămânală a meselor', href: '/features/meal-planning/' },
      { label: 'Salvează rețete din Instagram', href: '/import/instagram/' },
      { label: 'Salvează rețete din TikTok', href: '/import/tiktok/' },
      { label: 'Ghiduri și FAQ', href: '/guides/' },
    ],
    howToTools: ['Aplicația TasteBuddy (v2.6.4 sau mai nouă)', 'Aplicația Bring! (iOS sau Android)'],
    featureList: [
      'Trimite ingredientele din rețete direct în aplicația Bring!',
      'Exportă întreaga listă săptămânală cu cantități și unități dintr-o atingere',
      'Scalează porțiile și debifează ce ai deja acasă înainte de export',
      'Deeplink oficial Bring! fără login sau conectare de cont',
      'Snapshot privat valabil 1 oră (noindex, Cache-Control: no-store)',
      'Funcționează pe iOS și Android',
    ],
  },
};
