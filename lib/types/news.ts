export type NewsCategory = 'general' | 'tech';

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  category: NewsCategory;
  summary?: string;       // for future AI summary
  imageUrl?: string;
}

// v2 extensibility: news widget settings
export interface NewsWidgetSettings {
  enabled: boolean;
  visibleCategories: NewsCategory[];
  itemsPerCategory: number;
  includeKeywords: string[];
  excludeKeywords: string[];
  showAiSummary: boolean;
  sortOrder: 'newest' | 'relevance';
}

export const defaultNewsSettings: NewsWidgetSettings = {
  enabled: true,
  visibleCategories: ['general', 'tech'],
  itemsPerCategory: 5,
  includeKeywords: [],
  excludeKeywords: [],
  showAiSummary: false,
  sortOrder: 'newest',
};
