#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
};

const contentDir = path.join(process.cwd(), 'content');
const distDir = path.join(process.cwd(), 'dist');
const pagesDir = path.join(process.cwd(), 'src', 'pages');

const registryConfigs = [
  {
    file: 'keywords.json',
    required: ['slug', 'locale', 'title', 'description', 'primary_keyword', 'search_intent', 'page_type', 'source_of_truth', 'claims', 'cta_variant', 'last_reviewed_at'],
  },
  {
    file: 'comparisons.json',
    required: ['slug', 'locale', 'title', 'description', 'competitor', 'use_case', 'strengths', 'weaknesses', 'migration_notes', 'proof_points', 'review_status'],
  },
  {
    file: 'alternatives.json',
    required: ['slug', 'locale', 'title', 'description', 'primary_keyword', 'competitor', 'comparison_slug', 'intro', 'switch_reasons', 'selection_criteria', 'app_slugs', 'faq', 'internal_links', 'cta_variant', 'last_reviewed_at'],
  },
  {
    file: 'roundups.json',
    required: ['slug', 'locale', 'title', 'description', 'primary_keyword', 'intro', 'quick_answer', 'selection_criteria', 'app_slugs', 'faq', 'internal_links', 'cta_variant', 'last_reviewed_at'],
  },
  {
    file: 'alternative_apps.json',
    required: ['slug', 'locale', 'name', 'website_url', 'platforms', 'pricing_model', 'best_for', 'highlights', 'tradeoff', 'source_of_truth', 'last_reviewed_at'],
  },
  {
    file: 'solutions.json',
    required: ['slug', 'locale', 'title', 'description', 'problem', 'outcomes', 'steps'],
  },
  {
    file: 'import_sources.json',
    required: ['slug', 'locale', 'title', 'description', 'source_name', 'supported_workflows', 'limitations', 'faq', 'proof_points'],
  },
  {
    file: 'feed_sites.json',
    required: ['domain', 'country', 'language', 'has_rss', 'feed_count', 'category_tags', 'recommended_reason', 'name', 'website_url', 'feed_url'],
  },
  {
    file: 'redirects.json',
    required: ['slug', 'source', 'medium', 'campaign', 'content', 'ios_url', 'android_url', 'fallback_url'],
  },
];

