# Shibukawa Lab — website prelaunch draft v0.3

**Shibukawa Lab** 公式サイトの公開前のAstroプロトタイプです。

- 主見出し: Wavefront Engineering Unit / 光波エンジニアリングユニット
- サブタイトル: Shibukawa Lab / 渋川研究室
- コンセプト: *Wavefront Engineering for Advanced Optical Imaging and Manipulation*
- 日本語 `/ja/` と英語 `/en/`、全7ページ
- デザイン: Scientific Editorial / Modern Minimal
- 配信: GitHub Pages、ビルド/公開: GitHub Actions
- **電話番号は一切記載していません。** 連絡先は大学のメールアドレスのみ。

## ローカル起動 (Node.jsが必要)

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:4321/en/` または `http://localhost:4321/ja/` を開いてください。

```bash
npm run build
npm run preview
```

> **確認状況（2026-12-23）:** 作成環境では npm レジストリへの接続が失敗したため、Astro本体のインストールと実ビルドは未実施です。コードは公式ドキュメントの構成を参考に作成しましたが、ローカルまたはGitHub Actionsで最初に `npm install && npm run build` の動作確認をしてください。GitHub Actions初回実行時に依存関係がインストールされます。`package-lock.json` は初回の `npm install` 後に作成・コミットしてください。

## GitHub Pagesへの公開

1. GitHubに新しいリポジトリ（例 `shibukawa-lab`）を作る。
2. このディレクトリのファイル（`.github` を含む）をリポジトリに登録し、`main` ブランチへpushする。
3. push時には `Validate prelaunch website` がビルド確認のみを行い、**サイトは公開されません**。
4. 内容確認とユーザーによる公開承認の後に `Settings → Pages → Source` を **GitHub Actions** に設定します。
5. `Actions → Publish approved website to GitHub Pages → Run workflow` を手動実行したときに限り公開します。

`astro.config.mjs` はGitHub Actionsに渡される `GITHUB_REPOSITORY` から基本パスを計算します。独自ドメインの場合は、`PUBLIC_SITE_URL` と `PUBLIC_SITE_BASE=/` で上書きできます。公式ガイド: https://docs.astro.build/en/guides/deploy/github/

## ファイルの編集場所

| 変更したい内容 | ファイル |
|---|---|
| 共通名称、日英表記、研究分野、メンバー、ニュース | `src/data/site.ts` |
| 原著論文、総説、招待講演、学会発表 | `src/data/publications.json` |
| トップページの構成 | `src/components/Home.astro` |
| 詳細6ページの構成 | `src/components/Inner.astro` |
| 共通ヘッダー/フッター | `src/layouts/Base.astro` |
| 全体のデザイン | `src/styles/global.css` |
| 画像差し替え | `public/visuals/` |

### 写真の更新

現在はオリジナルの**抽象SVG画像**を仮配置しています。研究成果の実験画像ではありません。`public/visuals/wavefront-abstract.svg` と `research-1.svg` ... `research-4.svg` を差し替えるか、該当する `img` の参照を更新します。

人物の写真は本人の公開同意が未確認のため**含めていません**。学生のフルネーム・ローマ字表記・最新学年、および前田先生の現時点での在籍状況は正式公開前に確認してください。Alumni欄は空データ想定で現時点では非表示です。

### Publications のデータ確認

`src/data/publications.json` は2026年版の業績Excelをもとにした暫定データです。2027年以降の講演と「発表予定」の記録は公開用データから除いています。**それ以外の全記録も、書誌情報と登壇者の確認後に正式公開**してください。全業績のオリジナル原簿はExcelです。

### Newsの元データ

2026年4月の研究室発足・3名加入、2024–2025年の以前のGoogle Sites公開ニュースの抜粋を使用しています。2026年以降の行事は適宜追加できます。記事本文を更新すると、トップページの最新ニュースも自動更新されます。

## 今後の改善候補

- メンバー情報・顔写真の公開承諾確認と正式名称への更新
- 論文DOI / 書誌情報の再確認、選定した代表論文の固定表示
- 研究画像の実写真への差し替え
- 受け入れ学生向け大学院入試の公式リンク追加
- Contactの建物画像/正しいキャンパス位置を表示
- GitHub Actionsでの自動ビルド検証と独自ドメインの検討

## 2026-12-23 prelaunch v0.2 の運用変更

細かな調整は公開前完成版の構成とビルド確認後にまとめて行います。GitHubへのpushではサイトを公開せず、ビルド検証のみ実施します。公開は承認後の手動操作に限定しました。詳しくは `PRELAUNCH.md` を参照してください。

## v0.3 デザイン・構成修正

- アイボリー系の紙面、繊細な境界線、書体の階層を揃えたScientific Editorialへ改善
- 見出しはWavefront Engineering Unit、サブタイトルはShibukawa Labを第一優先で表示（日本語版は正式な日本語名）
- タイポグラフィを14–64px前後のまとまったスケールに再設計（ラベル12–13pxを除く）
- OpportunitiesからJoin Shibukawa Lab・Research & Skillsを撤去。Lab Cultureを3テーマで詳述
- 研究分野の各説明末尾に繰り返していた所属文字列を削除
- 日英の固定ラベル、セクション見出し、フッター、研究室・所属表記を統一
- プレレビューも同じ修正方針で再生成。静的プレビューとAstro実ビルドは別々の検証対象です。
