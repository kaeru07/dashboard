export interface XPost {
  id: string;
  account: string;      // e.g. "@claudeai"
  displayName: string;  // e.g. "claudeai"
  content: string;      // cleaned plain text
  url: string;          // x.com URL
  publishedAt: string;  // ISO 8601
}

export interface XFeedResult {
  posts: XPost[];
  ok: boolean;
  error?: string;
}