function log(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkFileExists(filePath) {
  try {
    return fs.existsSync(filePath) && fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function readJson(relativeFile) {
  const fullPath = path.join(contentDir, relativeFile);
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function validateRegistryData() {
  log('blue', '🗂️  Validating marketing registries...');

  const errors = [];
  const seenSlugLocale = new Set();
  const seenRedirects = new Set();
  const redirectSlugs = new Set(readJson('redirects.json').map((entry) => entry.slug));

  for (const config of registryConfigs) {
    const fullPath = path.join(contentDir, config.file);
    if (!checkFileExists(fullPath)) {
      errors.push(`Missing registry file: ${config.file}`);
      continue;
    }

    const entries = readJson(config.file);
    const list = Array.isArray(entries) ? entries : [entries];

    list.forEach((entry, index) => {
      for (const field of config.required) {
        if (!(field in entry)) {
          errors.push(`${config.file}[${index}] missing field "${field}"`);
        }
      }

      if ('slug' in entry && 'locale' in entry && config.file !== 'redirects.json') {
        const key = `${entry.locale}:${entry.slug}:${config.file}`;
        if (seenSlugLocale.has(key)) {
          errors.push(`Duplicate locale/slug in ${config.file}: ${entry.locale}:${entry.slug}`);
        }
        seenSlugLocale.add(key);
      }

      if (config.file === 'redirects.json' && 'slug' in entry) {
        if (seenRedirects.has(entry.slug)) {
          errors.push(`Duplicate redirect slug: ${entry.slug}`);
        }
        seenRedirects.add(entry.slug);
      }

      if ('cta_variant' in entry && !redirectSlugs.has(entry.cta_variant)) {
        errors.push(`${config.file}[${index}] cta_variant "${entry.cta_variant}" has no redirect record`);
      }
    });
  }

  const comparisonKeys = new Set(readJson('comparisons.json').map((entry) => `${entry.locale}:${entry.slug}`));
  const appKeys = new Set(readJson('alternative_apps.json').map((entry) => `${entry.locale}:${entry.slug}`));

  readJson('alternatives.json').forEach((entry, index) => {
    if (!comparisonKeys.has(`${entry.locale}:${entry.comparison_slug}`)) {
      errors.push(`alternatives.json[${index}] comparison_slug "${entry.comparison_slug}" has no ${entry.locale} comparison record`);
    }
    for (const appSlug of entry.app_slugs ?? []) {
      if (!appKeys.has(`${entry.locale}:${appSlug}`)) {
        errors.push(`alternatives.json[${index}] app_slug "${appSlug}" has no ${entry.locale} alternative_apps record`);
      }
    }
  });

  readJson('roundups.json').forEach((entry, index) => {
    for (const appSlug of entry.app_slugs ?? []) {
      if (!appKeys.has(`${entry.locale}:${appSlug}`)) {
        errors.push(`roundups.json[${index}] app_slug "${appSlug}" has no ${entry.locale} alternative_apps record`);
      }
    }
  });

  return {
    passed: errors.length === 0,
    errors,
  };
}

function routeToFile(routePath) {
  const cleanPath = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleanPath) {
    return path.join(distDir, 'index.html');
  }
  return path.join(distDir, cleanPath, 'index.html');
}

function parseArticleFrontmatter(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    return {};
  }

  const frontmatter = {};
  let currentKey = null;

  for (const line of match[1].split('\n')) {
    const keyValueMatch = line.match(/^([a-z_]+):\s*(.*)$/);
    if (keyValueMatch) {
      currentKey = keyValueMatch[1];
      const rawValue = keyValueMatch[2].trim();
      if (rawValue === '') {
        frontmatter[currentKey] = [];
      } else {
        frontmatter[currentKey] = rawValue.replace(/^"|"$/g, '');
      }
      continue;
    }

    const listItemMatch = line.match(/^\s*-\s*(.*)$/);
    if (listItemMatch && currentKey && Array.isArray(frontmatter[currentKey])) {
      frontmatter[currentKey].push(listItemMatch[1].replace(/^"|"$/g, ''));
    }
  }

  return frontmatter;
}

function collectExpectedRoutes() {
  const comparisons = readJson('comparisons.json');
  const alternatives = readJson('alternatives.json');
  const roundups = readJson('roundups.json');
  const solutions = readJson('solutions.json');
  const imports = readJson('import_sources.json');
  const keywords = readJson('keywords.json');
  const articleFiles = fs
    .readdirSync(path.join(contentDir, 'articles', 'en'))
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));
  const articleFilesDe = fs
    .readdirSync(path.join(contentDir, 'articles', 'de'))
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));

  const routes = [];

  comparisons.forEach((record) => {
    routes.push(record.locale === 'de' ? `/de/comparisons/${record.slug}/` : `/comparisons/${record.slug}/`);
  });

  alternatives.forEach((record) => {
    routes.push(record.locale === 'de' ? `/de/alternatives/${record.slug}/` : `/alternatives/${record.slug}/`);
  });
  routes.push('/alternatives/');
  routes.push('/de/alternatives/');

  roundups.forEach((record) => {
    routes.push(record.locale === 'de' ? `/de/best/${record.slug}/` : `/best/${record.slug}/`);
  });

  solutions.forEach((record) => {
    routes.push(record.locale === 'de' ? `/de/solutions/${record.slug}/` : `/solutions/${record.slug}/`);
  });

  imports.forEach((record) => {
    routes.push(record.locale === 'de' ? `/de/import/${record.slug}/` : `/import/${record.slug}/`);
  });

  keywords.forEach((record) => {
    routes.push(`/best-${record.slug}-app/`);
  });

  routes.push('/feeds/recipe-websites-with-rss/');
  routes.push('/feeds/best-german-food-blogs-with-rss/');
  routes.push('/de/feeds/recipe-websites-with-rss/');
  routes.push('/de/feeds/best-german-food-blogs-with-rss/');
  routes.push('/account-deletion/');
  routes.push('/rezept-app-ohne-abo/');
  routes.push('/es/', '/fr/', '/pt/', '/ro/');
  routes.push('/es/como-funciona/', '/fr/comment-ca-marche/', '/pt/como-funciona/', '/ro/cum-functioneaza/');
  routes.push(
    '/integrations/bring/',
    '/de/integrations/bring/',
    '/es/integrations/bring/',
    '/fr/integrations/bring/',
    '/pt/integrations/bring/',
    '/ro/integrations/bring/',
  );
  articleFiles.forEach((slug) => routes.push(`/en/blog/articles/${slug}/`));
  articleFilesDe.forEach((slug) => routes.push(`/de/blog/articles/${slug}/`));

  return routes;
}

