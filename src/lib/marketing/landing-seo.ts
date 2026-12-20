import stats from '../../../content/stats.json';
import { LOCALE_CONFIG, type SiteLocale } from '../i18n';

export const landingMeta: Record<SiteLocale, { title: string; description: string }> = {
  en: {
    title: 'Recipe Organizer App: Save & Plan Recipes | TasteBuddy',
    description: 'Save recipes from Instagram Reels, TikTok, Pinterest & websites. Turn saves into a cookbook, meal plan & grocery list—free to start or Lifetime.',
  },
  de: {
    title: 'Rezept-App: Rezepte speichern & planen | TasteBuddy',
    description: 'Speichere Rezepte aus Instagram Reels, TikTok, Pinterest & Websites. Mit Wochenplan, Einkaufsliste, Knuspr-Integration & optionalem Lifetime.',
  },
  es: {
    title: 'App de Recetas: Guarda y Planifica Comidas | TasteBuddy',
    description: 'Guarda recetas de TikTok, Instagram, blogs, capturas y PDF. TasteBuddy las organiza en tu recetario con plan semanal y lista de compras.',
  },
  fr: {
    title: 'App Recettes : Enregistrer & Planifier | TasteBuddy',
    description: 'Enregistrez vos recettes depuis TikTok, Instagram, sites, captures et PDF. TasteBuddy les transforme en livre de recettes, planning et liste de courses.',
  },
  pt: {
    title: 'App de Receitas: Salvar e Planejar Refeições | TasteBuddy',
    description: 'Salve receitas do TikTok, Instagram, sites, prints e PDFs. O TasteBuddy organiza tudo em um livro de receitas com plano semanal e lista de compras.',
  },
  ro: {
    title: 'Aplicație Rețete: Salvează și Planifică Mese | TasteBuddy',
    description: 'Salvează rețete din TikTok, Instagram, site-uri, capturi și PDF-uri. TasteBuddy le transformă într-o carte de bucate, plan săptămânal și listă de cumpărături.',
  },
};

