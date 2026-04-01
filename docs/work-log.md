# Work Log

## 2026-04-01 — Xで話題タブ追加

### 変更内容
- `lib/types/xpost.ts` — XPost・XFeedResult 型定義を追加
- `app/api/x-feed/route.ts` — twiiit.com RSS をサーバーサイドで取得・パースする API ルートを追加
- `lib/fetchXFeed.ts` — クライアントサイドの fetch ユーティリティ（5分キャッシュ付き）を追加
- `components/widgets/XFeedTab.tsx` — Xで話題タブのUIコンポーネントを追加
- `components/widgets/NewsWidget.tsx` — 「X」タブを追加し XFeedTab を組み込み

### 設計判断
- X公式API不使用。twiiit.com（Nitter互換）の RSS を利用
- CORS回避のため Next.js API ルート経由でサーバーサイド取得
- 外部XMLライブラリ不使用（正規表現ベースのシンプルなパーサー）
- Promise.allSettled で1フィードの失敗が全体に影響しないよう設計
- モジュールレベルキャッシュ（5分）でタブ切り替え時の再取得を抑制

### 対象アカウント
- @claudeai / @AnthropicAI / @claude_code / @bcherny

## 2026-04-01 — メモ機能改修

### 変更内容
- MemoWidget をオーケストレーターとして再設計
- MemoList・MemoListItem・MemoEditor コンポーネントを新規作成
- QuickMemoButton のメモ保存先を dashboard-memos に統一
