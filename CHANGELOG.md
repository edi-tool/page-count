# Changelog

このプロジェクトの主な変更を記録します。形式は [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/)、
バージョンは [Semantic Versioning](https://semver.org/lang/ja/) に従います。
1.x 以前の履歴は、この CHANGELOG を作成した時点で Git の履歴からまとめ直したものです。

## [Unreleased]

### Changed

- デザイン改修: 余白・文字・角丸を共通スケールに統一し、タップ領域44px以上・コントラスト4.5:1以上・フォーカス枠2pxに。機能は不変

## [1.3.0] - 2026-09-25

### Added

- テスト（`npm test`）と HTML 静的チェック（`npm run check`）、GitHub Actions の CI
- README に使い方・データの扱い・制限事項・関連ツール・画面例を追記

### Changed

- 開発用ファイル（CLAUDE.md・DESIGN.md・progress.md・tests など）を GitHub Pages の公開ビルドから除外

## [1.2.0] - 2026-09-25

### Added

- 提案ページ数ごとの背幅と「近い」表示
- 共有用 OGP 画像

### Changed

- SEO：タイトルをキーワード先頭に、構造化データを拡充、og:site_name を追加
- 英単語の途中改行を解消

## [1.1.0] - 2026-04-16

### Added

- 全角数字の入力に対応、無効な入力のエラーメッセージ

## [1.0.0] - 2026-04-13

- 初回公開：16・8 ページ刻みのページ数提案と背幅の概算
