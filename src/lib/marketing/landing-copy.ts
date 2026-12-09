import type { SiteLocale } from '../i18n';

export interface LandingStep {
  title: string;
  body: string;
  link: string;
  href: string;
  screen: string;
  alt: string;
}

export interface LandingLocaleCopy {
  title: string;
  intro: string;
  web: string;
  download: string;
  sources: string;
  sourceList: string[];
  heading: string;
  steps: LandingStep[];
  screenAlt: string;
  shareCard: string;
  closing: string;
  closingBody: string;
  guides: string;
  links: [string, string][];
  nav: {
    mainLabel: string;
    languageLabel: string;
    howItWorks: string;
    guides: string;
    blog: string;
    iosAria: string;
    androidAria: string;
  };
  faqHeading: string;
}

export const landingCopy: Record<SiteLocale, LandingLocaleCopy> = {
  en: {
    title: 'Recipes you save. Meals you actually cook.',
    intro: 'Turn Instagram Reels, TikToks, Pinterest Pins, websites, screenshots, and PDFs into one searchable cookbook—with ingredients and steps ready when it’s time to cook.',
    web: 'Or open the web app',
    download: 'Download TasteBuddy',
    sources: 'From wherever you find your next favorite',
    sourceList: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs', 'Notes'],
    heading: 'Less searching. More cooking.',
    steps: [
      { title: 'Found something good? Save it.', body: 'Share a recipe link with TasteBuddy, or import a screenshot, PDF, or note. Keep the ingredients, steps, and original source together.', link: 'See how importing works', href: '/how-it-works/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Sharing a recipe to TasteBuddy from the iPhone share sheet' },
      { title: 'Your recipes, all in one place.', body: 'The weeknight pasta. The cake everyone asks for. Search your own cookbook by name or ingredient, adjust servings, and convert units automatically.', link: 'Explore recipe organization', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Searching saved recipes by ingredient in TasteBuddy' },
      { title: 'Make a plan. Put dinner on the table.', body: 'Add saved recipes to your meal plan, send their ingredients to your shopping list, and follow clear steps in cooking mode.', link: 'Explore meal planning', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Meal plan built from saved recipes in TasteBuddy' },
    ],
    screenAlt: 'TasteBuddy recipe collection and recipe details, shown in English',
    shareCard: '/images/share-card.webp',
    closing: 'Your next dinner is already saved.',
    closingBody: 'Bring it into TasteBuddy and make something good.',
    guides: 'A little help getting started',
    links: [
      ['Best apps to save recipes', '/best/apps-to-save-recipes/'],
      ['Save Instagram recipes', '/import/instagram/'],
      ['Save TikTok recipes', '/import/tiktok/'],
      ['Send recipes to Bring!', '/integrations/bring/'],
      ['Yummly alternative', '/alternatives/yummly/'],
      ['ReciMe alternative', '/alternatives/recime/'],
      ['Organize saved recipes', '/solutions/organize-saved-recipes/'],
    ],
    nav: {
      mainLabel: 'Main navigation',
      languageLabel: 'Language',
      howItWorks: 'How it works',
      guides: 'Guides',
      blog: 'Blog',
      iosAria: 'Download on the App Store',
      androidAria: 'Get it on Google Play',
    },
    faqHeading: 'Good questions.',
  },
  de: {
    title: 'Rezepte, die du speicherst. Gerichte, die du auch kochst.',
    intro: 'Mach aus Instagram Reels, TikToks, Pinterest-Pins, Websites, Screenshots und PDFs ein durchsuchbares Kochbuch – mit Zutaten und Schritten griffbereit, wenn du kochst.',
    web: 'Oder die Web-App öffnen',
    download: 'TasteBuddy herunterladen',
    sources: 'Wo auch immer du dein nächstes Lieblingsrezept findest',
    sourceList: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs', 'Notizen'],
    heading: 'Weniger suchen. Mehr kochen.',
    steps: [
      { title: 'Etwas Leckeres entdeckt? Speichern.', body: 'Teile einen Rezeptlink aus Instagram Reels, TikTok, Pinterest oder einer Website mit TasteBuddy – oder importiere einen Screenshot, ein PDF oder eine Notiz.', link: 'So funktioniert der Import', href: '/de/so-funktioniert-es/', screen: '/images/tastebuddy-rezepte-speichern.webp', alt: 'Ein Rezept über das iPhone-Teilen-Menü in TasteBuddy speichern' },
      { title: 'Deine Rezepte an einem Ort.', body: 'Die schnelle Pasta. Der Kuchen, nach dem alle fragen. Durchsuche dein Kochbuch nach Name oder Zutat, passe Portionen an und rechne Einheiten automatisch um.', link: 'Rezepte organisieren', href: '/de/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-rezepte-finden.webp', alt: 'Gespeicherte Rezepte in TasteBuddy nach Zutat durchsuchen' },
      { title: 'Planen, einkaufen, Essen auf den Tisch.', body: 'Wähle gespeicherte Rezepte für deinen Wochenplan, übernimm die Zutaten in deine Einkaufsliste – inklusive Knuspr-Integration – und koche Schritt für Schritt im Kochmodus.', link: 'Mehr über die Rezept-App', href: '/de/so-funktioniert-es/', screen: '/images/tastebuddy-wochenplanung.webp', alt: 'Wochenplan aus gespeicherten Rezepten in TasteBuddy' },
    ],
    screenAlt: 'TasteBuddy Rezeptsammlung und Rezeptdetails auf Deutsch',
    shareCard: '/images/share-card-de.webp',
    closing: 'Dein nächstes Abendessen ist schon gespeichert.',
    closingBody: 'Hol es in TasteBuddy und koch etwas Gutes.',
    guides: 'Ein bisschen Hilfe zum Einstieg',
    links: [
      ['TikTok-Rezepte speichern', '/de/import/tiktok/'],
      ['Instagram-Rezepte speichern', '/de/import/instagram/'],
      ['Rezepte an Bring! senden', '/de/integrations/bring/'],
      ['Beste Apps zum Rezepte speichern', '/de/best/apps-to-save-recipes/'],
      ['Rezept-App ohne Abo', '/rezept-app-ohne-abo/'],
      ['Gespeicherte Rezepte organisieren', '/de/solutions/organize-saved-recipes/'],
      ['TasteBuddy Blog', '/de/blog/'],
    ],
    nav: {
      mainLabel: 'Hauptnavigation',
      languageLabel: 'Sprache',
      howItWorks: 'So funktioniert’s',
      guides: 'Ratgeber',
      blog: 'Blog',
      iosAria: 'Im App Store laden',
      androidAria: 'Bei Google Play laden',
    },
    faqHeading: 'Noch Fragen?',
  },
  es: {
    title: 'Recetas que guardas. Platos que sí cocinas.',
    intro: 'Convierte videos, enlaces, capturas y archivos PDF en un recetario con búsqueda, con ingredientes y pasos listos cuando los necesites.',
    web: 'O abrir la app web',
    download: 'Descargar TasteBuddy',
    sources: 'Desde cualquier lugar donde encuentres tu próximo plato favorito',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'Blogs de cocina', 'Capturas y PDF', 'Notas'],
    heading: 'Busca menos. Cocina más.',
    steps: [
      { title: '¿Viste algo rico? Guárdalo.', body: 'Comparte el enlace de una receta con TasteBuddy o importa una captura, un PDF o una nota. Ingredientes, pasos y fuente original siempre juntos.', link: 'Cómo funciona la importación', href: '/es/como-funciona/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Compartir una receta en TasteBuddy desde el menú compartir del teléfono' },
      { title: 'Tus recetas, todas en un solo lugar.', body: 'La pasta entre semana. El pastel que todos te piden. Busca en tu recetario por nombre o ingrediente, ajusta porciones y convierte medidas automáticamente.', link: 'Organizar recetas guardadas', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Buscar recetas guardadas por ingrediente en TasteBuddy' },
      { title: 'Planifica y pon la cena en la mesa.', body: 'Elige recetas para tu plan semanal, añade los ingredientes a tu lista de compras y sigue los pasos en el modo de cocina.', link: 'Explorar plan semanal', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Plan semanal creado con tus recetas guardadas en TasteBuddy' },
    ],
    screenAlt: 'Colección de recetas y vista de detalles de TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Tu próxima cena ya está guardada.',
    closingBody: 'Tráela a TasteBuddy y cocina algo delicioso.',
    guides: 'Un poco de ayuda para empezar',
    links: [
      ['Cómo funciona TasteBuddy', '/es/como-funciona/'],
      ['Enviar recetas a Bring!', '/es/integrations/bring/'],
      ['Guardar recetas de TikTok', '/import/tiktok/'],
      ['Guardar recetas de Instagram', '/import/instagram/'],
      ['Comparativa de apps de recetas', '/best/apps-to-save-recipes/'],
    ],
    nav: {
      mainLabel: 'Navegación principal',
      languageLabel: 'Idioma',
      howItWorks: 'Cómo funciona',
      guides: 'Guías',
      blog: 'Blog',
      iosAria: 'Descargar en el App Store',
      androidAria: 'Disponible en Google Play',
    },
    faqHeading: 'Preguntas frecuentes',
  },
  fr: {
    title: 'Les recettes que vous gardez. Les plats que vous cuisinez.',
    intro: 'Transformez vidéos, liens, captures d’écran et PDF en un livre de recettes avec recherche, avec ingrédients et étapes prêts quand vous en avez besoin.',
    web: 'Ou ouvrir l’app web',
    download: 'Télécharger TasteBuddy',
    sources: 'Peu importe où vous trouvez votre prochaine envie',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'Blogs culinaires', 'Captures & PDF', 'Notes'],
    heading: 'Cherchez moins. Cuisinez plus.',
    steps: [
      { title: 'Une bonne idée ? Enregistrez-la.', body: 'Partagez un lien de recette vers TasteBuddy ou importez une capture, un PDF ou une note. Ingrédients, étapes et source restent ensemble.', link: 'Voir comment fonctionne l’import', href: '/fr/comment-ca-marche/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Partager une recette vers TasteBuddy depuis le menu de partage' },
      { title: 'Toutes vos recettes au même endroit.', body: 'Les pâtes du soir. Le gâteau que tout le monde réclame. Recherchez dans votre livre de recettes par nom ou ingrédient, ajustez les portions et convertissez les unités automatiquement.', link: 'Organiser vos recettes', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Rechercher une recette par ingrédient dans TasteBuddy' },
      { title: 'Planifiez. Passez à table.', body: 'Ajoutez vos recettes au planning, envoyez les ingrédients dans votre liste de courses et suivez les étapes en mode cuisine.', link: 'Découvrir le planning de repas', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Planning de repas de la semaine dans TasteBuddy' },
    ],
    screenAlt: 'Collection de recettes et fiche détaillée TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Votre prochain dîner est déjà sauvegardé.',
    closingBody: 'Importez-le dans TasteBuddy et préparez un bon plat.',
    guides: 'Un peu d’aide pour démarrer',
    links: [
      ['Comment ça marche', '/fr/comment-ca-marche/'],
      ['Envoyer vos recettes vers Bring!', '/fr/integrations/bring/'],
      ['Enregistrer depuis TikTok', '/import/tiktok/'],
      ['Enregistrer depuis Instagram', '/import/instagram/'],
      ['Meilleures apps de recettes', '/best/apps-to-save-recipes/'],
    ],
    nav: {
      mainLabel: 'Navigation principale',
      languageLabel: 'Langue',
      howItWorks: 'Comment ça marche',
      guides: 'Guides',
      blog: 'Blog',
      iosAria: 'Télécharger dans l’App Store',
      androidAria: 'Disponible sur Google Play',
    },
    faqHeading: 'Questions fréquentes',
  },
  pt: {
    title: 'Receitas que você salva. Pratos que você prepara.',
    intro: 'Transforme vídeos, links, prints e PDFs em um livro de receitas com busca, com ingredientes e passos prontos quando precisar.',
    web: 'Ou abrir o app web',
    download: 'Baixar TasteBuddy',
    sources: 'De onde quer que venha sua próxima receita favorita',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'Blogs de receitas', 'Prints e PDFs', 'Notas'],
    heading: 'Procure menos. Cozinhe mais.',
    steps: [
      { title: 'Achou algo gostoso? Salve.', body: 'Compartilhe o link de uma receita com o TasteBuddy ou importe um print, PDF ou nota. Ingredientes, modo de preparo e fonte ficam juntos.', link: 'Veja como funciona a importação', href: '/pt/como-funciona/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Compartilhar uma receita com o TasteBuddy pelo menu de compartilhamento' },
      { title: 'Suas receitas em um só lugar.', body: 'A massa rápida da semana. O bolo que todo mundo pede. Pesquise no seu livro de receitas por nome ou ingrediente, ajuste porções e converta medidas automaticamente.', link: 'Organizar receitas salvas', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Buscar receitas salvas por ingrediente no TasteBuddy' },
      { title: 'Planeje a semana e vá para a cozinha.', body: 'Adicione suas receitas ao plano semanal, leve os ingredientes para a lista de compras e siga o passo a passo no modo de cozinha.', link: 'Explorar plano semanal', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Plano semanal de refeições no TasteBuddy' },
    ],
    screenAlt: 'Coleção de receitas e detalhes de receita no TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Seu próximo jantar já está salvo.',
    closingBody: 'Traga para o TasteBuddy e prepare algo delicioso.',
    guides: 'Um pouco de ajuda para começar',
    links: [
      ['Como funciona o TasteBuddy', '/pt/como-funciona/'],
      ['Enviar receitas para o Bring!', '/pt/integrations/bring/'],
      ['Salvar receitas do TikTok', '/import/tiktok/'],
      ['Salvar receitas do Instagram', '/import/instagram/'],
      ['Melhores apps para salvar receitas', '/best/apps-to-save-recipes/'],
    ],
    nav: {
      mainLabel: 'Navegação principal',
      languageLabel: 'Idioma',
      howItWorks: 'Como funciona',
      guides: 'Guias',
      blog: 'Blog',
      iosAria: 'Baixar na App Store',
      androidAria: 'Disponível no Google Play',
    },
    faqHeading: 'Perguntas frequentes',
  },
  ro: {
    title: 'Rețete pe care le salvezi. Preparate pe care chiar le gătești.',
    intro: 'Transformă videoclipuri, linkuri, capturi de ecran și PDF-uri într-o carte de bucate în care găsești orice ușor, cu ingredientele și pașii gata când ai nevoie.',
    web: 'Sau deschide aplicația web',
    download: 'Descarcă TasteBuddy',
    sources: 'De oriunde găsești următoarea ta rețetă preferată',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'Bloguri culinare', 'Capturi și PDF-uri', 'Notițe'],
    heading: 'Cauți mai puțin. Gătești mai mult.',
    steps: [
      { title: 'Ai găsit ceva bun? Salvează.', body: 'Trimite linkul unei rețete în TasteBuddy sau importă o captură de ecran, un PDF ori o notiță. Ingredientele, pașii și sursa rămân împreună.', link: 'Vezi cum funcționează importul', href: '/ro/cum-functioneaza/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Distribuirea unei rețete în TasteBuddy din meniul telefonului' },
      { title: 'Toate rețetele tale într-un singur loc.', body: 'Pastele rapide din timpul săptămânii. Prăjitura cerută de toți. Caută în propria carte de bucate după nume sau ingredient, ajustează porțiile și convertește unitățile automat.', link: 'Organizează rețetele salvate', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Căutarea rețetelor salvate după ingredient în TasteBuddy' },
      { title: 'Fă un plan și pune cina pe masă.', body: 'Adaugă rețetele în planul săptămânal, trimite ingredientele în lista de cumpărături și urmează pașii în modul de gătit.', link: 'Planificarea meselor', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Plan săptămânal de mese creat în TasteBuddy' },
    ],
    screenAlt: 'Colecția de rețete și detaliile unei rețete în TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Următoarea ta cină este deja salvată.',
    closingBody: 'Adu-o în TasteBuddy și gătește ceva gustos.',
    guides: 'Puțin ajutor pentru început',
    links: [
      ['Cum funcționează TasteBuddy', '/ro/cum-functioneaza/'],
      ['Trimite rețete în Bring!', '/ro/integrations/bring/'],
      ['Salvează rețete din TikTok', '/import/tiktok/'],
      ['Salvează rețete din Instagram', '/import/instagram/'],
      ['Cele mai bune aplicații de rețete', '/best/apps-to-save-recipes/'],
    ],
    nav: {
      mainLabel: 'Navigare principală',
      languageLabel: 'Limbă',
      howItWorks: 'Cum funcționează',
      guides: 'Ghiduri',
      blog: 'Blog',
      iosAria: 'Descarcă din App Store',
      androidAria: 'Disponibil pe Google Play',
    },
    faqHeading: 'Întrebări frecvente',
  },
};
