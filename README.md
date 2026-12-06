# Keiyo-Bay.dev

Nuxt・Tailwind CSS・Nuxt Content を使った地域コミュニティのサイトです。

## 開発

Node.js 26.13.1 で動作確認。依存関係は npm ci、開発サーバーは npm run dev で起動します。npm run generate で .output/public に静的サイトを生成します。

## 参加先の設定

.env.example を .env にコピーし、connpass のグループURLとDiscordの招待URLを設定してから生成します。空欄の参加先は「準備中」と表示します。

## お知らせを書く

content/news/ に記事ごとの Markdown ファイルを追加します。ファイル名が /news/ 以下のURLになります。先頭のフロントマターには title と、引用符で囲んだ YYYY-MM-DD 形式の date を指定します。welcome.md が記入例です。公開日の降順でトップに最大5件、一覧に全件が表示されます。記事の追加・編集後は再生成してください。
