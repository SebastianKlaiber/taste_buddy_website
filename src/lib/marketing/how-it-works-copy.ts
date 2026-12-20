import type { SiteLocale } from '../i18n';

export interface HowItWorksStep {
  label: string;
  title: string;
  body: string;
  detail: string;
  image: string;
  shareCard?: string;
  alt: string;
}

export interface HowItWorksCopy {
  title: string;
  description: string;
  eyebrow: string;
  headlineBefore: string;
  headlineAccent: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  sourcesLabel: string;
  sources: string[];
  trailLabel: string;
  trailTitle: string;
  trailIntro: string;
  steps: HowItWorksStep[];
  proofTitle: string;
  proofItems: [string, string][];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  finalTitle: string;
  finalBody: string;
  finalCta: string;
  homeLabel: string;
  breadcrumbAria: string;
}

export const howItWorksCopy: Record<SiteLocale, HowItWorksCopy> = {
  en: {
    title: 'How TasteBuddy Works: From Saved Recipe to Dinner',
    description: 'Save recipes from social media, websites, or screenshots, find them fast, and turn them into a weekly meal plan, shopping list, and dinner.',
    eyebrow: 'How TasteBuddy works',
    headlineBefore: 'From saved recipe to',
    headlineAccent: 'dinner',
    intro: 'TasteBuddy closes the gap between “I want to make that” and “dinner is on the table.” Every recipe moves through five clear steps.',
    primaryCta: 'Save a recipe',
    secondaryCta: 'Open web app',
    sourcesLabel: 'Starts wherever you find recipes',
    sources: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs', 'Notes'],
    trailLabel: 'The recipe workflow',
    trailTitle: 'Save it once. Cook from it anytime.',
    trailIntro: 'Each step builds on the last. No retyping recipes and no second app for meal planning or shopping lists.',
    steps: [
      { label: 'Save', title: 'Share the recipe to TasteBuddy', body: 'Share a supported social or website link, paste a URL, or start from a photo, screenshot, PDF, or handwritten note.', detail: 'If a source has little recipe text, you can edit the result after import.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Saving recipes to TasteBuddy from social media, websites, screenshots, and PDFs' },
      { label: 'Clean up', title: 'Get a clean recipe ready to cook', body: 'Ingredients, steps, time, servings, photo, and original source live together—with serving adjustments, automatic unit conversion, and translation built in.', detail: 'Every imported recipe stays editable and readable offline.', image: '/images/tastebuddy-recipe-details.webp', alt: 'TasteBuddy recipe with ingredients, steps, time, and servings' },
      { label: 'Find', title: 'Search your own cookbook', body: 'Find saved recipes by name, ingredient, or cookbook instead of scrolling through old bookmarks, screenshots, and social saves.', detail: 'Your collection becomes the starting point—not another feed.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Searching saved recipes quickly in TasteBuddy' },
      { label: 'Plan & shop', title: 'Turn saved recipes into a Meal Plan', body: 'Pick the meals you actually want to cook. TasteBuddy connects your Meal Plan to a Shopping List built from those ingredients.', detail: 'Meal Plan and Shopping List are included for everyone, also on the Free tier.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Meal Plan and Shopping List built from saved recipes in TasteBuddy' },
      { label: 'Cook', title: 'Follow clear steps in Cooking Mode', body: 'Open Cooking Mode when it is time to cook and move step by step with built-in timers instead of rewinding a video or fighting blog popups.', detail: 'Cooking Mode is included for everyone.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Step-by-step Cooking Mode in TasteBuddy' },
    ],
    proofTitle: 'What TasteBuddy keeps transparent',
    proofItems: [
      ['Original source stays attached', 'You can always jump back to the blog or video where a recipe came from.'],
      ['Imports stay editable', 'Incomplete captions or personal tweaks can be updated anytime.'],
      ['Free to start, clear Premium & Lifetime options', 'Start for free; TasteBuddy Premium ($29.99/year with a 7-day free trial) or the optional one-time Lifetime unlock adds unlimited imports, translation, and unit conversion. Meal Plan, Shopping List, and Cooking Mode are included for everyone.'],
    ],
    faqTitle: 'Workflow questions',
    faqs: [
      { question: 'Do I have to type recipes manually?', answer: 'No. You can share or paste supported links and also import recipes from screenshots, PDFs, photos, handwritten cards, and notes. Some sources may need review after import.' },
      { question: 'What happens to the original source?', answer: 'TasteBuddy stores the source with the recipe so you can return to the original later.' },
      { question: 'What is included in TasteBuddy Premium?', answer: 'Start on the Free tier with limited imports. TasteBuddy Premium ($29.99/year with a 7-day free trial) or optional one-time Lifetime (no subscription required) unlocks unlimited imports, recipe translation, and automatic unit conversion. Meal Plan, Shopping List, and Cooking Mode are included for everyone.' },
    ],
    finalTitle: 'Take the next recipe you actually want to cook.',
    finalBody: 'Save it once. TasteBuddy helps you find it, plan it, shop for it, and cook it.',
    finalCta: 'Try TasteBuddy',
    homeLabel: 'Home',
    breadcrumbAria: 'Breadcrumb',
  },
  de: {
    title: 'So funktioniert TasteBuddy: Vom gespeicherten Rezept zum Essen',
    description: 'Speichere Rezepte aus Social Media, Websites oder Screenshots, finde sie wieder und mache daraus Wochenplan, Einkaufsliste und Abendessen.',
    eyebrow: 'So funktioniert TasteBuddy',
    headlineBefore: 'Vom gespeicherten Rezept zum',
    headlineAccent: 'Abendessen',
    intro: 'TasteBuddy schließt die Lücke zwischen „Das will ich kochen“ und „Das steht heute auf dem Tisch“. Ein Rezept geht durch fünf klare Schritte.',
    primaryCta: 'Ein Rezept speichern',
    secondaryCta: 'Web-App öffnen',
    sourcesLabel: 'Startet dort, wo du Rezepte findest',
    sources: ['Instagram Reels', 'TikTok', 'Pinterest', 'Websites & Blogs', 'Screenshots & PDFs', 'Notizen'],
    trailLabel: 'Der Rezeptweg',
    trailTitle: 'Einmal speichern. Danach weiterkochen.',
    trailIntro: 'Jeder Schritt baut auf dem vorherigen auf. Du musst kein Rezept neu abtippen und keine zweite App für Planung oder Einkauf öffnen.',
    steps: [
      { label: 'Speichern', title: 'Teile das Rezept mit TasteBuddy', body: 'Teile einen unterstützten Social- oder Website-Link, füge eine URL ein oder nutze ein Foto, einen Screenshot, ein PDF oder eine Notiz.', detail: 'Wenn die Quelle wenig Informationen enthält, kannst du das Ergebnis nach dem Import bearbeiten.', image: '/images/tastebuddy-rezepte-speichern.webp', shareCard: '/images/share-card-de.webp', alt: 'TasteBuddy speichert Rezepte aus Social Media, Websites, Screenshots und PDFs' },
      { label: 'Aufräumen', title: 'Erhalte ein klares Rezept zum Nachkochen', body: 'Zutaten, Schritte, Zeit, Portionen, Bild und Originalquelle landen an einem Ort – inklusive Portionsanpassung, Einheitenumrechnung und Übersetzung.', detail: 'Jedes importierte Rezept bleibt editierbar und offline verfügbar.', image: '/images/tastebuddy-rezept-details.webp', alt: 'TasteBuddy Rezept mit Zutaten, Schritten, Zeit und Portionen' },
      { label: 'Wiederfinden', title: 'Suche in deinem eigenen Kochbuch', body: 'Finde gespeicherte Rezepte nach Name, Zutat oder Kochbuch wieder, ohne gespeicherte Beiträge, Screenshots oder Lesezeichen zu durchsuchen.', detail: 'Deine Sammlung wird zum Ausgangspunkt, nicht noch ein weiterer Feed.', image: '/images/tastebuddy-rezepte-finden.webp', alt: 'Gespeicherte Rezepte in TasteBuddy schnell wiederfinden' },
      { label: 'Planen & einkaufen', title: 'Mache aus Rezepten einen Wochenplan', body: 'Wähle die Gerichte, die du wirklich kochen willst. TasteBuddy verbindet deinen Wochenplan direkt mit deiner Einkaufsliste – in Deutschland inklusive Knuspr-Integration.', detail: 'Wochenplan, Einkaufsliste & Knuspr-Integration sind für alle enthalten, auch im Free Tier.', image: '/images/tastebuddy-wochenplanung.webp', alt: 'Wochenplan und Einkaufsliste aus gespeicherten Rezepten in TasteBuddy' },
      { label: 'Kochen', title: 'Folge den Schritten im Kochmodus', body: 'Starte beim Kochen den Kochmodus und arbeite die Schritte mit integrierten Timern ab, statt im Video vor- und zurückzuspulen.', detail: 'Der Kochmodus ist für alle enthalten.', image: '/images/tastebuddy-kochschritte.webp', alt: 'Schritt-für-Schritt-Kochmodus in TasteBuddy' },
    ],
    proofTitle: 'Was TasteBuddy dabei nicht versteckt',
    proofItems: [
      ['Die Originalquelle bleibt erhalten', 'Du kannst jederzeit nachvollziehen, woher das Rezept kommt.'],
      ['Importe bleiben editierbar', 'Unvollständige oder ungewöhnliche Quellen lassen sich korrigieren.'],
      ['Kostenlos starten, Jahresabo oder Lifetime', 'Starte kostenlos im Free Tier; TasteBuddy Premium gibt es für 29,99 €/Jahr (7-Tage Free Trial) oder optional als einmaliges Lifetime ohne Abo-Zwang. Wochenplan, Einkaufsliste & Knuspr-Integration sind für alle enthalten.'],
    ],
    faqTitle: 'Fragen zum Ablauf',
    faqs: [
      { question: 'Muss ich Rezepte manuell abtippen?', answer: 'Nein. Du kannst unterstützte Links teilen oder einfügen und Rezepte auch aus Screenshots, PDFs, Fotos und Notizen erfassen. Ein Import kann je nach Quelle Nachbearbeitung brauchen.' },
      { question: 'Was passiert mit der Originalquelle?', answer: 'TasteBuddy speichert die Quelle zusammen mit dem Rezept, damit du später zum Original zurückkehren kannst.' },
      { question: 'Was gehört zu TasteBuddy Premium?', answer: 'Du startest kostenlos im Free Tier. Mit TasteBuddy Premium (29,99 €/Jahr inkl. 7-Tage Free Trial) oder dem optionalen Lifetime-Einmalkauf ohne Abo-Zwang schaltest du unbegrenzte Importe, Rezeptübersetzung und Einheitenumrechnung frei. Wochenplan, Einkaufsliste inkl. Knuspr-Integration und Kochmodus sind für alle enthalten.' },
    ],
    finalTitle: 'Nimm das nächste Rezept, das du wirklich kochen willst.',
    finalBody: 'Speichere es einmal. TasteBuddy hilft dir danach beim Wiederfinden, Planen, Einkaufen und Kochen.',
    finalCta: 'TasteBuddy ausprobieren',
    homeLabel: 'Startseite',
    breadcrumbAria: 'Navigationspfad',
  },
  es: {
    title: 'Cómo funciona TasteBuddy: de receta guardada a cena',
    description: 'Guarda recetas de redes sociales, blogs o capturas, encuéntralas rápido y conviértelas en plan de comidas, lista de compras y cena.',
    eyebrow: 'Cómo funciona TasteBuddy',
    headlineBefore: 'De receta guardada a',
    headlineAccent: 'cena',
    intro: 'TasteBuddy cierra la brecha entre «quiero hacer esto» y «la cena está lista». Cada receta pasa por cinco pasos claros.',
    primaryCta: 'Guardar una receta',
    secondaryCta: 'Abrir app web',
    sourcesLabel: 'Empieza donde encuentres recetas',
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Blogs de cocina', 'Capturas y PDF', 'Notas'],
    trailLabel: 'El flujo de recetas',
    trailTitle: 'Guárdala una vez. Cocínala siempre.',
    trailIntro: 'Cada paso conecta con el siguiente: sin reescribir ingredientes ni cambiar a otra app para planificar o comprar.',
    steps: [
      { label: 'Guardar', title: 'Comparte la receta con TasteBuddy', body: 'Comparte un enlace social o web, pega la URL o empieza desde una foto, captura de pantalla, PDF o nota escrita.', detail: 'Si la fuente tiene poca información, puedes editar el resultado después.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Guardar recetas en TasteBuddy desde redes sociales, blogs, capturas y PDF' },
      { label: 'Organizar', title: 'Obtén una receta clara y lista para cocinar', body: 'Ingredientes, pasos, tiempo, porciones, foto y enlace original se reúnen en un solo lugar, con ajuste de porciones, conversión de unidades y traducción.', detail: 'Cada receta importada se puede editar y consultar sin conexión.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Receta en TasteBuddy con ingredientes, pasos, tiempo y porciones' },
      { label: 'Encontrar', title: 'Busca en tu propio recetario', body: 'Encuentra recetas por nombre, ingrediente o libro de cocina sin volver a bucear en marcadores ni capturas antiguas.', detail: 'Tu colección es el punto de partida, no otro feed infinito.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Buscar recetas guardadas rápidamente en TasteBuddy' },
      { label: 'Planificar y comprar', title: 'Convierte tus recetas en un plan semanal', body: 'Elige los platos que realmente quieres cocinar. TasteBuddy conecta tu plan semanal con una lista de compras creada a partir de esos ingredientes.', detail: 'El plan semanal y la lista de compras están incluidos para todos, también en Free.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Plan semanal y lista de compras en TasteBuddy' },
      { label: 'Cocinar', title: 'Sigue los pasos en el modo de cocina', body: 'Abre el modo de cocina y avanza paso a paso con temporizadores integrados sin retroceder en los videos ni pelear con anuncios.', detail: 'El modo de cocina está incluido para todos.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Modo de cocina paso a paso en TasteBuddy' },
    ],
    proofTitle: 'Transparencia en cada paso',
    proofItems: [
      ['Se conserva la fuente original', 'Siempre puedes volver al blog o video original con un toque.'],
      ['Las importaciones son editables', 'Ajusta cantidades o añade tus propios trucos cuando quieras.'],
      ['Empieza gratis, Premium sin sorpresas', 'Guarda tus primeras recetas gratis; TasteBuddy Premium desbloquea importaciones ilimitadas y traducción. El plan semanal, la lista de compras y el modo de cocina están incluidos para todos.'],
    ],
    faqTitle: 'Preguntas sobre el flujo',
    faqs: [
      { question: '¿Tengo que escribir las recetas a mano?', answer: 'No. Comparte o pega enlaces compatibles o importa desde capturas de pantalla, PDF, fotos y notas. Algunas fuentes pueden requerir una breve revisión.' },
      { question: '¿Qué pasa con el enlace original?', answer: 'TasteBuddy guarda siempre la fuente junto con la receta para que puedas volver a consultarla.' },
      { question: '¿Qué incluye TasteBuddy Premium?', answer: 'Puedes empezar gratis con importaciones limitadas. TasteBuddy Premium desbloquea importaciones ilimitadas, traducción y conversión de unidades. El plan semanal, la lista de compras y el modo de cocina están incluidos para todos.' },
    ],
    finalTitle: 'Elige la próxima receta que de verdad quieres cocinar.',
    finalBody: 'Guárdala una vez. TasteBuddy te ayuda a encontrarla, planificarla, comprarla y cocinarla.',
    finalCta: 'Probar TasteBuddy',
    homeLabel: 'Inicio',
    breadcrumbAria: 'Ruta de navegación',
  },
  fr: {
    title: 'Comment fonctionne TasteBuddy : de la recette au dîner',
    description: 'Enregistrez vos recettes depuis les réseaux sociaux, sites ou captures, retrouvez-les vite et créez votre planning et liste de courses.',
    eyebrow: 'Comment fonctionne TasteBuddy',
    headlineBefore: 'De la recette sauvegardée au',
    headlineAccent: 'dîner',
    intro: 'TasteBuddy comble le fossé entre « j’ai envie d’essayer ça » et « à table ». Chaque recette suit cinq étapes simples.',
    primaryCta: 'Enregistrer une recette',
    secondaryCta: 'Ouvrir l’app web',
    sourcesLabel: 'Commence là où vous trouvez vos recettes',
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Blogs culinaires', 'Captures & PDF', 'Notes'],
    trailLabel: 'Le parcours recette',
    trailTitle: 'Enregistrez une fois. Cuisinez quand vous voulez.',
    trailIntro: 'Chaque étape s’enchaîne naturellement : inutile de recopier ou de jongler entre plusieurs applications.',
    steps: [
      { label: 'Enregistrer', title: 'Partagez la recette vers TasteBuddy', body: 'Partagez un lien social ou web, collez une URL ou importez une photo, une capture d’écran, un PDF ou une note.', detail: 'Si la source manque de détails, vous pouvez ajuster la recette après l’import.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Enregistrer une recette dans TasteBuddy depuis les réseaux sociaux, sites, captures et PDF' },
      { label: 'Structurer', title: 'Obtenez une recette claire, prête à cuisiner', body: 'Ingrédients, étapes, temps, portions, photo et lien d’origine sont réunis au même endroit, avec ajustement des portions, conversion d’unités et traduction.', detail: 'Chaque recette importée reste modifiable et accessible hors ligne.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Recette TasteBuddy avec ingrédients, étapes, temps et portions' },
      { label: 'Retrouver', title: 'Cherchez dans votre propre livre de recettes', body: 'Retrouvez vos recettes par nom, ingrédient ou livre au lieu de fouiller d’anciens favoris et captures.', detail: 'Votre collection devient votre point de départ.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Rechercher rapidement ses recettes enregistrées dans TasteBuddy' },
      { label: 'Planifier & acheter', title: 'Transformez vos recettes en planning', body: 'Choisissez les plats de la semaine : TasteBuddy relie votre planning à une liste de courses créée à partir de ces ingrédients.', detail: 'Le planning et la liste de courses sont inclus pour tous, même en version gratuite.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Planning de repas et liste de courses dans TasteBuddy' },
      { label: 'Cuisiner', title: 'Suivez les étapes en mode cuisine', body: 'Ouvrez le mode cuisine et avancez étape par étape avec des minuteurs intégrés sans revenir en arrière dans une vidéo.', detail: 'Le mode cuisine est inclus pour tous.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Mode cuisine étape par étape dans TasteBuddy' },
    ],
    proofTitle: 'Ce que TasteBuddy garde clair',
    proofItems: [
      ['La source d’origine reste liée', 'Revenez au blog ou à la vidéo originale à tout moment.'],
      ['Tout reste modifiable', 'Adaptez facilement les quantités ou ajoutez vos notes personnelles.'],
      ['Gratuit pour commencer, Premium en toute transparence', 'Enregistrez vos premières recettes gratuitement ; TasteBuddy Premium débloque les imports illimités et la traduction. Le planning, la liste de courses et le mode cuisine sont inclus pour tous.'],
    ],
    faqTitle: 'Questions sur le fonctionnement',
    faqs: [
      { question: 'Dois-je saisir mes recettes à la main ?', answer: 'Non. Partagez ou collez un lien compatible, ou importez une capture, un PDF, une photo ou une note. Certaines sources peuvent demander une courte vérification.' },
      { question: 'Que devient la source originale ?', answer: 'TasteBuddy conserve le lien d’origine avec votre recette pour y revenir facilement.' },
      { question: 'Qu’est-ce qui est inclus dans TasteBuddy Premium ?', answer: 'Vous pouvez commencer gratuitement avec un nombre limité d’imports. TasteBuddy Premium débloque les imports illimités, la traduction et la conversion d’unités. Le planning, la liste de courses et le mode cuisine sont inclus pour tous.' },
    ],
    finalTitle: 'Prenez la prochaine recette que vous voulez vraiment cuisiner.',
    finalBody: 'Enregistrez-la une fois. TasteBuddy vous aide à la retrouver, la planifier et la cuisiner.',
    finalCta: 'Essayer TasteBuddy',
    homeLabel: 'Accueil',
    breadcrumbAria: 'Fil d’Ariane',
  },
  pt: {
    title: 'Como funciona o TasteBuddy: da receita salva ao jantar',
    description: 'Salve receitas de redes sociais, sites ou prints, encontre tudo rápido e transforme em plano semanal, lista de compras e jantar.',
    eyebrow: 'Como funciona o TasteBuddy',
    headlineBefore: 'Da receita salva ao',
    headlineAccent: 'jantar',
    intro: 'O TasteBuddy encurta o caminho entre “quero fazer isso” e “o jantar está na mesa”. Cada receita passa por cinco etapas simples.',
    primaryCta: 'Salvar uma receita',
    secondaryCta: 'Abrir app web',
    sourcesLabel: 'Começa onde você descobre receitas',
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Blogs de receitas', 'Prints e PDFs', 'Notas'],
    trailLabel: 'O fluxo das receitas',
    trailTitle: 'Salve uma vez. Cozinhe sempre que quiser.',
    trailIntro: 'Cada etapa se conecta à seguinte: sem redigitar ingredientes nem abrir outro app para planejar ou ir ao mercado.',
    steps: [
      { label: 'Salvar', title: 'Compartilhe a receita com o TasteBuddy', body: 'Compartilhe um link social ou de site, cole a URL ou importe a partir de uma foto, print de tela, PDF ou anotação.', detail: 'Se a fonte tiver poucos detalhes, você pode editar o resultado depois.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Salvar receitas no TasteBuddy de redes sociais, sites, prints e PDFs' },
      { label: 'Organizar', title: 'Receba uma receita clara e pronta para cozinhar', body: 'Ingredientes, preparo, tempo, porções, foto e link original ficam juntos, com ajuste de porções, conversão de unidades e tradução integrados.', detail: 'Toda receita importada pode ser editada e lida offline.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Receita no TasteBuddy com ingredientes, preparo, tempo e porções' },
      { label: 'Encontrar', title: 'Pesquise no seu próprio livro de receitas', body: 'Encontre receitas por nome, ingrediente ou livro de receitas sem rolar favoritos antigos, prints e abas esquecidas.', detail: 'Sua coleção vira o ponto de partida, não outro feed.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Encontrar receitas salvas rapidamente no TasteBuddy' },
      { label: 'Planejar e comprar', title: 'Monte seu plano semanal', body: 'Escolha os pratos que você realmente quer cozinhar e envie os ingredientes para a lista de compras automaticamente.', detail: 'Plano semanal e lista de compras estão incluídos para todos, também no plano Grátis.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Plano semanal e lista de compras no TasteBuddy' },
      { label: 'Cozinhar', title: 'Siga o passo a passo no modo de cozinha', body: 'Abra o modo de cozinha e acompanhe cada passo com timers integrados sem ficar voltando o vídeo ou fechando anúncios.', detail: 'O modo de cozinha está incluído para todos.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Modo de cozinha passo a passo no TasteBuddy' },
    ],
    proofTitle: 'O que o TasteBuddy mantém transparente',
    proofItems: [
      ['A fonte original fica salva', 'Você sempre pode voltar ao blog ou vídeo de origem.'],
      ['Importações são editáveis', 'Ajuste medidas ou anote seus toques pessoais quando quiser.'],
      ['Grátis para começar, Premium transparente', 'Comece grátis com importações limitadas; o TasteBuddy Premium libera importações ilimitadas e tradução. Plano semanal, lista de compras e modo de cozinha estão incluídos para todos.'],
    ],
    faqTitle: 'Dúvidas sobre o fluxo',
    faqs: [
      { question: 'Preciso digitar receitas manualmente?', answer: 'Não. Compartilhe ou cole links compatíveis, ou importe receitas de prints, PDFs, fotos e anotações. Algumas fontes podem precisar de revisão.' },
      { question: 'O que acontece com o link original?', answer: 'O TasteBuddy guarda a fonte original junto com a receita para você consultar quando quiser.' },
      { question: 'O que está incluído no TasteBuddy Premium?', answer: 'Você pode começar grátis com importações limitadas. O TasteBuddy Premium libera importações ilimitadas, tradução e conversão de unidades. Plano semanal, lista de compras e modo de cozinha estão incluídos para todos.' },
    ],
    finalTitle: 'Pegue a próxima receita que você quer mesmo cozinhar.',
    finalBody: 'Salve uma vez. O TasteBuddy ajuda você a encontrar, planejar, comprar e cozinhar.',
    finalCta: 'Testar o TasteBuddy',
    homeLabel: 'Início',
    breadcrumbAria: 'Navegação estrutural',
  },
  ro: {
    title: 'Cum funcționează TasteBuddy: de la rețetă la cină',
    description: 'Salvează rețete din social media, site-uri sau capturi, găsește-le rapid și transformă-le în plan săptămânal și listă de cumpărături.',
    eyebrow: 'Cum funcționează TasteBuddy',
    headlineBefore: 'De la rețetă salvată la',
    headlineAccent: 'cină',
    intro: 'TasteBuddy scurtează drumul dintre „vreau să gătesc asta” și „cina e pe masă”. Fiecare rețetă trece prin cinci pași clari.',
    primaryCta: 'Salvează o rețetă',
    secondaryCta: 'Deschide aplicația web',
    sourcesLabel: 'Pornește de oriunde găsești rețete',
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Bloguri culinare', 'Capturi și PDF-uri', 'Notițe'],
    trailLabel: 'Fluxul rețetelor',
    trailTitle: 'Salvezi o dată. Gătești oricând.',
    trailIntro: 'Fiecare pas se leagă de următorul: nu mai transcrii ingrediente și nu mai deschizi altă aplicație pentru cumpărături.',
    steps: [
      { label: 'Salvează', title: 'Trimite rețeta în TasteBuddy', body: 'Distribuie un link din social media sau web, lipește adresa sau importă o fotografie, o captură, un PDF ori o notiță.', detail: 'Dacă sursa are puține detalii, poți edita rezultatul după import.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Salvarea rețetelor în TasteBuddy din social media, site-uri, capturi și PDF-uri' },
      { label: 'Structurează', title: 'Primești o rețetă clară, gata de gătit', body: 'Ingredientele, pașii, timpul, porțiile, fotografia și sursa originală stau împreună, cu ajustarea porțiilor, conversie de unități și traducere.', detail: 'Orice rețetă importată rămâne editabilă și disponibilă offline.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Rețetă TasteBuddy cu ingrediente, pași, timp și porții' },
      { label: 'Găsește', title: 'Caută în propria carte de bucate', body: 'Găsești rețetele după nume, ingredient sau carte de bucate fără să mai cauți prin postări salvate și capturi de ecran.', detail: 'Colecția ta devine punctul de plecare, nu încă un feed.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Căutarea rapidă a rețetelor salvate în TasteBuddy' },
      { label: 'Planifică și cumpără', title: 'Transformă rețetele în plan săptămânal', body: 'Alege preparatele pe care chiar vrei să le gătești, iar TasteBuddy leagă planul săptămânal direct de lista de cumpărături.', detail: 'Planul săptămânal și lista de cumpărături sunt incluse pentru toți, și în varianta gratuită.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Plan săptămânal de mese și listă de cumpărături în TasteBuddy' },
      { label: 'Gătește', title: 'Urmează pașii în modul de gătit', body: 'Deschide modul de gătit și parcurge pașii cu temporizatoare integrate fără să derulezi înapoi clipuri video sau reclame.', detail: 'Modul de gătit este inclus pentru toți.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Mod de gătit pas cu pas în TasteBuddy' },
    ],
    proofTitle: 'Ce păstrează TasteBuddy transparent',
    proofItems: [
      ['Sursa originală rămâne salvată', 'Poți reveni oricând la blogul sau clipul de unde ai importat rețeta.'],
      ['Importurile rămân editabile', 'Ajustezi cantitățile sau adaugi propriile notițe oricând dorești.'],
      ['Gratuit la început, Premium transparent', 'Începi gratuit cu importuri limitate; TasteBuddy Premium deblochează importuri nelimitate și traducere. Planul săptămânal, lista de cumpărături și modul de gătit sunt incluse pentru toți.'],
    ],
    faqTitle: 'Întrebări despre flux',
    faqs: [
      { question: 'Trebuie să scriu rețetele manual?', answer: 'Nu. Poți distribui sau lipi linkuri compatibile, ori importa capturi de ecran, PDF-uri, fotografii și notițe. Unele surse pot necesita o scurtă verificare.' },
      { question: 'Ce se întâmplă cu sursa originală?', answer: 'TasteBuddy salvează linkul original împreună cu rețeta ca să poți reveni oricând la ea.' },
      { question: 'Ce include TasteBuddy Premium?', answer: 'Poți începe gratuit cu un număr limitat de importuri. TasteBuddy Premium deblochează importuri nelimitate, traducere și conversia unităților. Planul săptămânal, lista de cumpărături și modul de gătit sunt incluse pentru toți.' },
    ],
    finalTitle: 'Alege următoarea rețetă pe care chiar vrei să o gătești.',
    finalBody: 'Salveaz-o o dată. TasteBuddy te ajută să o găsești, să o planifici, să cumperi și să o gătești.',
    finalCta: 'Încearcă TasteBuddy',
    homeLabel: 'Acasă',
    breadcrumbAria: 'Navigare',
  },
};
