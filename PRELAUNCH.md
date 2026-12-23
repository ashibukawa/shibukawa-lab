# Shibukawa Lab — 公開前完成版に向けた進行方針（v0.2）

## この版で確定していること

- 研究室公式サイト「Shibukawa Lab」、英語サブタイトル「Wavefront Engineering Unit, Tokushima University」
- コンセプト「Wavefront Engineering for Advanced Optical Imaging and Manipulation」
- Scientific Editorial / Modern Minimal
- 英語 `/en/` と日本語 `/ja/`、各7ページ（合計14ページ）
- Home: 大きな科学的仮画像、Research / News / Publications / Peopleの概要、Opportunitiesへの誘導
- Research: 4分野、未発表部分は概要のみ、画像は差し替え可能な仮画像
- Publications: 提供された業績Excelに基づく暫定一覧（公開前に著者・DOI等を確認）
- People: 提供されたPPTに基づく暫定一覧、人物写真は同意確認まで掲載しない、Alumni欄はデータ構造のみ
- News: Google Sitesの既存記録と2026年4月の学生3名加入・研究室立ち上げ
- Opportunities: 学部4年、修士、博士、留学生・短期滞在、独立したLab Culture
- Contact: 研究室のメール、専任IPHF・併任pLED、光応用棟308室。**電話番号は掲載しない。**

## 「公開前完成版」の合格条件

1. AstroがNode.jsで正常にビルドされ、日英14ページが全て生成される
2. 日本語⇄英語、各ページの内部リンク、研究分野アンカー、ニュースアンカーが動作する
3. PC・スマートフォン表示、メニューボタン、文字のはみ出しを確認する
4. 仮画像を明示し、未発表研究の情報は概要以上公開しない
5. 公開に適さない個人情報や電話番号を含めない
6. 招待講演・論文の正式な書誌情報、新旧所属、学生の公開表記を最終確認する
7. 上記が整った段階で、デザインと内容の修正をまとめて検討する

## GitHub Actionsでの公開防止設定

- `.github/workflows/validate.yml`: mainへのpush / PRで **ビルド確認のみ**。公開はしない。
- `.github/workflows/deploy.yml`: GitHubのActions画面から**手動実行した時のみ**公開する。
- リポジトリをGitHubに作成・登録しただけで公開されない設計。
- GitHub Pagesの有効化・本番デプロイは、ユーザーによる明示的な承認後に行う。
- 本番公開URLはリポジトリが決まった時点で設定・検証する。

## ローカル実行

```bash
npm install
npm run build
npm run dev
```

インターネット接続できる開発PC/GitHub Actionsで `npm install` を実行する必要があります。 
現在の作成環境ではnpmレジストリへのネットワーク接続が遮断されており、**Astro本体のビルドは未検証**です。
`preview/`にはAstroビルドに依存しない独立の静的HTML確認版が入っています。

## 最終公開前の保留事項

- Astroの実ビルド / リンク検証
- 出版・講演・学会データの精査
- メンバーの最新情報と顔写真掲載同意
- 画像差し替えとデザインの一括レビュー
- GitHub Pagesの公開先設定・公開承認

## v0.3の更新

オフホワイト基調のScientific Editorialに調整し、主見出し・日英表記・Opportunities構成を変更しました。全ページの静的プレビュー内リンクと画像参照、主要なデスクトップ/モバイル幅での描画を確認。Astro実ビルドは依存パッケージ未取得のため未実施です。