export const landingFaqs: Record<SiteLocale, { question: string; answer: string }[]> = {
  en: [
    { question: 'What is TasteBuddy?', answer: 'TasteBuddy is a recipe organizer app for iPhone, Android, and the web. Save recipes from social media, websites, screenshots, PDFs, handwritten cards, and notes in one searchable cookbook, read them offline, adjust servings, and organize them into cookbooks.' },
    { question: 'How do I save recipes from TikTok and Instagram?', answer: 'Share the recipe link with TasteBuddy or paste it into the app. TasteBuddy extracts available ingredients and steps into a clean recipe. Results depend on the source: private posts, inaccessible links, or videos without recipe details may need a screenshot or manual additions.' },
    { question: 'Can I collect recipes from websites, screenshots, and PDFs?', answer: 'Yes. Import a recipe link from a food blog or website, or add a screenshot, PDF, photographed recipe card, or note. Keep everything together instead of searching through browser bookmarks and your photo library.' },
    { question: 'What is free and what is in TasteBuddy Premium?', answer: 'You can start on the Free tier with limited recipe imports, cookbooks, search, serving adjustments, offline access, and sync across devices. TasteBuddy Premium ($29.99/year with a 7-day free trial) or the optional one-time Lifetime unlock (no subscription required) gives you unlimited imports, recipe translation, automatic unit conversion, and estimated nutrition. Meal Plan, Shopping List, and Cooking Mode are included for everyone.' },
    { question: 'Where can I use TasteBuddy?', answer: 'TasteBuddy is available for iPhone and Android, with a web app for your browser. Use the App Store or Google Play links on this page to download it, or choose Open Web App.' },
  ],
  de: [
    { question: 'Was ist TasteBuddy?', answer: 'TasteBuddy ist eine Rezept-App für iPhone, Android und den Browser. Sammle Rezepte aus Social Media, Websites, Screenshots, PDFs, handgeschriebenen Rezeptkarten und Notizen in einem durchsuchbaren Kochbuch, lies sie auch offline und passe Portionen direkt an.' },
    { question: 'Wie kann ich TikTok-Rezepte und Instagram-Rezepte speichern?', answer: 'Teile den Rezeptlink mit TasteBuddy oder füge ihn in der App ein. TasteBuddy übernimmt verfügbare Zutaten und Zubereitungsschritte. Bei privaten Beiträgen, nicht erreichbaren Links oder Videos ohne Rezeptangaben kann ein Screenshot oder eine manuelle Ergänzung nötig sein.' },
    { question: 'Kann ich Rezepte von Websites, aus Screenshots und PDFs sammeln?', answer: 'Ja. Importiere einen Rezeptlink von einem Foodblog oder einer Website oder füge einen Screenshot, ein PDF, eine fotografierte Rezeptkarte oder eine Notiz hinzu. So findest du deine Rezepte an einem Ort statt in Lesezeichen und deiner Fotogalerie.' },
    { question: 'Was ist kostenlos und was gehört zu TasteBuddy Premium?', answer: 'Du startest kostenlos im Free Tier mit begrenzten Rezept-Importen, Kochbüchern, Suche, Portionsanpassung, Offline-Zugriff und Synchronisierung. Mit TasteBuddy Premium (29,99 €/Jahr inkl. 7-Tage Free Trial) oder dem optionalen Lifetime-Einmalkauf ohne Abo-Zwang erhältst du unbegrenzte Importe, Rezeptübersetzung, Einheitenumrechnung und geschätzte Nährwerte. Wochenplan, Einkaufsliste inkl. Knuspr-Integration und Kochmodus sind für alle enthalten.' },
    { question: 'Auf welchen Geräten kann ich TasteBuddy nutzen?', answer: 'TasteBuddy gibt es für iPhone und Android sowie als Web-App im Browser. Lade die App über den App Store oder Google Play herunter oder wähle auf dieser Seite Web-App öffnen.' },
  ],
  es: [
    { question: '¿Qué es TasteBuddy?', answer: 'TasteBuddy es una app de recetas para iPhone, Android y web. Reúne recetas de redes sociales, sitios web, capturas de pantalla, PDF, tarjetas escritas a mano y notas en un recetario con búsqueda, acceso sin conexión y ajuste de porciones.' },
    { question: '¿Cómo guardo recetas de TikTok e Instagram?', answer: 'Comparte el enlace de la receta con TasteBuddy o pégalo en la app. TasteBuddy extrae ingredientes y pasos disponibles automáticamente. En publicaciones privadas o videos sin detalles escritos puedes usar una captura o añadir notas antes de cocinar.' },
    { question: '¿Puedo guardar recetas de blogs, capturas y archivos PDF?', answer: 'Sí. Importa enlaces de cualquier blog de cocina o sube una captura de pantalla, un PDF, una foto de una tarjeta de receta o una nota para tener todo en un solo lugar.' },
    { question: '¿Qué incluye la versión gratuita y qué añade TasteBuddy Premium?', answer: 'Puedes empezar gratis con importaciones limitadas, libros de cocina, búsqueda, ajuste de porciones, acceso sin conexión y sincronización. TasteBuddy Premium desbloquea importaciones ilimitadas, traducción de recetas y conversión automática de unidades. El plan semanal, la lista de compras y el modo de cocina están incluidos para todos.' },
    { question: '¿En qué dispositivos funciona TasteBuddy?', answer: 'TasteBuddy está disponible para iPhone, Android y como aplicación web en tu navegador, sincronizando tu colección en todos tus dispositivos.' },
  ],
  fr: [
    { question: 'Qu’est-ce que TasteBuddy ?', answer: 'TasteBuddy est une application de recettes pour iPhone, Android et le web. Rassemblez vos recettes depuis les réseaux sociaux, sites web, captures d’écran, PDF, fiches manuscrites et notes dans un livre de recettes consultable hors ligne avec ajustement des portions.' },
    { question: 'Comment enregistrer des recettes depuis TikTok et Instagram ?', answer: 'Partagez le lien de la recette vers TasteBuddy ou collez-le dans l’app. TasteBuddy extrait les ingrédients et les étapes disponibles. Pour les publications privées ou sans texte détaillé, vous pouvez importer une capture d’écran ou compléter manuellement.' },
    { question: 'Puis-je enregistrer des recettes de sites web, captures et PDF ?', answer: 'Oui. Importez le lien d’un blog culinaire ou ajoutez une capture d’écran, un PDF, une photo de fiche recette ou une note pour tout retrouver au même endroit.' },
    { question: 'Qu’est-ce qui est gratuit et qu’ajoute TasteBuddy Premium ?', answer: 'Vous pouvez commencer gratuitement avec un nombre limité d’imports, vos livres de recettes, la recherche, l’ajustement des portions, l’accès hors ligne et la synchronisation. TasteBuddy Premium débloque les imports illimités, la traduction et la conversion automatique des unités. Le planning, la liste de courses et le mode cuisine sont inclus pour tous.' },
    { question: 'Où puis-je utiliser TasteBuddy ?', answer: 'TasteBuddy fonctionne sur iPhone, Android et dans votre navigateur grâce à l’application web, avec synchronisation entre tous vos appareils.' },
  ],
  pt: [
    { question: 'O que é o TasteBuddy?', answer: 'O TasteBuddy é um app de receitas para iPhone, Android e web. Reúna receitas de redes sociais, sites, prints, PDFs, fichas manuscritas e notas em um livro de receitas com busca, acesso offline e ajuste de porções.' },
    { question: 'Como salvar receitas do TikTok e do Instagram?', answer: 'Compartilhe o link da receita com o TasteBuddy ou cole a URL no app. O TasteBuddy extrai os ingredientes e o modo de preparo disponíveis. Em posts privados ou vídeos sem texto, basta importar um print ou ajustar manualmente.' },
    { question: 'Posso salvar receitas de sites, prints e PDFs?', answer: 'Sim. Importe links de qualquer blog de culinária ou envie um print, PDF, foto de receita escrita à mão ou nota para manter tudo organizado no mesmo lugar.' },
    { question: 'O que é gratuito e o que inclui o TasteBuddy Premium?', answer: 'Você pode começar grátis com importações limitadas, livros de receitas, busca, ajuste de porções, acesso offline e sincronização. O TasteBuddy Premium libera importações ilimitadas, tradução de receitas e conversão automática de unidades. Plano semanal, lista de compras e modo de cozinha estão incluídos para todos.' },
    { question: 'Onde posso usar o TasteBuddy?', answer: 'O TasteBuddy está disponível para iPhone, Android e no navegador pelo app web, mantendo sua coleção sincronizada em todos os aparelhos.' },
  ],
  ro: [
    { question: 'Ce este TasteBuddy?', answer: 'TasteBuddy este o aplicație de rețete pentru iPhone, Android și web. Adună rețete din social media, site-uri, capturi de ecran, PDF-uri, rețete scrise de mână și notițe într-o carte de bucate cu căutare, acces offline și ajustare a porțiilor.' },
    { question: 'Cum salvez rețete din TikTok și Instagram?', answer: 'Trimite linkul rețetei către TasteBuddy sau lipește-l în aplicație. TasteBuddy extrage ingredientele și pașii disponibili. Pentru postări private sau clipuri fără detalii scrise, poți importa o captură de ecran sau completa manual.' },
    { question: 'Pot salva rețete de pe site-uri, capturi de ecran și PDF-uri?', answer: 'Da. Importă linkuri de pe orice blog culinar sau adaugă o captură de ecran, un PDF, fotografia unei rețete de familie ori o notiță pentru a le păstra pe toate într-un singur loc.' },
    { question: 'Ce este gratuit și ce oferă TasteBuddy Premium?', answer: 'Poți începe gratuit cu un număr limitat de importuri, cărți de bucate, căutare, ajustarea porțiilor, acces offline și sincronizare. TasteBuddy Premium deblochează importuri nelimitate, traducerea rețetelor și conversia automată a unităților. Planul săptămânal, lista de cumpărături și modul de gătit sunt incluse pentru toți.' },
    { question: 'Pe ce dispozitive pot folosi TasteBuddy?', answer: 'TasteBuddy funcționează pe iPhone, Android și în browser prin aplicația web, sincronizând colecția ta pe toate dispozitivele.' },
  ],
};

