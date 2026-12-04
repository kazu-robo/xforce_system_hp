# X Force 営業用ホームページ

中小企業向けオーダーメイドシステム開発「X Force」の営業用サイトです。
Astro で作成し、GitHub Pages で公開します。要件定義書（`docs/`）は社内資料のため、このリポジトリには含めていません。

- 公開URL（予定）：https://kazu-robo.github.io/xforce_system_hp/

## 開発

Node.js 22.23 以上（推奨 24）が必要です。

```bash
npm install
npm run dev      # http://localhost:4321/xforce_system_hp/ で確認
npm run build    # dist/ に静的ファイルを出力
npm run preview  # ビルド結果を確認
```

## 公開（GitHub Pages）

1. GitHub に `kazu-robo/xforce_system_hp`（Public）を作成して push する
2. リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする
3. 以降は `main` ブランチに push するたびに自動で公開されます（`.github/workflows/deploy.yml`）

## よくある更新作業

| やりたいこと | 編集するファイル |
|---|---|
| 料金・実績の数字を変える | `src/data/site.ts` の `numbers` |
| 会社概要を埋める | `src/data/site.ts` の `company` |
| お問い合わせフォームを有効にする | `src/data/site.ts` の `contact.formEndpoint` に送信先URLを入れる |
| Google Analytics を入れる | `src/data/site.ts` の `gaId` に測定ID（G-XXXX）を入れる |
| YouTube動画を追加する | `src/data/content.ts` の `videos` に `{ id: '動画ID', title: 'タイトル' }` を追加 |
| 導入事例を追加・編集する | `src/data/cases.ts`（1件追加で `/cases/<slug>/` が自動生成） |
| 担当者情報を変える | `src/data/content.ts` の `staff`、写真は `src/components/sections/Staff.astro` |
| FAQ・お悩み・サービス例の文言 | `src/data/content.ts` |

## 独自ドメインに切り替えるとき

1. `astro.config.mjs` の `site` を独自ドメイン（例：`https://xforce.co.jp`）に、`base` を `'/'` に変更
2. `public/CNAME` にドメイン名を1行で書く
3. DNS を設定し、GitHub の Settings → Pages で Custom domain を設定

## ロゴ

- 現在は受領したロゴ画像（`src/assets/brand/logo-original.webp`）から、背景を抜いた透過版・ファビコン・OGP画像を
  `node scripts/build-brand-assets.mjs` で生成しています。
- 正式なロゴデータ（SVG / 透過PNG）を受け取ったら、`src/assets/brand/logo.png`・`logo-mark.png` と
  `public/` の各画像を差し替えてください。
