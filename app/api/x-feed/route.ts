import { XPost } from '@/lib/types/xpost';

export const dynamic = 'force-dynamic';

const ACCOUNTS = ['claudeai', 'AnthropicAI', 'claude_code', 'bcherny'] as const;
const FETCH_TIMEOUT_MS = 6000;
const MAX_POSTS_PER_FEED = 8;

// ── XML helpers ────────────────────────────────────────────────────────────────

function getTagContent(xml: string, tag: string): string {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = xml.match(re);
  if (!m) return '';
  let v = m[1].trim();
  // Unwrap CDATA
  const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  if (cdata) v = cdata[1].trim();
  return v;
}

function getLink(itemXml: string): string {
  // Standard RSS: <link>URL</link>
  const m1 = itemXml.match(/<link>([^<\s]+)<\/link>/i);
  if (m1) return m1[1].trim();
  // Atom-style: <link href="..." />
  const m2 = itemXml.match(/<link[^>]+href="([^"]+)"/i);
  if (m2) return m2[1];
  // Fallback: <guid>
  const m3 = itemXml.match(/<guid[^>]*>([^<]+)<\/guid>/i);
  if (m3) return m3[1].trim();
  return '';
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripHtml(s: string): string {
  return s
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanContent(html: string): string {
  return decodeEntities(stripHtml(html));
}

/** twiiit.com/... → x.com/... */
function toXUrl(raw: string): string {
  try {
    const u = new URL(raw);
    return `https://x.com${u.pathname}`;
  } catch {
    return raw;
  }
}

// ── Feed fetcher ───────────────────────────────────────────────────────────────

async function fetchFeed(account: string): Promise<XPost[]> {
  const url = `https://twiiit.com/${account}/rss`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PersonalDashboard/1.0)',
        Accept: 'application/rss+xml, application/xml, text/xml, */*',
      },
    });
    clearTimeout(timer);

    if (!res.ok) return [];

    const xml = await res.text();
    return parseItems(xml, account).slice(0, MAX_POSTS_PER_FEED);
  } catch {
    clearTimeout(timer);
    return [];
  }
}

function parseItems(xml: string, account: string): XPost[] {
  const posts: XPost[] = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let m: RegExpExecArray | null;

  while ((m = itemRe.exec(xml)) !== null) {
    const item = m[1];

    const rawLink = getLink(item);
    if (!rawLink) continue;

    const xUrl = toXUrl(rawLink);
    const id = xUrl; // URL is a stable unique key

    // Prefer description (post body) over title
    const descHtml = getTagContent(item, 'description');
    const titleText = decodeEntities(getTagContent(item, 'title'));
    const content = descHtml ? cleanContent(descHtml) : titleText;
    if (!content) continue;

    const pubDateStr = getTagContent(item, 'pubDate');
    const publishedAt = pubDateStr
      ? new Date(pubDateStr).toISOString()
      : new Date().toISOString();

    posts.push({
      id,
      account: `@${account}`,
      displayName: account,
      content,
      url: xUrl,
      publishedAt,
    });
  }

  return posts;
}

// ── Route handler ──────────────────────────────────────────────────────────────

export async function GET() {
  const results = await Promise.allSettled(ACCOUNTS.map(fetchFeed));

  const posts = results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return Response.json(
    { posts },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60' } }
  );
}
