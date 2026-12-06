import stats from '../../../content/stats.json';
import { LOCALE_CONFIG, type SiteLocale } from '../i18n';

export const landingMeta: Record<SiteLocale, { title: string; description: string }> = {
  en: {
    title: 'Recipe Organizer App: Save & Plan Recipes | TasteBuddy',
    description: 'Save recipes from TikTok, Instagram, websites, screenshots, and notes. TasteBuddy turns saved recipes into a searchable cookbook, meal plan, and shopping list.',
  },
  de: {
    title: 'Rezept-App: Rezepte speichern & planen | TasteBuddy',
    description: 'Speichere Rezepte aus TikTok, Instagram, Websites, Screenshots und Notizen. TasteBuddy macht daraus ein Kochbuch, einen Wochenplan und eine Einkaufsliste.',
  },
  es: {
    title: 'App de Recetas: Guarda y Planifica Comidas | TasteBuddy',
    description: 'Guarda recetas de TikTok, Instagram, blogs, capturas y notas. TasteBuddy las organiza en tu recetario digital con menú semanal y lista de la compra.',
  },
  fr: {
    title: 'App Recettes : Enregistrer & Planifier | TasteBuddy',
    description: 'Enregistrez vos recettes depuis TikTok, Instagram, sites, captures et notes. TasteBuddy les transforme en carnet de recettes, menu et liste de courses.',
  },
  pt: {
    title: 'App de Receitas: Salvar e Planejar Refeições | TasteBuddy',
    description: 'Salve receitas do TikTok, Instagram, sites, prints e notas. O TasteBuddy organiza tudo em um livro de receitas com cardápio semanal e lista de compras.',
  },
  ro: {
    title: 'Aplicație Rețete: Salvează și Planifică Mese | TasteBuddy',
    description: 'Salvează rețete din TikTok, Instagram, site-uri, capturi și notițe. TasteBuddy le transformă într-o carte de rețete, plan săptămânal și listă de cumpărături.',
  },
};

