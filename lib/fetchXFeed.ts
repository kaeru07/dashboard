import { XFeedResult, XFeedErrorCode } from './types/xpost';

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

let cache: { result: XFeedResult; at: number } | null = null;

/** キャッシュを破棄して次回fetch時に再取得させる */
export function invalidateXFeedCache() {
  cache = null;
}

/**
 * Fetches X posts from the internal API route.
 * Results are cached in memory for 5 minutes to avoid re-fetching on tab switches.
 */
export async function fetchXFeed(): Promise<XFeedResult> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) {
    return cache.result;
  }

  try {
    const res = await fetch('/api/x-feed');

    if (!res.ok) {
      const code: XFeedErrorCode = 'HTTP_ERROR';
      console.error(`[fetchXFeed] API returned ${res.status}`);
      return { posts: [], ok: false, error: code };
    }

    const data = (await res.json()) as {
      posts: XFeedResult['posts'];
      meta?: { allFailed?: boolean; partial?: boolean };
    };

    if (data.meta?.allFailed) {
      console.warn('[fetchXFeed] All upstream feeds failed');
      return { posts: [], ok: false, error: 'ALL_FEEDS_FAILED' };
    }

    const result: XFeedResult = {
      posts: data.posts,
      ok: true,
      partial: data.meta?.partial,
    };
    cache = { result, at: Date.now() };
    return result;
  } catch (err) {
    const isNetwork =
      err instanceof TypeError && err.message.toLowerCase().includes('fetch');
    const code: XFeedErrorCode = isNetwork ? 'NETWORK_ERROR' : 'UNKNOWN_ERROR';
    console.error('[fetchXFeed] Fetch failed:', err);
    return { posts: [], ok: false, error: code };
  }
}
