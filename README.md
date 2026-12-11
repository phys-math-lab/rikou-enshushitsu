# 理工 期末演習室

- `index.html` はサイトのトップページです。
- `catalog.js` は各単元に表示する教材リンクの一覧です。
- `materials/` に教材のHTMLや画像を置きます。

教材を追加するには、HTMLを `materials/` に置き、`catalog.js` の一覧に { unit: "E1とE2", title: "E2演習ドリル", path: "materials/e2-drill.html" } を追加します。unit は画面上の単元名に合わせます。教材が別ファイルを参照する場合は相対パスを保ちます。

公開する場合は、このフォルダの中身をGitHubリポジトリのルートに置き、GitHub Pagesの公開元を main ブランチの /(root) に設定します。