const featureLists: Record<SiteLocale, string[]> = {
  en: ['Recipe import from Instagram Reels, TikTok, Pinterest, websites, screenshots, and PDFs', 'Searchable cookbooks & offline access', 'Meal Plan', 'Shopping List', 'Cooking Mode', 'Recipe translation & unit conversion'],
  de: ['Rezepte aus Instagram Reels, TikTok, Pinterest, Websites, Screenshots und PDFs importieren', 'Durchsuchbare Kochbücher & Offline-Zugriff', 'Wochenplan', 'Einkaufsliste & Knuspr-Integration', 'Kochmodus', 'Rezeptübersetzung & Einheitenumrechnung'],
  es: ['Importación de recetas desde enlaces, capturas y PDF', 'Recetario con búsqueda y acceso sin conexión', 'Plan semanal', 'Lista de compras', 'Modo de cocina', 'Traducción de recetas y conversión de unidades'],
  fr: ['Import de recettes depuis liens, captures et PDF', 'Livres de recettes et accès hors ligne', 'Planning de repas', 'Liste de courses', 'Mode cuisine', 'Traduction et conversion d’unités'],
  pt: ['Importação de receitas por links, prints e PDFs', 'Livros de receitas com busca e acesso offline', 'Plano semanal', 'Lista de compras', 'Modo de cozinha', 'Tradução de receitas e conversão de unidades'],
  ro: ['Import de rețete din linkuri, capturi și PDF-uri', 'Cărți de bucate cu căutare și acces offline', 'Plan săptămânal', 'Listă de cumpărături', 'Mod de gătit', 'Traducerea rețetelor și conversia unităților'],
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
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: cfg.currency },
      { '@type': 'Offer', name: 'Premium Annual (7-day free trial)', price: '29.99', priceCurrency: cfg.currency },
    ],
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
