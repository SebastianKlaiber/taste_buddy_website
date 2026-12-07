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
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Food blogs', 'Screenshots', 'Notes'],
    trailLabel: 'The recipe workflow',
    trailTitle: 'Save it once. Cook from it anytime.',
    trailIntro: 'Each step builds on the last. No retyping recipes and no second app for meal planning or shopping lists.',
    steps: [
      { label: 'Save', title: 'Share the recipe to TasteBuddy', body: 'Share a supported social or website link, paste a URL, or start from a photo, screenshot, or handwritten note.', detail: 'If a source has little recipe text, you can edit the result after import.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Saving recipes to TasteBuddy from social media, websites, screenshots, and notes' },
      { label: 'Clean up', title: 'Get a clean recipe card', body: 'Ingredients, steps, time, servings, photo, and original source live together instead of being scattered across video, caption, and tabs.', detail: 'Every imported recipe stays editable.', image: '/images/tastebuddy-recipe-details.webp', alt: 'TasteBuddy recipe card with ingredients, steps, time, and servings' },
      { label: 'Find', title: 'Search your own cookbook', body: 'Find saved recipes by ingredient, tag, or craving instead of scrolling through old bookmarks, screenshots, and social saves.', detail: 'Your collection becomes the starting point—not another feed.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Searching saved recipes quickly in TasteBuddy' },
      { label: 'Plan & shop', title: 'Turn saved recipes into a meal plan', body: 'Pick the meals you actually want to cook. TasteBuddy connects your meal plan to a shared shopping list built from those ingredients.', detail: 'Your saves flow straight into your next shopping trip.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Meal plan and shopping list built from saved recipes in TasteBuddy' },
      { label: 'Cook', title: 'Follow clean steps at the stove', body: 'Open the recipe when it is time to cook and move step by step instead of rewinding a video or fighting blog popups.', detail: 'The recipe stays clear while you cook.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Step-by-step cooking mode in TasteBuddy' },
    ],
    proofTitle: 'What TasteBuddy keeps transparent',
    proofItems: [
      ['Original source stays attached', 'You can always jump back to the blog or video where a recipe came from.'],
      ['Imports stay editable', 'Incomplete captions or personal tweaks can be updated anytime.'],
      ['Your recipes lead the plan', 'Plan from your own saved dishes instead of a generic suggestion feed.'],
    ],
    faqTitle: 'Workflow questions',
    faqs: [
      { question: 'Do I have to type recipes manually?', answer: 'No. You can share or paste supported links and also capture recipes from screenshots, photos, handwritten cards, and notes. Some sources may need review after import.' },
      { question: 'What happens to the original source?', answer: 'TasteBuddy stores the source with the recipe so you can return to the original later.' },
      { question: 'Can I plan directly from saved recipes?', answer: 'Yes. You can move recipes from your collection into your meal plan and create a shopping list from them.' },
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
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Foodblogs', 'Screenshots', 'Notizen'],
    trailLabel: 'Der Rezeptweg',
    trailTitle: 'Einmal speichern. Danach weiterkochen.',
    trailIntro: 'Jeder Schritt baut auf dem vorherigen auf. Du musst kein Rezept neu abtippen und keine zweite App für Planung oder Einkauf öffnen.',
    steps: [
      { label: 'Speichern', title: 'Teile das Rezept mit TasteBuddy', body: 'Teile einen unterstützten Social- oder Website-Link, füge eine URL ein oder nutze ein Foto, einen Screenshot oder eine Notiz.', detail: 'Wenn die Quelle wenig Informationen enthält, kannst du das Ergebnis nach dem Import bearbeiten.', image: '/images/tastebuddy-rezepte-speichern.webp', shareCard: '/images/share-card-de.webp', alt: 'TasteBuddy speichert Rezepte aus Social Media, Websites, Screenshots und Notizen' },
      { label: 'Aufräumen', title: 'Erhalte eine klare Rezeptkarte', body: 'Zutaten, Schritte, Zeit, Portionen, Bild und Originalquelle landen an einem Ort statt in Video, Caption und Browser-Tab verteilt zu bleiben.', detail: 'Das importierte Rezept bleibt editierbar.', image: '/images/tastebuddy-rezept-details.webp', alt: 'TasteBuddy Rezeptkarte mit Zutaten, Schritten, Zeit und Portionen' },
      { label: 'Wiederfinden', title: 'Suche in deinem eigenen Kochbuch', body: 'Finde gespeicherte Rezepte nach Quelle, Kategorie oder Appetit wieder, ohne gespeicherte Beiträge, Screenshots oder Lesezeichen zu durchsuchen.', detail: 'Deine Sammlung wird zum Ausgangspunkt, nicht noch ein weiterer Feed.', image: '/images/tastebuddy-rezepte-finden.webp', alt: 'Gespeicherte Rezepte in TasteBuddy schnell wiederfinden' },
      { label: 'Planen und einkaufen', title: 'Mache aus Rezepten einen Wochenplan', body: 'Wähle die Gerichte, die du wirklich kochen willst. TasteBuddy verbindet den Plan mit einer Einkaufsliste aus den benötigten Zutaten.', detail: 'So führt dein gespeichertes Rezept direkt zum nächsten Einkauf.', image: '/images/tastebuddy-wochenplanung.webp', alt: 'Wochenplan und Einkaufsliste aus gespeicherten Rezepten in TasteBuddy' },
      { label: 'Kochen', title: 'Folge den Schritten am Herd', body: 'Öffne das Rezept beim Kochen und arbeite die Zubereitungsschritte Schritt für Schritt ab, statt im Originalvideo vor- und zurückzuspulen.', detail: 'Das Rezept bleibt sichtbar, während du kochst.', image: '/images/tastebuddy-kochschritte.webp', alt: 'Schritt-für-Schritt-Kochmodus in TasteBuddy' },
    ],
    proofTitle: 'Was TasteBuddy dabei nicht versteckt',
    proofItems: [
      ['Die Originalquelle bleibt erhalten', 'Du kannst jederzeit nachvollziehen, woher das Rezept kommt.'],
      ['Importe bleiben editierbar', 'Unvollständige oder ungewöhnliche Quellen lassen sich korrigieren.'],
      ['Deine Rezepte führen den Plan', 'Du planst aus deiner Sammlung statt aus einem generischen Vorschlagsfeed.'],
    ],
    faqTitle: 'Fragen zum Ablauf',
    faqs: [
      { question: 'Muss ich Rezepte manuell abtippen?', answer: 'Nein. Du kannst unterstützte Links teilen oder einfügen und Rezepte auch aus Screenshots, Fotos und Notizen erfassen. Ein Import kann je nach Quelle Nachbearbeitung brauchen.' },
      { question: 'Was passiert mit der Originalquelle?', answer: 'TasteBuddy speichert die Quelle zusammen mit dem Rezept, damit du später zum Original zurückkehren kannst.' },
      { question: 'Kann ich direkt aus gespeicherten Rezepten planen?', answer: 'Ja. Du kannst Rezepte aus deiner Sammlung in den Wochenplan übernehmen und daraus eine Einkaufsliste erstellen.' },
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
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Blogs de cocina', 'Capturas', 'Notas'],
    trailLabel: 'El flujo de recetas',
    trailTitle: 'Guárdala una vez. Cocínala siempre.',
    trailIntro: 'Cada paso conecta con el siguiente: sin reescribir ingredientes ni cambiar a otra app para planificar o comprar.',
    steps: [
      { label: 'Guardar', title: 'Comparte la receta con TasteBuddy', body: 'Comparte un enlace social o web, pega la URL o empieza desde una foto, captura de pantalla o nota escrita.', detail: 'Si la fuente tiene poca información, puedes editar el resultado después.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Guardar recetas en TasteBuddy desde redes sociales, blogs y capturas' },
      { label: 'Organizar', title: 'Obtén una ficha clara y ordenada', body: 'Ingredientes, pasos, tiempo, porciones, foto y enlace original se reúnen en una sola tarjeta fácil de leer.', detail: 'Cada receta importada se puede editar.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Tarjeta de receta en TasteBuddy con ingredientes y pasos' },
      { label: 'Encontrar', title: 'Busca en tu propio recetario', body: 'Encuentra recetas por ingrediente, etiqueta o antojo sin volver a bucear en marcadores ni capturas antiguas.', detail: 'Tu colección es el punto de partida, no otro feed infinito.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Buscar recetas guardadas rápidamente en TasteBuddy' },
      { label: 'Planificar y comprar', title: 'Convierte tus recetas en un plan de comidas', body: 'Elige los platos que realmente quieres cocinar. TasteBuddy genera una lista de compras con los ingredientes necesarios.', detail: 'Del guardado directo al supermercado.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Plan de comidas y lista de compras en TasteBuddy' },
      { label: 'Cocinar', title: 'Sigue los pasos en la cocina', body: 'Abre la receta al cocinar y avanza paso a paso sin regresar videos ni pelear con anuncios emergentes.', detail: 'La receta permanece clara mientras cocinas.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Modo cocina paso a paso en TasteBuddy' },
    ],
    proofTitle: 'Transparencia en cada paso',
    proofItems: [
      ['Se conserva la fuente original', 'Siempre puedes volver al blog o video original con un toque.'],
      ['Las importaciones son editables', 'Ajusta cantidades o añade tus propios trucos cuando quieras.'],
      ['Tus recetas guían el menú', 'Planifica con tus propios platos guardados en lugar de un feed genérico.'],
    ],
    faqTitle: 'Preguntas sobre el flujo',
    faqs: [
      { question: '¿Tengo que escribir las recetas a mano?', answer: 'No. Comparte o pega enlaces compatibles o importa desde capturas de pantalla, fotos y notas. Algunas fuentes pueden requerir una breve revisión.' },
      { question: '¿Qué pasa con el enlace original?', answer: 'TasteBuddy guarda siempre la fuente junto con la receta para que puedas volver a consultarla.' },
      { question: '¿Puedo planificar desde mis recetas guardadas?', answer: 'Sí. Añade recetas de tu colección al plan de comidas y crea una lista de compras automáticamente.' },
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
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Blogs culinaires', 'Captures', 'Notes'],
    trailLabel: 'Le parcours recette',
    trailTitle: 'Enregistrez une fois. Cuisinez quand vous voulez.',
    trailIntro: 'Chaque étape s’enchaîne naturellement : inutile de recopier ou de jongler entre plusieurs applications.',
    steps: [
      { label: 'Enregistrer', title: 'Partagez la recette vers TasteBuddy', body: 'Partagez un lien social ou web, collez une URL ou importez une photo, une capture d’écran ou une note.', detail: 'Si la source manque de détails, vous pouvez ajuster la fiche après l’import.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Enregistrer une recette dans TasteBuddy depuis les réseaux sociaux, sites et captures' },
      { label: 'Structurer', title: 'Obtenez une fiche recette claire', body: 'Ingrédients, étapes, temps, portions, photo et lien d’origine sont réunis sur une fiche propre et lisible.', detail: 'Chaque recette importée reste modifiable.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Fiche recette TasteBuddy avec ingrédients et étapes' },
      { label: 'Retrouver', title: 'Cherchez dans votre propre livre de recettes', body: 'Retrouvez vos recettes par ingrédient ou envie au lieu de fouiller d’anciens favoris et captures.', detail: 'Votre collection devient votre point de départ.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Rechercher rapidement ses recettes enregistrées dans TasteBuddy' },
      { label: 'Planifier & acheter', title: 'Transformez vos recettes en planning', body: 'Choisissez les plats de la semaine : TasteBuddy génère automatiquement la liste de courses correspondante.', detail: 'De la sauvegarde directe aux courses.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Planning de repas et liste de courses dans TasteBuddy' },
      { label: 'Cuisiner', title: 'Suivez les étapes sans stress', body: 'Ouvrez la recette en cuisine et avancez étape par étape sans revenir en arrière dans une vidéo ni fermer des bannières.', detail: 'La recette reste lisible pendant la préparation.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Mode cuisine étape par étape dans TasteBuddy' },
    ],
    proofTitle: 'Ce que TasteBuddy garde clair',
    proofItems: [
      ['La source d’origine reste liée', 'Revenez au blog ou à la vidéo originale à tout moment.'],
      ['Tout reste modifiable', 'Adaptez facilement les quantités ou ajoutez vos notes personnelles.'],
      ['Vos recettes guident le menu', 'Planifiez à partir de votre collection, pas d’un flux générique.'],
    ],
    faqTitle: 'Questions sur le fonctionnement',
    faqs: [
      { question: 'Dois-je saisir mes recettes à la main ?', answer: 'Non. Partagez ou collez un lien compatible, ou importez une capture, une photo ou une note. Certaines sources peuvent demander une courte vérification.' },
      { question: 'Que devient la source originale ?', answer: 'TasteBuddy conserve le lien d’origine avec votre fiche recette pour y revenir facilement.' },
      { question: 'Puis-je planifier directement depuis mes recettes ?', answer: 'Oui. Ajoutez vos recettes au planning de la semaine et générez votre liste de courses en un clic.' },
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
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Blogs de receitas', 'Prints', 'Notas'],
    trailLabel: 'O fluxo das receitas',
    trailTitle: 'Salve uma vez. Cozinhe sempre que quiser.',
    trailIntro: 'Cada etapa se conecta à seguinte: sem redigitar ingredientes nem abrir outro app para planejar ou ir ao mercado.',
    steps: [
      { label: 'Salvar', title: 'Compartilhe a receita com o TasteBuddy', body: 'Compartilhe um link social ou de site, cole a URL ou importe a partir de uma foto, print de tela ou anotação.', detail: 'Se a fonte tiver poucos detalhes, você pode editar o resultado depois.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Salvar receitas no TasteBuddy de redes sociais, sites e prints' },
      { label: 'Organizar', title: 'Receba um cartão de receita organizado', body: 'Ingredientes, preparo, tempo, porções, foto e link original ficam juntos em um formato fácil de ler.', detail: 'Toda receita importada pode ser editada.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Cartão de receita do TasteBuddy com ingredientes e preparo' },
      { label: 'Encontrar', title: 'Pesquise no seu próprio livro', body: 'Encontre receitas por ingrediente ou vontade sem rolar favoritos antigos, prints e abas esquecidas.', detail: 'Sua coleção vira o ponto de partida, não outro feed.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Encontrar receitas salvas rapidamente no TasteBuddy' },
      { label: 'Planejar e comprar', title: 'Monte seu plano semanal', body: 'Escolha os pratos que você realmente quer cozinhar e gere a lista de compras automaticamente a partir do plano.', detail: 'Das receitas salvas direto para o supermercado.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Plano semanal e lista de compras no TasteBuddy' },
      { label: 'Cozinhar', title: 'Siga o passo a passo no fogão', body: 'Abra a receita na hora de cozinhar e acompanhe cada passo sem ficar voltando o vídeo ou fechando anúncios.', detail: 'A receita continua clara enquanto você cozinha.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Modo de preparo passo a passo no TasteBuddy' },
    ],
    proofTitle: 'O que o TasteBuddy mantém transparente',
    proofItems: [
      ['A fonte original fica salva', 'Você sempre pode voltar ao blog ou vídeo de origem.'],
      ['Importações são editáveis', 'Ajuste medidas ou anote seus toques pessoais quando quiser.'],
      ['Suas receitas guiam o cardápio', 'Planeje com os pratos que você salvou, não com um feed genérico.'],
    ],
    faqTitle: 'Dúvidas sobre o fluxo',
    faqs: [
      { question: 'Preciso digitar receitas manualmente?', answer: 'Não. Compartilhe ou cole links compatíveis, ou capture receitas de prints, fotos e anotações. Algumas fontes podem precisar de revisão.' },
      { question: 'O que acontece com o link original?', answer: 'O TasteBuddy guarda a fonte original junto com a receita para você consultar quando quiser.' },
      { question: 'Posso planejar direto das minhas receitas salvas?', answer: 'Sim. Escolha pratos da sua coleção para a semana e envie os ingredientes para a lista de compras.' },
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
    sources: ['TikTok', 'Instagram', 'Pinterest', 'Bloguri culinare', 'Capturi', 'Notițe'],
    trailLabel: 'Fluxul rețetelor',
    trailTitle: 'Salvezi o dată. Gătești oricând.',
    trailIntro: 'Fiecare pas se leagă de următorul: nu mai transcrii ingrediente și nu mai deschizi altă aplicație pentru cumpărături.',
    steps: [
      { label: 'Salvează', title: 'Trimite rețeta în TasteBuddy', body: 'Distribuie un link din social media sau web, lipește adresa sau importă o fotografie, o captură ori o notiță.', detail: 'Dacă sursa are puține detalii, poți edita rezultatul după import.', image: '/images/tastebuddy-save-recipes.webp', shareCard: '/images/share-card.webp', alt: 'Salvarea rețetelor în TasteBuddy din social media, site-uri și capturi' },
      { label: 'Structurează', title: 'Primești o fișă clară de rețetă', body: 'Ingredientele, pașii, timpul, porțiile, fotografia și sursa originală stau împreună într-o singură fișă lizibilă.', detail: 'Orice rețetă importată rămâne editabilă.', image: '/images/tastebuddy-recipe-details.webp', alt: 'Fișă de rețetă TasteBuddy cu ingrediente și pași' },
      { label: 'Găsește', title: 'Caută în propria carte de bucate', body: 'Găsești rețetele după ingredient sau poftă fără să mai cauți prin postări salvate și capturi de ecran.', detail: 'Colecția ta devine punctul de plecare, nu încă un feed.', image: '/images/tastebuddy-find-recipes.webp', alt: 'Căutarea rapidă a rețetelor salvate în TasteBuddy' },
      { label: 'Planifică și cumpără', title: 'Transformă rețetele în plan săptămânal', body: 'Alege preparatele pe care chiar vrei să le gătești, iar TasteBuddy generează lista de cumpărături cu ingredientele necesare.', detail: 'Direct de la salvare la cumpărături.', image: '/images/tastebuddy-meal-planning.webp', alt: 'Plan săptămânal de mese și listă de cumpărături în TasteBuddy' },
      { label: 'Gătește', title: 'Urmează pașii simpli în bucătărie', body: 'Deschide rețeta când gătești și parcurge pașii fără să derulezi înapoi clipuri video sau reclame.', detail: 'Rețeta rămâne clară cât timp gătești.', image: '/images/tastebuddy-cooking-steps.webp', alt: 'Mod de gătit pas cu pas în TasteBuddy' },
    ],
    proofTitle: 'Ce păstrează TasteBuddy transparent',
    proofItems: [
      ['Sursa originală rămâne salvată', 'Poți reveni oricând la blogul sau clipul de unde ai importat rețeta.'],
      ['Importurile rămân editabile', 'Ajustezi cantitățile sau adaugi propriile notițe oricând dorești.'],
      ['Rețetele tale conduc planul', 'Planifici din colecția ta proprie, nu dintr-un feed generic.'],
    ],
    faqTitle: 'Întrebări despre flux',
    faqs: [
      { question: 'Trebuie să scriu rețetele manual?', answer: 'Nu. Poți partaja sau lipi linkuri compatibile, ori importa capturi de ecran, fotografii și notițe. Unele surse pot necesita o scurtă verificare.' },
      { question: 'Ce se întâmplă cu sursa originală?', answer: 'TasteBuddy salvează linkul original împreună cu rețeta ca să poți reveni oricând la ea.' },
      { question: 'Pot planifica direct din rețetele salvate?', answer: 'Da. Adaugă rețete din colecția ta în planul săptămânal și generează automat lista de cumpărături.' },
    ],
    finalTitle: 'Alege următoarea rețetă pe care chiar vrei să o gătești.',
    finalBody: 'Salveaz-o o dată. TasteBuddy te ajută să o găsești, să o planifici, să cumperi și să o gătești.',
    finalCta: 'Încearcă TasteBuddy',
    homeLabel: 'Acasă',
    breadcrumbAria: 'Navigare',
  },
};
