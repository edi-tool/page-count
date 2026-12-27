# 進捗: ページ調整さん（page-count）

## 2026-12-27 デザイン改修（Apple HIG主軸の共通仕様）

- index.html の CSS のみを変更。機能・文言は不変。ライト／ダークは `prefers-color-scheme` 自動追従のみ（切替ボタンなし）、`prefers-reduced-motion` 対応は維持。
- 余白を4pxスケール、文字を11/13/15/17/20/28、角丸を8/12/16に統一。セマンティック変数 `--surface-muted`・`--muted` を追加（既存名は別名として維持）。
- 入力欄・選択欄を17px・輪郭2px・プレースホルダを `--muted` に、結果カード間12px・セクション間24px。フォーカス枠は2px、上部バーの現在地は省略せず折り返し。フッターリンクも44px。
- 検証: `npm test` 1ファイル11件通過、`npm run check` エラー0。390px／1280px×ライト／ダークを撮影し、横はみ出し・44px未満（ラベル除く）・4.5:1未満なしを確認。CI成否は未確認。

## 2026-12-12 キーボード操作

- ページ先頭のスキップリンクから主操作領域へ移動できるようにした。

## 2026-12-01 セッション（ページ数と紙厚の共有URL）

- 有効なページ数と紙厚を `?pages=160&thickness=0.09` の形式でアドレスバーに反映。共有URLから設定と結果を復元し、紙厚の指定がなければ標準の 0.11 mm を使用する。入力を消すと共有用のパラメーターも消える。
- `npm test` は11件通過、`npm run check` はエラー・警告0件。ローカルHTTPと Edge のヘッドレス実行で、URLからの復元・入力と紙厚変更によるURL更新・入力消去を確認。公開サイトへの反映は未実施。

## 2026-11-06 セッション（検索対策: ツールの説明節）

- Google の site: 検索と Search Console で、表記統一さん・文字数集計さん・黒板補正さん・図形作成さん・配色提案さんが未登録と判明。原因は、送信済みのサイトマップが旧 `/各ツール/sitemap.xml`（取得不可）だけで、ルートの `/sitemap.xml` が未送信だったこと（Search Console で送信し、旧3件を削除済み。ハブの progress.md 参照）。
- 本文が少なかったため、`</main>` と `<footer>` の間に「〇〇さんでできること・使い方・よくある質問」の節（`.et-about`）を追加。内容は README の機能・制限事項の範囲だけで書いた。CSS は「edi-tool 共通: ツールの説明」として末尾に追加。
- ユーザー指摘（末尾が長く美しくない）を受け、同日中に閉じた開閉パネル（`<details class="et-about">`、見出し「使い方・よくある質問」、幅 40rem）へ改めた。本文は HTML に残るので、Google は閉じた中身も評価の対象にする。
- 検証: `npm test`・`npm run check` 緑。Playwright（システムの Chrome）で PC 1280px／スマホ 375px・ダークの表示と横スクロールなしを確認。

## 2026-11-06 セッション（edi-tool 共通デザイン 2026-11-06 版の適用）

- edi-tool/.github の `DESIGN.md` 2026-11-06 版（案C「ソフト面×蛍光オレンジ」）に合わせて配色を置換した。背景 #f8f6f2 → #f5f5f7、アクセント #f28c06 → #ff6a00、文字用アクセントとフォーカス枠 #9a5200・#b35f00 → #c2410c、ダークは無彩の黒（#0b0b0c・#161618 ほか）に。
- 角丸の 6/10/14/20px を 8/12/16/24px に置き換えた（それ以外の値はそのまま）。
- 共通の上部バー（「edi-tool ＞ ツール名」、`.et-bar`）を追加し、旧 `.brand-link` を外した。見出しを左寄せ・太字（800）に。`--accent-soft` を淡オレンジから無彩の薄灰 #f0f0f3（ダーク #222225）に。
- PC 利用が中心のため、カードの最大幅を 450px → 640px、角丸を 16px に。
- 文字記号（⚠・✓・🔒・▼・↓・←・→・×）を、共通の線のアイコン（`data-icon` 属性と `.et-i`、CSS マスク）に置き換えた。
- 他社ブランドの分析資料だった `DESIGN.md` を、共通デザインの正本への案内に差し替えた。`ogp.png` を新しい配色に。
- ファビコンを共通の形（蛍光オレンジの角丸＋ツールの線アイコン）に。`favicon.svg`・`favicon.ico`（16/32/48）・`favicon.png`（192）・`apple-touch-icon.png`（180）を置き、`<head>` の指定を3行にそろえた（生成はハブの `scripts/ogp/favicon.js`）。
- ブックマーク名（`<title>`・`og:title`）を「短い用途｜ツール名」にそろえ、「ページ数計算｜ページ調整さん」にした。登録済みのブックマーク名は自動では変わらない。