export const landingFaqs: Record<SiteLocale, { question: string; answer: string }[]> = {
  en: [
    { question: 'What is TasteBuddy?', answer: 'TasteBuddy is a recipe organizer app for iPhone, Android, and the web. Collect recipes from social media, websites, screenshots, handwritten cards, and notes in a searchable digital cookbook, then use them for meal planning, shopping lists, and step-by-step cooking.' },
    { question: 'How do I save recipes from TikTok and Instagram?', answer: 'Share the recipe link with TasteBuddy or paste it into the app. TasteBuddy can extract available recipe information into ingredients and instructions. Results depend on the source: private posts, inaccessible links, or videos without recipe details may need a screenshot or manual additions. Review the imported recipe before cooking.' },
    { question: 'Can I collect recipes from websites and screenshots?', answer: 'Yes. Import a recipe link from a food blog or website, or add a screenshot, photographed recipe card, or note. Keep these recipes together instead of searching through browser bookmarks and your photo library.' },
    { question: 'Can I make a meal plan and shopping list from my recipes?', answer: 'Yes. Choose saved recipes for your meal plan and add their ingredients to a shopping list. Open the recipe when you are ready to cook and follow its preparation steps.' },
    { question: 'Where can I use TasteBuddy?', answer: 'TasteBuddy is available for iPhone and Android, with a web app for your browser. Use the App Store or Google Play links on this page to download it, or choose Open Web App.' },
  ],
  de: [
    { question: 'Was ist TasteBuddy?', answer: 'TasteBuddy ist eine Rezept-App für iPhone, Android und den Browser. Sammle Rezepte aus Social Media, Websites, Screenshots, handgeschriebenen Rezeptkarten und Notizen in einem durchsuchbaren digitalen Kochbuch. Erstelle daraus einen Wochenplan und eine Einkaufsliste und koche Schritt für Schritt.' },
    { question: 'Wie kann ich TikTok-Rezepte und Instagram-Rezepte speichern?', answer: 'Teile den Rezept-Link mit TasteBuddy oder füge ihn in der App ein. TasteBuddy übernimmt verfügbare Rezeptinformationen als Zutaten und Zubereitungsschritte. Bei privaten Beiträgen, nicht erreichbaren Links oder Videos ohne Rezeptangaben kann ein Screenshot oder eine manuelle Ergänzung nötig sein. Prüfe das importierte Rezept vor dem Kochen.' },
    { question: 'Kann ich Rezepte von Websites und aus Screenshots sammeln?', answer: 'Ja. Importiere einen Rezept-Link von einem Foodblog oder einer Website oder füge einen Screenshot, eine fotografierte Rezeptkarte oder eine Notiz hinzu. So findest du deine Rezepte an einem Ort statt in Lesezeichen und deiner Fotogalerie.' },
    { question: 'Kann ich aus meinen Rezepten einen Wochenplan und eine Einkaufsliste erstellen?', answer: 'Ja. Wähle gespeicherte Rezepte für deinen Wochenplan und übernimm ihre Zutaten in eine Einkaufsliste. Zum Kochen öffnest du das Rezept und folgst den Zubereitungsschritten.' },
    { question: 'Auf welchen Geräten kann ich TasteBuddy nutzen?', answer: 'TasteBuddy gibt es für iPhone und Android sowie als Web-App im Browser. Lade die App über den App Store oder Google Play herunter oder wähle auf dieser Seite Web-App öffnen.' },
  ],
  es: [
    { question: '¿Qué es TasteBuddy?', answer: 'TasteBuddy es una app organizadora de recetas para iPhone, Android y web. Reúne recetas de redes sociales, sitios web, capturas de pantalla, tarjetas escritas a mano y notas en un recetario digital con buscador, menú semanal, lista de la compra y modo cocina paso a paso.' },
    { question: '¿Cómo guardo recetas de TikTok e Instagram?', answer: 'Comparte el enlace de la receta con TasteBuddy o pégalo en la app. TasteBuddy extrae ingredientes y pasos disponibles automáticamente. En publicaciones privadas o vídeos sin detalles escritos puedes usar una captura o añadir notas antes de cocinar.' },
    { question: '¿Puedo guardar recetas de blogs y capturas de pantalla?', answer: 'Sí. Importa enlaces de cualquier blog de cocina o sube una captura de pantalla, foto de una tarjeta de receta o nota para tener todo en un solo lugar.' },
    { question: '¿Puedo crear un menú semanal y una lista de la compra?', answer: 'Sí. Selecciona tus recetas guardadas para el plan semanal y envía automáticamente los ingredientes a una lista de la compra compartida.' },
    { question: '¿En qué dispositivos funciona TasteBuddy?', answer: 'TasteBuddy está disponible para iPhone, Android y como aplicación web en tu navegador, sincronizando tu colección en todos tus dispositivos.' },
  ],
  fr: [
    { question: 'Qu’est-ce que TasteBuddy ?', answer: 'TasteBuddy est une application d’organisation de recettes pour iPhone, Android et le web. Rassemblez vos recettes depuis les réseaux sociaux, sites web, captures d’écran, fiches manuscrites et notes dans un carnet numérique avec planification des repas et liste de courses.' },
    { question: 'Comment enregistrer des recettes depuis TikTok et Instagram ?', answer: 'Partagez le lien de la recette vers TasteBuddy ou collez-le dans l’app. TasteBuddy extrait les ingrédients et les étapes disponibles. Pour les publications privées ou sans texte détaillé, vous pouvez importer une capture d’écran ou compléter manuellement.' },
    { question: 'Puis-je enregistrer des recettes de sites web et de captures d’écran ?', answer: 'Oui. Importez le lien d’un blog culinaire ou ajoutez une capture d’écran, une photo de fiche recette ou une note pour tout retrouver au même endroit.' },
    { question: 'Puis-je créer un menu de la semaine et une liste de courses ?', answer: 'Oui. Choisissez vos recettes enregistrées pour votre menu hebdomadaire et ajoutez leurs ingrédients à une liste de courses partagée en un clic.' },
    { question: 'Où puis-je utiliser TasteBuddy ?', answer: 'TasteBuddy fonctionne sur iPhone, Android et dans votre navigateur grâce à l’application web, avec synchronisation entre tous vos appareils.' },
  ],
  pt: [
    { question: 'O que é o TasteBuddy?', answer: 'O TasteBuddy é um aplicativo organizador de receitas para iPhone, Android e web. Reúna receitas de redes sociais, sites, prints, fichas manuscritas e notas em um livro digital pesquisável com cardápio semanal, lista de compras e modo de preparo passo a passo.' },
    { question: 'Como salvar receitas do TikTok e do Instagram?', answer: 'Compartilhe o link da receita com o TasteBuddy ou cole a URL no app. O TasteBuddy extrai os ingredientes e o modo de preparo disponíveis. Em posts privados ou vídeos sem texto, basta importar um print ou ajustar manualmente.' },
    { question: 'Posso salvar receitas de sites e prints de tela?', answer: 'Sim. Importe links de qualquer blog de culinária ou envie um print, foto de receita escrita à mão ou nota para manter tudo organizado no mesmo lugar.' },
    { question: 'Consigo montar um cardápio semanal e lista de compras?', answer: 'Sim. Escolha as receitas salvas para a semana e envie os ingredientes direto para uma lista de compras compartilhada.' },
    { question: 'Onde posso usar o TasteBuddy?', answer: 'O TasteBuddy está disponível para iPhone, Android e no navegador pelo app web, mantendo sua coleção sincronizada em todos os aparelhos.' },
  ],
  ro: [
    { question: 'Ce este TasteBuddy?', answer: 'TasteBuddy este o aplicație de organizare a rețetelor pentru iPhone, Android și web. Adună rețete din social media, site-uri, capturi de ecran, rețete scrise de mână și notițe într-o carte digitală cu plan săptămânal, listă de cumpărături și gătit pas cu pas.' },
    { question: 'Cum salvez rețete din TikTok și Instagram?', answer: 'Trimite linkul rețetei către TasteBuddy sau lipește-l în aplicație. TasteBuddy extrage ingredientele și pașii disponibili. Pentru postări private sau clipuri fără detalii scrise, poți importa o captură de ecran sau completa manual.' },
    { question: 'Pot salva rețete de pe site-uri și din capturi de ecran?', answer: 'Da. Importă linkuri de pe orice blog culinar sau adaugă o captură de ecran, fotografia unei rețete de familie ori o notiță pentru a le păstra pe toate într-un singur loc.' },
    { question: 'Pot crea un plan săptămânal și o listă de cumpărături?', answer: 'Da. Alege rețetele salvate pentru planul săptămânal și adaugă automat ingredientele într-o listă de cumpărături partajată.' },
    { question: 'Pe ce dispozitive pot folosi TasteBuddy?', answer: 'TasteBuddy funcționează pe iPhone, Android și în browser prin aplicația web, sincronizând colecția ta pe toate dispozitivele.' },
  ],
};

