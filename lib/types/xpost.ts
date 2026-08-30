export interface XPost {
  id: string;
  account: string;      // e.g. "@claudeai"
  displayName: string;  // e.g. "claudeai"
  content: string;      // cleaned plain text
  url: string;          // x.com URL
  publishedAt: string;  // ISO 8601
}

export type XFeedErrorCode =
  | 'NETWORK_ERROR'
  | 'ALL_FEEDS_FAILED'
  | 'HTTP_ERROR'
  | 'UNKNOWN_ERROR';

export interface XFeedResult {
  posts: XPost[];
  ok: boolean;
  /** エラーコード（失敗時のみ） */
  error?: XFeedErrorCode | string;
  /** 一部のフィードのみ取得できた場合 true */
  partial?: boolean;
}
