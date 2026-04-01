import { XFeedResult } from './types/xpost';

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

let cache: { result: XFeedResult; at: number } | null = null;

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
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { posts: XFeedResult['posts'] };
    const result: XFeedResult = { posts: data.posts, ok: true };
    cache = { result, at: Date.now() };
    return result;
  } catch {
    return { posts: [], ok: false, error: '現在取得できません' };
  }
}