const featureLists: Record<SiteLocale, string[]> = {
  en: ['Recipe import and collection', 'Searchable digital cookbook', 'Meal planning', 'Shopping lists', 'Step-by-step cooking'],
  de: ['Rezepte importieren und sammeln', 'Durchsuchbares digitales Kochbuch', 'Wochenplan', 'Einkaufsliste', 'Schritt-für-Schritt-Kochansicht'],
  es: ['Importación y colección de recetas', 'Recetario digital con buscador', 'Planificación semanal de comidas', 'Listas de la compra', 'Cocina paso a paso'],
  fr: ['Importation et collection de recettes', 'Carnet de recettes numérique', 'Planification des repas', 'Listes de courses', 'Cuisine étape par étape'],
  pt: ['Importação e coleção de receitas', 'Livro de receitas digital', 'Planejamento semanal de refeições', 'Listas de compras', 'Modo de preparo passo a passo'],
  ro: ['Import și colecție de rețete', 'Carte digitală de rețete cu căutare', 'Planificare săptămânală a meselor', 'Liste de cumpărături', 'Gătit pas cu pas'],
};

export function getLandingPageSchema(locale: SiteLocale, description: string) {
  const cfg = LOCALE_CONFIG[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://taste-buddy.app/#app',
    name: 'TasteBuddy',
    url: `https://taste-buddy.app${cfg.homePath}`,
    description,
    inLanguage: locale,
    operatingSystem: 'iOS, Android, Web',
    applicationCategory: 'LifestyleApplication',
    applicationSubCategory: 'Food & Drink',
    image: 'https://taste-buddy.app/Icon.png',
    featureList: featureLists[locale],
    downloadUrl: [
      'https://apps.apple.com/app/id6554007741',
      'https://play.google.com/store/apps/details?id=app.tastebuddy',
    ],
    publisher: { '@type': 'Organization', name: 'TasteBuddy', url: 'https://taste-buddy.app/' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency },
    ...(stats.app_rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: stats.app_rating.rating_value,
        ratingCount: stats.app_rating.rating_count,
        bestRating: 5,
        worstRating: 1,
      },
    }),
  };
}
