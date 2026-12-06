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
    title: 'Recipes worth saving. Finally worth cooking.',
    intro: 'That recipe you saved somewhere? Give it a home. Bring your social saves, screenshots, and family favorites together in one recipe organizer app.',
    web: 'Or open the web app',
    download: 'Download TasteBuddy',
    sources: 'From wherever you find your next favorite',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'YouTube', 'Food blogs', 'Screenshots & notes'],
    heading: 'Less searching. More cooking.',
    steps: [
      { title: 'Found something good? Save it.', body: 'Share a recipe link with TasteBuddy, or import a screenshot or note. Keep the ingredients, instructions, and original source together.', link: 'See how importing works', href: '/how-it-works/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Sharing a recipe to TasteBuddy from the iPhone share sheet' },
      { title: 'Your recipes, all in one place.', body: 'The weeknight pasta. The cake everyone asks for. Search your own cookbook instead of scrolling through old saved posts.', link: 'Explore recipe organization', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Searching saved recipes by ingredient in TasteBuddy' },
      { title: 'Make a plan. Put dinner on the table.', body: 'Pick recipes for the week, add their ingredients to your shopping list, and follow the steps when it’s time to cook.', link: 'Explore meal planning', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Weekly meal plan built from saved recipes in TasteBuddy' },
    ],
    screenAlt: 'TasteBuddy recipe collection and recipe details, shown in English',
    shareCard: '/images/share-card.webp',
    closing: 'Your next dinner is already saved.',
    closingBody: 'Bring it into TasteBuddy and make something good.',
    guides: 'A little help getting started',
    links: [
      ['Save TikTok recipes', '/import/tiktok/'],
      ['Save Instagram recipes', '/import/instagram/'],
      ['Organize saved recipes', '/solutions/organize-saved-recipes/'],
      ['Plan meals from your recipes', '/features/meal-planning/'],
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
    title: 'Nicht nur speichern. Endlich auch kochen.',
    intro: 'Das Rezept war doch irgendwo? Gib deinen gespeicherten Posts, Screenshots und Familienrezepten ein Zuhause. Alles zusammen in deiner Rezept-App.',
    web: 'Oder die Web-App öffnen',
    download: 'TasteBuddy herunterladen',
    sources: 'Wo auch immer du dein nächstes Lieblingsrezept findest',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'YouTube', 'Foodblogs', 'Screenshots & Notizen'],
    heading: 'Weniger suchen. Mehr kochen.',
    steps: [
      { title: 'Etwas Leckeres entdeckt? Speichern.', body: 'Teile einen Rezept-Link mit TasteBuddy oder importiere einen Screenshot oder eine Notiz. Zutaten, Zubereitung und Quelle bleiben zusammen.', link: 'So funktioniert der Import', href: '/de/so-funktioniert-es/', screen: '/images/tastebuddy-rezepte-speichern.webp', alt: 'Ein Rezept über das iPhone-Teilen-Menü in TasteBuddy speichern' },
      { title: 'Deine Rezepte an einem Ort.', body: 'Die schnelle Pasta. Der Kuchen, nach dem alle fragen. Suche in deinem eigenen Kochbuch statt in alten gespeicherten Beiträgen.', link: 'Rezepte organisieren', href: '/de/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-rezepte-finden.webp', alt: 'Gespeicherte Rezepte in TasteBuddy nach Zutat durchsuchen' },
      { title: 'Planen, einkaufen, Essen auf den Tisch.', body: 'Wähle Rezepte für die Woche, übernimm die Zutaten in deine Einkaufsliste und koche Schritt für Schritt.', link: 'Mehr über die Rezept-App', href: '/de/so-funktioniert-es/', screen: '/images/tastebuddy-wochenplanung.webp', alt: 'Wochenplan aus gespeicherten Rezepten in TasteBuddy' },
    ],
    screenAlt: 'TasteBuddy Rezeptsammlung und Rezeptdetails auf Deutsch',
    shareCard: '/images/share-card-de.webp',
    closing: 'Dein nächstes Abendessen ist schon gespeichert.',
    closingBody: 'Hol es in TasteBuddy und koch etwas Gutes.',
    guides: 'Ein bisschen Hilfe zum Einstieg',
    links: [
      ['TikTok-Rezepte speichern', '/de/import/tiktok/'],
      ['Instagram-Rezepte speichern', '/de/import/instagram/'],
      ['Gespeicherte Rezepte organisieren', '/de/solutions/organize-saved-recipes/'],
      ['TasteBuddy vs Paprika', '/de/comparisons/tastebuddy-vs-paprika/'],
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
    title: 'Recetas que guardas. Por fin las cocinas.',
    intro: '¿Esa receta que guardaste en algún sitio? Dale un hogar. Reúne tus vídeos guardados, capturas de pantalla y recetas familiares en una sola app.',
    web: 'O abrir la app web',
    download: 'Descargar TasteBuddy',
    sources: 'Desde cualquier lugar donde encuentres tu próximo plato favorito',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'YouTube', 'Blogs de cocina', 'Capturas y notas'],
    heading: 'Busca menos. Cocina más.',
    steps: [
      { title: '¿Viste algo rico? Guárdalo.', body: 'Comparte el enlace de una receta con TasteBuddy o importa una captura o nota. Ingredientes, pasos y fuente original siempre juntos.', link: 'Cómo funciona la importación', href: '/es/como-funciona/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Compartir una receta en TasteBuddy desde el menú compartir del teléfono' },
      { title: 'Tus recetas, todas en un solo lugar.', body: 'La pasta entre semana. La tarta que todos te piden. Busca en tu propio recetario en vez de rebuscar en publicaciones antiguas.', link: 'Organizar recetas guardadas', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Buscar recetas guardadas por ingrediente en TasteBuddy' },
      { title: 'Planifica y pon la cena en la mesa.', body: 'Elige recetas para la semana, añade los ingredientes a tu lista de la compra y sigue los pasos al cocinar.', link: 'Explorar planificación semanal', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Menú semanal creado con tus recetas guardadas en TasteBuddy' },
    ],
    screenAlt: 'Colección de recetas y vista de detalles de TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Tu próxima cena ya está guardada.',
    closingBody: 'Tráela a TasteBuddy y cocina algo delicioso.',
    guides: 'Un poco de ayuda para empezar',
    links: [
      ['Cómo funciona TasteBuddy', '/es/como-funciona/'],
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
    title: 'Des recettes sauvegardées. Enfin cuisinées.',
    intro: 'Cette recette enregistrée quelque part ? Donnez-lui une vraie place. Rassemblez vos vidéos, captures d’écran et recettes familiales dans une seule application.',
    web: 'Ou ouvrir l’app web',
    download: 'Télécharger TasteBuddy',
    sources: 'Peu importe où vous trouvez votre prochaine envie',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'YouTube', 'Blogs culinaires', 'Captures & notes'],
    heading: 'Cherchez moins. Cuisinez plus.',
    steps: [
      { title: 'Une bonne idée ? Enregistrez-la.', body: 'Partagez un lien de recette vers TasteBuddy ou importez une capture ou une note. Ingrédients, étapes et source restent ensemble.', link: 'Voir comment fonctionne l’import', href: '/fr/comment-ca-marche/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Partager une recette vers TasteBuddy depuis le menu de partage' },
      { title: 'Toutes vos recettes au même endroit.', body: 'Les pâtes du soir. Le gâteau que tout le monde réclame. Recherchez dans votre propre carnet au lieu de fouiller d’anciens favoris.', link: 'Organiser ses recettes', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Rechercher une recette par ingrédient dans TasteBuddy' },
      { title: 'Planifiez. Passez à table.', body: 'Choisissez les repas de la semaine, ajoutez les ingrédients à votre liste de courses et suivez la recette étape par étape.', link: 'Découvrir le menu de la semaine', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Planification des repas de la semaine dans TasteBuddy' },
    ],
    screenAlt: 'Collection de recettes et fiche détaillée TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Votre prochain dîner est déjà sauvegardé.',
    closingBody: 'Importez-le dans TasteBuddy et préparez un bon plat.',
    guides: 'Un peu d’aide pour démarrer',
    links: [
      ['Comment ça marche', '/fr/comment-ca-marche/'],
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
    title: 'Receitas que você guarda. Finalmente na mesa.',
    intro: 'Aquela receita salva em algum lugar? Dê um lar a ela. Reúna seus vídeos salvos, prints e receitas de família em um só organizador de receitas.',
    web: 'Ou abrir o app web',
    download: 'Baixar TasteBuddy',
    sources: 'De onde quer que venha sua próxima receita favorita',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'YouTube', 'Blogs de receitas', 'Prints e notas'],
    heading: 'Procure menos. Cozinhe mais.',
    steps: [
      { title: 'Achou algo gostoso? Salve.', body: 'Compartilhe o link de uma receita com o TasteBuddy ou importe um print ou nota. Ingredientes, modo de preparo e fonte ficam juntos.', link: 'Veja como funciona a importação', href: '/pt/como-funciona/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Compartilhar uma receita com o TasteBuddy pelo menu de compartilhamento' },
      { title: 'Suas receitas em um só lugar.', body: 'A massa rápida da semana. O bolo que todo mundo pede. Pesquise no seu próprio livro de receitas em vez de rolar posts antigos.', link: 'Organizar receitas salvas', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Buscar receitas salvas por ingrediente no TasteBuddy' },
      { title: 'Planeje a semana e vá para a cozinha.', body: 'Escolha as receitas da semana, leve os ingredientes para a lista de compras e siga o passo a passo na hora de cozinhar.', link: 'Explorar cardápio semanal', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Planejamento semanal de refeições no TasteBuddy' },
    ],
    screenAlt: 'Coleção de receitas e detalhes de receita no TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Seu próximo jantar já está salvo.',
    closingBody: 'Traga para o TasteBuddy e prepare algo delicioso.',
    guides: 'Um pouco de ajuda para começar',
    links: [
      ['Como funciona o TasteBuddy', '/pt/como-funciona/'],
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
    title: 'Rețete salvate. În sfârșit și gătite.',
    intro: 'Rețeta aceea salvată pe undeva? Dă-i un loc sigur. Adună salvările din social media, capturile de ecran și rețetele familiei într-o singură aplicație.',
    web: 'Sau deschide aplicația web',
    download: 'Descarcă TasteBuddy',
    sources: 'De oriunde găsești următoarea ta rețetă preferată',
    sourceList: ['TikTok', 'Instagram', 'Pinterest', 'YouTube', 'Bloguri culinare', 'Capturi și notițe'],
    heading: 'Cauți mai puțin. Gătești mai mult.',
    steps: [
      { title: 'Ai găsit ceva bun? Salvează.', body: 'Trimite linkul unei rețete în TasteBuddy sau importă o captură de ecran ori o notiță. Ingredientele, pașii și sursa rămân împreună.', link: 'Vezi cum funcționează importul', href: '/ro/cum-functioneaza/', screen: '/images/tastebuddy-save-recipes.webp', alt: 'Partajarea unei rețete în TasteBuddy din meniul telefonului' },
      { title: 'Toate rețetele tale într-un singur loc.', body: 'Pastele rapide din timpul săptămânii. Prăjitura cerută de toți. Caută în propria carte de rețete în loc să derulezi postări vechi.', link: 'Organizează rețetele salvate', href: '/solutions/organize-saved-recipes/', screen: '/images/tastebuddy-find-recipes.webp', alt: 'Căutarea rețetelor salvate după ingredient în TasteBuddy' },
      { title: 'Fă un plan și pune cina pe masă.', body: 'Alege rețetele săptămânii, adaugă ingredientele în lista de cumpărături și urmează pașii simpli când gătești.', link: 'Planificarea meselor', href: '/features/meal-planning/', screen: '/images/tastebuddy-meal-planning.webp', alt: 'Plan săptămânal de mese creat în TasteBuddy' },
    ],
    screenAlt: 'Colecția de rețete și detaliile unei rețete în TasteBuddy',
    shareCard: '/images/share-card.webp',
    closing: 'Următoarea ta cină este deja salvată.',
    closingBody: 'Adu-o în TasteBuddy și gătește ceva gustos.',
    guides: 'Puțin ajutor pentru început',
    links: [
      ['Cum funcționează TasteBuddy', '/ro/cum-functioneaza/'],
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
