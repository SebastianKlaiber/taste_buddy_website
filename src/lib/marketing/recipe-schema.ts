import { SITE_URL } from './app-links';

export interface RecipeStep {
  name: string;
  text: string;
}

export interface RecipeImage {
  path: string;
  width: number;
  height: number;
}

export interface RecipeNutrition {
  calories: string;
  servingSize: string;
}

export interface RecipeSchemaInput {
  name: string;
  description: string;
  url: string;
  inLanguage: 'en' | 'de';
  prepTime: string;
  cookTime: string;
  totalTime: string;
  recipeYield: string;
  recipeCategory: string;
  recipeCuisine: string;
  keywords: string;
  datePublished: string;
  ingredients: string[];
  instructions: RecipeStep[];
  nutrition: RecipeNutrition;
  image: RecipeImage;
  suitableForDiet?: string[];
}

export interface RecipeCollectionItem {
  name: string;
  url: string;
}

export interface RecipeCollectionSchemaInput {
  name: string;
  description: string;
  url: string;
  inLanguage: 'en' | 'de';
  items: RecipeCollectionItem[];
}

function resolveSiteUrl(value: string): string {
  return value.startsWith('http') ? value : `${SITE_URL}${value}`;
}

export function buildRecipeSchema(recipe: RecipeSchemaInput) {
  const canonicalUrl = resolveSiteUrl(recipe.url);
  const imageUrl = resolveSiteUrl(recipe.image.path);

  return {
    '@context': 'https://schema.org/',
    '@type': 'Recipe',
    name: recipe.name,
    description: recipe.description,
    url: canonicalUrl,
    inLanguage: recipe.inLanguage,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    recipeYield: recipe.recipeYield,
    recipeCategory: recipe.recipeCategory,
    recipeCuisine: recipe.recipeCuisine,
    keywords: recipe.keywords,
    ...(recipe.suitableForDiet && recipe.suitableForDiet.length > 0
      ? { suitableForDiet: recipe.suitableForDiet }
      : {}),
    author: {
      '@type': 'Organization',
      name: 'TasteBuddy',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'TasteBuddy',
      url: SITE_URL,
    },
    datePublished: recipe.datePublished,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      url: `${canonicalUrl}#step-${index + 1}`,
    })),
    nutrition: {
      '@type': 'NutritionInformation',
      calories: recipe.nutrition.calories,
      servingSize: recipe.nutrition.servingSize,
    },
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: recipe.image.width,
      height: recipe.image.height,
    },
  };
}

export function buildRecipeCollectionSchema(collection: RecipeCollectionSchemaInput) {
  const canonicalUrl = resolveSiteUrl(collection.url);

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: collection.name,
    description: collection.description,
    url: canonicalUrl,
    inLanguage: collection.inLanguage,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: collection.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: resolveSiteUrl(item.url),
      })),
    },
  };
}
