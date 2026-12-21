# Baseline Lab (GitHub Pages版)

Chrome・Edge・Firefox・Safariの新機能を、実際にブラウザで試せるインタラクティブデモとソースコードで学べるカタログ。

- 掲載範囲: 2023年1月〜2026年12月の安定版リリース（185リリース / 187機能）
- SSG: `node build.js` で `dist/` に実在のHTMLを生成します（`/features/<id>/`、`/releases/<browser>-<version>/`）。
- お気に入り・履歴はIndexedDBに保存（この端末・ブラウザのみ、サーバー同期なし）。JSONの書き出し／読み込みもできます。
- 共有ボタンはWeb Share APIを使い、未対応時はURLを含めてコピーします。
- UIアイコン: Lucide（ISC License）／ブラウザロゴ: Simple Icons（CC0 1.0）
- デプロイ: `.github/workflows/deploy.yml` がpush時にビルドしてGitHub Pagesへデプロイします。
  ※ このリポジトリは非公開のため、Pagesの有効化はまだ行っていません。有効化するまでは公開されません。
- 内容の出典: 各ブラウザの公式リリースノート。公式リリースノートの変更点（notes）は省略せず掲載しています。
