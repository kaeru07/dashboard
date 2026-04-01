# Next Steps

## 優先度：高

### ニュース実APIへの接続
- 一般・テックニュースを実際のRSSやAPIに切り替える
- 候補: NHK RSS / Zenn RSS / Hacker News API

### X RSS の安定性向上
- 複数のNitterインスタンスをフォールバック先として設定
- 取得失敗時にリトライボタンを表示

## 優先度：中

### メモ機能の拡充
- 検索機能（タイトル・本文）
- ピン留め機能
- タグ追加

### 株価の実データ接続
- Alpha Vantage または Yahoo Finance API へ接続

## 優先度：低

### テスト基盤の整備
- Jest + React Testing Library のセットアップ
- RSS変換ロジックのユニットテスト
- fetchXFeed フォールバックのテスト

### PWA対応
- manifest.json の追加
- Service Worker でオフラインキャッシュ