## 2026-10-21 セッション（エージェント向け規則の一本化）

- `CLAUDE.md` と `AGENTS.md` に規則が別々に書かれ、内容がずれていた（Claude Code は `CLAUDE.md` があると `AGENTS.md` を自動では読まず、Codex は `CLAUDE.md` を読まない）。両方の規則を `AGENTS.md` に統合し、`CLAUDE.md` は `@AGENTS.md` の取り込みだけにした。
- org 共通の取り決めと検査は edi-tool/.github#1（`PRINCIPLES.md`・`templates/CLAUDE.template.md`・`tools/check-template-sync.mjs`）。

## 2026-09-24 セッション（SEO）

- `og:site_name`（edi-tool）を追加
- Search Console 確認ファイルを jekyll-sitemap の出力から除外（`_config.yml` の defaults）
- `<title>`・`og:title` をキーワード先頭（「{機能名} | {ツール名}」）に変更
- 構造化データを `@graph` 化: WebApplication に `url`・`operatingSystem`・`offers`（無料）・`isPartOf`/`publisher`（ハブの `#website`/`#organization`）を追加し、BreadcrumbList（edi-tool > ツール）を追加

## 2026-07-14 セッション

- **入力改善**: ページ数入力に `min="1" step="1" inputmode="numeric"` を追加
  （スマホで数字キーボード、負数・小数を抑止）。
- **デザイン統一**: `:root` に共通デザイントークンを導入し色を変数化。フォントを実効スタックへ。
  結果カードに薄いシャドウを追加。`:focus-visible`・`prefers-reduced-motion`・`theme-color` 追加。
- **SEO（重要修正）**: `_config.yml` に `url`/`baseurl` が欠落しており canonical・sitemap が
  壊れていたため追加。index.html に `canonical`・`robots`・`og:url`・`og:image`・`og:locale` を補完。

## 2026-09-24 セッション（UI/デザイン改善）

- 入力を `type="text" inputmode="numeric"` に変更。`type=number` では全角数字が入らず `normalizeNumber` が効いていなかった。
- 案A・案Bそれぞれに背幅を併記、増減の少ない案に「近い」バッジ。背幅計算は `spineWidth()` に関数化。
- 見出しを h1 に、ラベルを `<label for>` に、結果に `aria-live`。カードを上寄せに（結果表示時の跳ね防止）。
- **共通**: 見出しの上に「edi-tool」（ハブへのリンク）、フッターに「← edi-tool ツール一覧」を追加。`--text-sub` を #6b6b6b に濃くし、文字用アクセント `--accent-text: #b35f00` を追加（WCAG AA）。

## 2026-09-24 セッション（第2弾: OGP・改行）

- **OGP**: 共有カード用の `ogp.png`（1200×630、Noto Sans JP で生成）を追加し、`og:image` をファビコンから差し替え、`twitter:card` を `summary_large_image` に。
- **改行**: body の `word-break: break-all` を `normal` + `overflow-wrap: anywhere` に変更。和文は従来どおり1字単位で折り返し、英単語（License、Word 等）は途中で割らない。

## 関連

- 組織ハブ: https://edi-tool.github.io/ （`edi-tool/edi-tool.github.io` リポジトリ）
