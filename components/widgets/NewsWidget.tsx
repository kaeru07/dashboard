'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { mockNews } from '@/lib/mock/news';
import { NewsCategory, NewsWidgetSettings, defaultNewsSettings } from '@/lib/types/news';
import { XFeedTab } from './XFeedTab';

interface NewsWidgetProps {
  settings?: Partial<NewsWidgetSettings>;
}

type ActiveTab = NewsCategory | 'x';

const categoryLabels: Record<NewsCategory, string> = {
  general: '一般',
  tech: 'テック',
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}分前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}時間前`;
  const days = Math.floor(hours / 24);
  return `${days}日前`;
}

export function NewsWidget({ settings: settingsOverride }: NewsWidgetProps) {
  const settings: NewsWidgetSettings = {
    ...defaultNewsSettings,
    ...settingsOverride,
  };

  const availableCategories = settings.visibleCategories;
  const [activeTab, setActiveTab] = useState<ActiveTab>(availableCategories[0] ?? 'general');

  const isXTab = activeTab === 'x';

  const filteredNews = isXTab
    ? []
    : mockNews
        .filter((item) => item.category === (activeTab as NewsCategory))
        .filter((item) => {
          if (settings.includeKeywords.length > 0) {
            return settings.includeKeywords.some((kw) => item.title.includes(kw));
          }
          return true;
        })
        .filter((item) => {
          if (settings.excludeKeywords.length > 0) {
            return !settings.excludeKeywords.some((kw) => item.title.includes(kw));
          }
          return true;
        })
        .sort((a, b) => {
          if (settings.sortOrder === 'newest') {
            return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
          }
          return 0;
        })
        .slice(0, settings.itemsPerCategory);

  return (
    <Card
      title="ニュース"
      headerAction={
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/60 rounded-lg p-0.5">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`
                px-3 py-1 text-xs font-medium rounded-md transition-colors min-h-[28px]
                ${activeTab === cat
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }
              `}
            >
              {categoryLabels[cat]}
            </button>
          ))}
          <button
            onClick={() => setActiveTab('x')}
            aria-label="Xで話題"
            className={`
              px-3 py-1 text-xs font-medium rounded-md transition-colors min-h-[28px]
              ${isXTab
                ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }
            `}
          >
            X
          </button>
        </div>
      }
    >
      {isXTab ? (
        <XFeedTab />
      ) : (
        <>
          <div className="space-y-1 -mx-1">
            {filteredNews.map((item, index) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  block px-3 py-2.5 rounded-xl
                  hover:bg-slate-50 dark:hover:bg-slate-700/50
                  active:bg-slate-100 dark:active:bg-slate-700
                  transition-colors
                  group
                "
              >
                <div className="flex items-start gap-2">
                  <span className="shrink-0 text-xs font-bold text-slate-300 dark:text-slate-600 w-4 mt-0.5">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {item.title}
                    </p>
                    {settings.showAiSummary && item.summary && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {item.summary}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                        {item.source}
                      </span>
                      <span className="text-[11px] text-slate-300 dark:text-slate-600">·</span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        {timeAgo(item.publishedAt)}
                      </span>
                    </div>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 mt-1 text-slate-300 dark:text-slate-600 group-hover:text-blue-400 transition-colors"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          <button className="
            mt-3 w-full py-2.5 text-xs font-medium
            text-slate-400 dark:text-slate-500
            hover:text-blue-500 dark:hover:text-blue-400
            border border-dashed border-slate-200 dark:border-slate-700
            rounded-xl transition-colors
            min-h-[44px]
          ">
            もっと見る
          </button>
        </>
      )}
    </Card>
  );
}
