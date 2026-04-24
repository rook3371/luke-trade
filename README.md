# ルークトレード講座 LP

Next.js 14 + Tailwind CSS で作成したランディングページです。

## ローカル起動

```bash
npm install
npm run dev
```

→ http://localhost:3000 で確認

## Vercelで公開する手順

### 方法1：GitHub経由（推奨）

1. [github.com](https://github.com) でリポジトリを新規作成
2. このフォルダをプッシュ：
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/あなたのID/リポジトリ名.git
git push -u origin main
```
3. [vercel.com](https://vercel.com) にログイン → **Add New Project**
4. GitHubリポジトリを選択 → **Deploy** をクリック
5. 自動でビルド・デプロイ完了（約1〜2分）

### 方法2：Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

## カスタマイズポイント

- 申込みリンク：全ファイル内 `https://lin.ee/pHP0GSG` は公式LINEのURLです
- 募集期間テキスト：`Hero.tsx` `Pricing.tsx` `Apply.tsx` を検索して変更
- 受講料：`Pricing.tsx` と `Overview.tsx` を変更

## フォルダ構成

```
luke-trade/
├── app/
│   ├── components/     # 16個のセクションコンポーネント
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/             # 画像ファイル（受講生の声・概要・カリキュラム）
├── vercel.json         # Vercel設定
├── .gitignore
├── tailwind.config.js
├── next.config.js
└── package.json
```
