import { SITE_URL } from './app-links';

export const DEFAULT_ARTICLE_IMAGE = `${SITE_URL}/images/tastebuddy-app-screenshots.webp`;

export const TASTE_BUDDY_PUBLISHER = {
  '@type': 'Organization',
  name: 'TasteBuddy',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/Icon.png`,
  },
} as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}