function validateExpectedRoutes() {
  log('blue', '🧭 Validating generated routes...');

  const errors = [];
  const routes = collectExpectedRoutes();

  for (const route of routes) {
    const htmlPath = routeToFile(route);
    if (!checkFileExists(htmlPath)) {
      errors.push(`Missing built route: ${route}`);
      continue;
    }

    const html = fs.readFileSync(htmlPath, 'utf8');
    if (!html.includes('rel="canonical"')) {
      errors.push(`Missing canonical tag: ${route}`);
    }
    if (!html.includes('application/ld+json')) {
      errors.push(`Missing structured data: ${route}`);
    }

    if (
      route === '/account-deletion/' &&
      (!html.includes('mailto:support@taste-buddy.app') || !html.includes('Delete Account'))
    ) {
      errors.push('Account deletion route is missing its support request or in-app deletion instructions');
    }

    if (
      [
        '/rezept-app-ohne-abo/',
        '/de/import/tiktok/',
        '/de/import/instagram/',
        '/import/instagram/',
        '/alternatives/recime/',
        '/integrations/bring/',
        '/de/integrations/bring/',
      ].includes(route)
    ) {
      if (!html.includes('"@type":"FAQPage"') && !html.includes('"@type": "FAQPage"')) {
        errors.push(`Missing FAQPage schema on canonical SEO landing page: ${route}`);
      }
      if (!html.includes('"@type":"SoftwareApplication"') && !html.includes('"@type": "SoftwareApplication"')) {
        errors.push(`Missing SoftwareApplication schema on canonical SEO landing page: ${route}`);
      }
      if (!html.includes('?platform=ios') || !html.includes('?platform=android') || !html.includes('href="/app/"')) {
        errors.push(`Missing App Store, Google Play, or Web App CTA on canonical SEO landing page: ${route}`);
      }
      if (!html.includes('property="og:title"') || !html.includes('property="og:description"')) {
        errors.push(`Missing OpenGraph tags on canonical SEO landing page: ${route}`);
      }
    }

    if (
      [
        '/integrations/bring/',
        '/de/integrations/bring/',
        '/es/integrations/bring/',
        '/fr/integrations/bring/',
        '/pt/integrations/bring/',
        '/ro/integrations/bring/',
      ].includes(route)
    ) {
      if (!html.includes('"@type":"HowTo"') && !html.includes('"@type": "HowTo"')) {
        errors.push(`Missing HowTo schema on Bring! integration page: ${route}`);
      }
      if (!html.includes('"@type":"FAQPage"') && !html.includes('"@type": "FAQPage"')) {
        errors.push(`Missing FAQPage schema on Bring! integration page: ${route}`);
      }
    }

    if (
      [
        '/es/',
        '/fr/',
        '/pt/',
        '/ro/',
        '/es/como-funciona/',
        '/fr/comment-ca-marche/',
        '/pt/como-funciona/',
        '/ro/cum-functioneaza/',
        '/integrations/bring/',
        '/de/integrations/bring/',
        '/es/integrations/bring/',
        '/fr/integrations/bring/',
        '/pt/integrations/bring/',
        '/ro/integrations/bring/',
      ].includes(route)
    ) {
      for (const code of ['en', 'de', 'es', 'fr', 'pt', 'ro', 'x-default']) {
        if (!html.includes(`hreflang="${code}"`)) {
          errors.push(`Missing hreflang="${code}" alternate: ${route}`);
        }
      }
    }

    if (
      route.includes('/de/') ||
      route.startsWith('/comparisons/') ||
      route.startsWith('/alternatives/') ||
      route.startsWith('/solutions/') ||
      route.startsWith('/import/') ||
      route.startsWith('/feeds/') ||
      route.startsWith('/en/blog/articles/')
    ) {
      if (!html.includes('hreflang="en"') || !html.includes('hreflang="de"')) {
        errors.push(`Missing hreflang alternates: ${route}`);
      }
    }
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function validateArticles() {
  log('blue', '📝 Validating article frontmatter...');

  const errors = [];
  const required = ['title', 'seo_title', 'description', 'date', 'author', 'slug', 'template_type', 'target_query', 'source_refs', 'publish_status', 'canonical_url'];
  const articleDirs = [path.join(contentDir, 'articles', 'en'), path.join(contentDir, 'articles', 'de')];

  for (const directory of articleDirs) {
    for (const file of fs.readdirSync(directory).filter((entry) => entry.endsWith('.mdx'))) {
      const frontmatter = parseArticleFrontmatter(path.join(directory, file));
      for (const field of required) {
        if (!(field in frontmatter)) {
          errors.push(`Article ${file} missing frontmatter field "${field}"`);
        }
      }
    }
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function validateSitemaps() {
  log('blue', '🗺️  Validating generated sitemap output...');

  const errors = [];
  const indexPath = path.join(distDir, 'sitemap-index.xml');
  if (!checkFileExists(indexPath)) {
    errors.push('Missing dist/sitemap-index.xml');
    return { passed: false, errors };
  }

  const indexContent = fs.readFileSync(indexPath, 'utf8');
  const referenced = [...indexContent.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

  if (referenced.length === 0) {
    errors.push('sitemap-index.xml does not reference any sitemap files');
  }

  let combinedSitemap = '';
  for (const url of referenced) {
    const fileName = new URL(url).pathname.replace(/^\/+/, '');
    const fullPath = path.join(distDir, fileName);
    if (!checkFileExists(fullPath)) {
      errors.push(`Missing referenced sitemap file: ${fileName}`);
    } else {
      combinedSitemap += fs.readFileSync(fullPath, 'utf8');
    }
  }

  for (const requiredSeoUrl of [
    'https://taste-buddy.app/rezept-app-ohne-abo/',
    'https://taste-buddy.app/de/import/tiktok/',
    'https://taste-buddy.app/de/import/instagram/',
    'https://taste-buddy.app/import/instagram/',
    'https://taste-buddy.app/alternatives/recime/',
    'https://taste-buddy.app/integrations/bring/',
    'https://taste-buddy.app/de/integrations/bring/',
    'https://taste-buddy.app/es/integrations/bring/',
    'https://taste-buddy.app/fr/integrations/bring/',
    'https://taste-buddy.app/pt/integrations/bring/',
    'https://taste-buddy.app/ro/integrations/bring/',
  ]) {
    if (!combinedSitemap.includes(`<loc>${requiredSeoUrl}</loc>`)) {
      errors.push(`Missing canonical SEO landing page in sitemap: ${requiredSeoUrl}`);
    }
  }

  for (const consolidatedUrl of [
    'https://taste-buddy.app/instagram-rezepte-speichern/',
    'https://taste-buddy.app/tiktok-rezepte-speichern/',
    'https://taste-buddy.app/save-instagram-recipes/',
    'https://taste-buddy.app/recime-alternative/',
  ]) {
    if (combinedSitemap.includes(`<loc>${consolidatedUrl}</loc>`)) {
      errors.push(`Consolidated 301 route should not appear in sitemap: ${consolidatedUrl}`);
    }
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function validateCriticalFiles() {
  log('blue', '📁 Validating critical build files...');

  const errors = [];
  const requiredFiles = ['index.html', 'privacy/index.html', '500.html', '_redirects', 'robots.txt'];
  const requiredAppFiles = ['app/index.html', 'app/flutter_bootstrap.js'];

  for (const file of requiredFiles) {
    const fullPath = path.join(distDir, file);
    if (!checkFileExists(fullPath)) {
      errors.push(`Missing critical build file: ${file}`);
    }
  }

  for (const file of requiredAppFiles) {
    const fullPath = path.join(distDir, file);
    if (!checkFileExists(fullPath)) {
      errors.push(`Missing Flutter web app file: ${file}`);
    }
  }

  const notFoundCandidates = ['404.html', 'fallback.html'];
  const hasNotFoundArtifact = notFoundCandidates.some((file) => checkFileExists(path.join(distDir, file)));

  if (!hasNotFoundArtifact) {
    errors.push(`Missing not-found artifact. Expected one of: ${notFoundCandidates.join(', ')}`);
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function listHtmlFiles(directory) {
  const files = [];

  if (!fs.existsSync(directory)) {
    return files;
  }

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...listHtmlFiles(fullPath));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

function hasGeneratedPath(pathname) {
  const cleanPath = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleanPath) {
    return checkFileExists(path.join(distDir, 'index.html'));
  }

  return (
    checkFileExists(path.join(distDir, cleanPath)) ||
    checkFileExists(path.join(distDir, cleanPath, 'index.html')) ||
    checkFileExists(path.join(distDir, `${cleanPath}.html`))
  );
}

function hasSourcePage(pathname) {
  const cleanPath = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  const candidates = cleanPath
    ? [
        path.join(pagesDir, `${cleanPath}.astro`),
        path.join(pagesDir, `${cleanPath}.md`),
        path.join(pagesDir, `${cleanPath}.mdx`),
        path.join(pagesDir, cleanPath, 'index.astro'),
        path.join(pagesDir, cleanPath, 'index.md'),
        path.join(pagesDir, cleanPath, 'index.mdx'),
      ]
    : [path.join(pagesDir, 'index.astro')];

  return candidates.some((candidate) => checkFileExists(candidate));
}

function isAllowedDynamicPath(pathname) {
  const allowedPrefixes = ['/go/', '/share_recipe/', '/api/', '/app/', '/.netlify/images'];
  const allowedExactPaths = new Set([
    '/tools/import-checker/',
    '/tools/link-in-bio-resolver/',
    '/tools/rss-feed-detector/',
  ]);

  return allowedExactPaths.has(pathname) || allowedPrefixes.some((prefix) => pathname.startsWith(prefix));
}

function htmlFileToUrl(relativeFile) {
  if (relativeFile === 'index.html') {
    return 'https://taste-buddy.app/';
  }

  if (relativeFile.endsWith('/index.html')) {
    return `https://taste-buddy.app/${relativeFile.replace(/\/index\.html$/, '/')}`;
  }

  return `https://taste-buddy.app/${relativeFile}`;
}

function validateInternalLinks() {
  log('blue', '🔗 Validating internal links and assets...');

  const errors = [];
  const htmlFiles = listHtmlFiles(distDir);
  const seen = new Set();

  for (const filePath of htmlFiles) {
    const html = fs.readFileSync(filePath, 'utf8');
    const relativeFile = path.relative(distDir, filePath);
    const pageUrl = htmlFileToUrl(relativeFile);
    const baseHref = html.match(/<base\s+[^>]*href=["']([^"']+)["']/i)?.[1];
    const baseUrl = baseHref ? new URL(baseHref, pageUrl).toString() : pageUrl;

    for (const match of html.matchAll(/\b(?:href|src|action)=["']([^"']+)["']/gi)) {
      const rawUrl = match[1];
      if (
        rawUrl.startsWith('#') ||
        rawUrl.startsWith('mailto:') ||
        rawUrl.startsWith('tel:') ||
        rawUrl.startsWith('javascript:') ||
        rawUrl.startsWith('data:')
      ) {
        continue;
      }

      let url;
      try {
        url = new URL(rawUrl, baseUrl);
      } catch {
        errors.push(`Invalid URL in ${relativeFile}: ${rawUrl}`);
        continue;
      }

      if (url.origin !== 'https://taste-buddy.app') {
        continue;
      }

      const pathname = decodeURIComponent(url.pathname);
      const key = `${relativeFile}:${pathname}`;
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);

      if (
        pathname !== '/' &&
        !pathname.endsWith('/') &&
        !path.posix.extname(pathname) &&
        !isAllowedDynamicPath(`${pathname}/`)
      ) {
        errors.push(`Internal page URL should use trailing slash in ${relativeFile}: ${pathname}`);
      }

      if (!hasGeneratedPath(pathname) && !hasSourcePage(pathname) && !isAllowedDynamicPath(pathname)) {
        errors.push(`Broken internal URL in ${relativeFile}: ${pathname}`);
      }
    }
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function stripHtml(value) {
  return value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();
}

function validateSeoMetadata() {
  log('blue', '🔎 Validating SEO metadata and page structure...');

  const errors = [];
  const seenTitles = new Map();
  const htmlFiles = listHtmlFiles(distDir).filter((filePath) => filePath.endsWith(`${path.sep}index.html`) || filePath === path.join(distDir, 'index.html'));

  for (const filePath of htmlFiles) {
    const relativeFile = path.relative(distDir, filePath);
    if (relativeFile.startsWith(`app${path.sep}`)) {
      continue;
    }

    const html = fs.readFileSync(filePath, 'utf8');
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    if (!canonical) {
      continue;
    }

    const title = stripHtml(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() ?? '';
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1]?.toLowerCase() ?? '';
    if (robots.includes('noindex')) {
      continue;
    }
    const h1Count = (html.match(/<h1\b/gi) ?? []).length;
    const expectedCanonical = htmlFileToUrl(relativeFile);

    if (title.length < 20 || title.length > 65) {
      errors.push(`Title should be 20-65 characters in ${relativeFile}: ${title.length}`);
    }
    if (description.length < 90 || description.length > 165) {
      errors.push(`Meta description should be 90-165 characters in ${relativeFile}: ${description.length}`);
    }
    if (h1Count !== 1) {
      errors.push(`Expected exactly one H1 in ${relativeFile}, found ${h1Count}`);
    }
    if (!robots.includes('index') || !robots.includes('follow')) {
      errors.push(`Indexable page has unexpected robots directive in ${relativeFile}: ${robots || 'missing'}`);
    }
    if (canonical !== expectedCanonical) {
      errors.push(`Canonical mismatch in ${relativeFile}: expected ${expectedCanonical}, found ${canonical}`);
    }

    if (seenTitles.has(title)) {
      errors.push(`Duplicate title in ${relativeFile} and ${seenTitles.get(title)}: ${title}`);
    } else {
      seenTitles.set(title, relativeFile);
    }
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function extractJsonLdBlocks(html, label, errors) {
  const blocks = [];
  const pattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

  for (const match of html.matchAll(pattern)) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch (error) {
      errors.push(`Invalid JSON-LD in ${label}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  return blocks;
}

function validateRecipeStructuredData() {
  log('blue', '🍳 Validating Recipe structured data...');

  const errors = [];
  const hubConfigs = [
    { locale: 'en', filePath: path.join(distDir, 'en', 'recipes', 'index.html'), minDetailPages: 8 },
    { locale: 'de', filePath: path.join(distDir, 'de', 'recipes', 'index.html'), minDetailPages: 6 },
  ];

  for (const { locale, filePath, minDetailPages } of hubConfigs) {
    const hubRelative = path.relative(distDir, filePath);
    if (!checkFileExists(filePath)) {
      errors.push(`Missing recipe hub page: ${hubRelative}`);
    } else {
      const html = fs.readFileSync(filePath, 'utf8');
      const blocks = extractJsonLdBlocks(html, hubRelative, errors);

      if (blocks.some((block) => block?.['@type'] === 'Recipe')) {
        errors.push(`Recipe hub page should not embed full Recipe schema: ${hubRelative}`);
      }

      const collectionBlock = blocks.find((block) => block?.['@type'] === 'CollectionPage');
      const itemList = collectionBlock?.mainEntity;
      const items = itemList?.itemListElement;

      if (
        !collectionBlock ||
        itemList?.['@type'] !== 'ItemList' ||
        !Array.isArray(items) ||
        items.length === 0
      ) {
        errors.push(`Recipe hub page must expose CollectionPage with non-empty ItemList: ${hubRelative}`);
      } else {
        items.forEach((item, index) => {
          const hasValidName = typeof item?.name === 'string' && item.name.trim().length > 0;
          const hasValidUrl = typeof item?.url === 'string' && item.url.startsWith('https://taste-buddy.app/');
          if (item?.['@type'] !== 'ListItem' || item?.position !== index + 1 || !hasValidName || !hasValidUrl) {
            errors.push(`Invalid ListItem[${index}] in ${hubRelative}`);
          }
        });
      }
    }

    const localeRecipesDir = path.join(distDir, locale, 'recipes');
    if (!fs.existsSync(localeRecipesDir)) {
      errors.push(`Missing recipes directory: ${path.relative(distDir, localeRecipesDir)}`);
      continue;
    }

    const detailFiles = fs
      .readdirSync(localeRecipesDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => path.join(localeRecipesDir, entry.name, 'index.html'))
      .filter((candidate) => checkFileExists(candidate));

    if (detailFiles.length < minDetailPages) {
      errors.push(`Expected at least ${minDetailPages} ${locale.toUpperCase()} recipe detail pages, found ${detailFiles.length}`);
    }

    for (const detailPath of detailFiles) {
      const relativeFile = path.relative(distDir, detailPath);
      const expectedCanonical = htmlFileToUrl(relativeFile);
      const html = fs.readFileSync(detailPath, 'utf8');
      const blocks = extractJsonLdBlocks(html, relativeFile, errors);
      const recipeBlocks = blocks.filter((block) => block?.['@type'] === 'Recipe');

      if (recipeBlocks.length !== 1) {
        errors.push(`Expected exactly 1 Recipe JSON-LD block in ${relativeFile}, found ${recipeBlocks.length}`);
        continue;
      }

      const recipe = recipeBlocks[0];
      if (recipe.url !== expectedCanonical) {
        errors.push(`Recipe url mismatch in ${relativeFile}: expected ${expectedCanonical}, found ${recipe.url}`);
      }
      if (recipe.inLanguage !== locale) {
        errors.push(`Recipe inLanguage mismatch in ${relativeFile}: expected ${locale}, found ${recipe.inLanguage}`);
      }

      const image = recipe.image;
      const imageUrl = image?.url;
      const validImageUrl =
        typeof imageUrl === 'string' && imageUrl.startsWith('https://taste-buddy.app/images/recipes/');
      const validDimensions =
        typeof image?.width === 'number' &&
        image.width > 0 &&
        typeof image?.height === 'number' &&
        image.height > 0;

      if (!validImageUrl || !validDimensions) {
        errors.push(`Invalid Recipe image metadata in ${relativeFile}`);
      } else {
        const imagePath = new URL(imageUrl).pathname;
        const imgSrcs = [...html.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map((match) => match[1]);
        if (!imgSrcs.includes(imagePath)) {
          errors.push(`Recipe image ${imagePath} is not rendered in an <img> tag in ${relativeFile}`);
        }
      }

      const steps = recipe.recipeInstructions;
      if (!Array.isArray(steps) || steps.length === 0) {
        errors.push(`Missing recipeInstructions in ${relativeFile}`);
      } else {
        steps.forEach((step, index) => {
          const stepNumber = index + 1;
          const expectedStepUrl = `${expectedCanonical}#step-${stepNumber}`;
          const validName = typeof step?.name === 'string' && step.name.trim().length > 0;
          const validText = typeof step?.text === 'string' && step.text.trim().length > 0;
          if (
            step?.['@type'] !== 'HowToStep' ||
            step?.position !== stepNumber ||
            !validName ||
            !validText ||
            step?.url !== expectedStepUrl
          ) {
            errors.push(`Invalid HowToStep[${index}] in ${relativeFile}`);
          }
          if (!html.includes(`id="step-${stepNumber}"`)) {
            errors.push(`Missing anchor id="step-${stepNumber}" in ${relativeFile}`);
          }
        });
      }
    }
  }

  return {
    passed: errors.length === 0,
    errors,
  };
}

function printSection(title, result) {
  if (result.passed) {
    log('green', `✅ ${title}`);
    return;
  }

  log('red', `❌ ${title}`);
  result.errors.forEach((error) => log('red', `   - ${error}`));
}

function main() {
  log('blue', '🔍 Starting TasteBuddy website validation...');

  if (!fs.existsSync(distDir)) {
    log('red', '❌ Dist directory not found. Run `npm run build` first.');
    process.exit(1);
  }

  const results = [
    ['Marketing registries', validateRegistryData()],
    ['MDX article frontmatter', validateArticles()],
    ['Generated routes', validateExpectedRoutes()],
    ['Generated sitemaps', validateSitemaps()],
    ['SEO metadata and structure', validateSeoMetadata()],
    ['Recipe structured data', validateRecipeStructuredData()],
    ['Internal links and assets', validateInternalLinks()],
    ['Critical build files', validateCriticalFiles()],
  ];

  console.log();
  results.forEach(([title, result]) => printSection(title, result));

  const hasFailures = results.some(([, result]) => !result.passed);
  console.log();

  if (hasFailures) {
    log('red', 'Validation failed.');
    process.exit(1);
  }

  log('green', 'All validations passed.');
}

main();
