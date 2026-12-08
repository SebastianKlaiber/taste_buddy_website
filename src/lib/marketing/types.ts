export type Locale = 'en' | 'de';
export type SearchIntent = 'comparison' | 'problem_solution' | 'feature' | 'informational';
export type PageType =
  | 'keyword_comparison'
  | 'comparison'
  | 'alternatives'
  | 'roundup'
  | 'solution'
  | 'import_source'
  | 'feed_directory'
  | 'article';

export interface BaseMarketingRecord {
  slug: string;
  locale: Locale;
  primary_keyword: string;
  search_intent: SearchIntent;
  page_type: PageType;
  source_of_truth: string[];
  claims: string[];
  cta_variant: string;
  last_reviewed_at: string;
  title: string;
  // Optional <title> override when the on-page H1 should stay shorter or differ.
  seo_title?: string;
  description: string;
}

export interface KeywordRecord extends BaseMarketingRecord {
  page_type: 'keyword_comparison';
  hero: string;
  decision_criteria: string[];
  best_for_tastebuddy: string[];
  internal_links: string[];
}

export interface ComparisonRecord extends BaseMarketingRecord {
  page_type: 'comparison';
  competitor: string;
  use_case: string;
  strengths: string[];
  weaknesses: string[];
  migration_notes: string[];
  proof_points: string[];
  review_status: 'approved' | 'draft' | 'frozen';
  best_for_tastebuddy: string;
  best_for_competitor: string;
}

export interface InternalLink {
  href: string;
  label: string;
}

export interface AlternativesFaq {
  question: string;
  answer: string;
}

export interface HeadToHeadRow {
  criterion: string;
  tastebuddy: string;
  competitor: string;
}

export interface AlternativesRecord extends BaseMarketingRecord {
  page_type: 'alternatives';
  competitor: string;
  comparison_slug: string;
  intro: string;
  switch_reasons: string[];
  switch_steps?: string[];
  migration_callout?: {
    heading: string;
    summary: string;
  };
  head_to_head?: {
    heading: string;
    intro: string;
    rows: HeadToHeadRow[];
    note?: string;
  };
  selection_criteria: string[];
  app_slugs: string[];
  faq: AlternativesFaq[];
  internal_links: InternalLink[];
}

export interface RoundupRecord extends BaseMarketingRecord {
  page_type: 'roundup';
  intro: string;
  quick_answer: string;
  selection_criteria: string[];
  app_slugs: string[];
  faq: AlternativesFaq[];
  internal_links: InternalLink[];
}

export interface AlternativeAppRecord {
  slug: string;
  locale: Locale;
  name: string;
  website_url: string;
  platforms: string[];
  pricing_model: string;
  best_for: string;
  highlights: string[];
  tradeoff: string;
  source_of_truth: string[];
  last_reviewed_at: string;
}

export interface SolutionRecord extends BaseMarketingRecord {
  page_type: 'solution';
  problem: string;
  outcomes: string[];
  steps: string[];
}

export interface ImportSourceFaq {
  question: string;
  answer: string;
}

export interface ImportSourceHighlight {
  title: string;
  body: string;
}

export interface ImportSourceRecord extends BaseMarketingRecord {
  page_type: 'import_source';
  source_name: string;
  intro?: string;
  highlights_heading?: string;
  highlights?: ImportSourceHighlight[];
  supported_workflows: string[];
  limitations: string[];
  faq: ImportSourceFaq[];
  proof_points: string[];
}

export interface FeedSiteRecord {
  domain: string;
  country: string;
  language: string;
  has_rss: boolean;
  feed_count: number;
  category_tags: string[];
  recommended_reason: string;
  name: string;
  website_url: string;
  feed_url: string;
  content_focus: string;
  source_of_truth: string;
}

export interface RedirectRecord {
  slug: string;
  source: string;
  medium: string;
  campaign: string;
  content: string;
  ios_url: string;
  android_url: string;
  fallback_url: string;
}

export interface AppRatingRecord {
  rating_value: number;
  rating_count: number;
  source: string;
  updated_at: string;
}

export interface StatsRecord {
  updated_at: string;
  source_of_truth: string[];
  app_rating?: AppRatingRecord;
  metrics: {
    total_tracked_imports: number;
    url_import_share_percent: number;
    manual_entry_share_percent: number;
    social_import_share_percent: number;
    source_mix_percent: Record<string, number>;
  };
}

export interface ArticleRecord {
  slug: string;
  locale: Locale;
  template_type: 'consumer_how_to' | 'comparison_migration' | 'data_story' | 'technical_authority';
  /** Shared by an article and its translation so hreflang alternates pair correctly. */
  translation_key?: string;
  target_query: string;
  source_refs: string[];
  publish_status: 'draft' | 'approved';
  canonical_url: string;
  seo_title: string;
  title: string;
  description: string;
  date: string;
  author: string;
  faq?: { question: string; answer: string }[];
}
