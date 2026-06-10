# AI用語辞典 — AI Glossary

Claude・AI関連の専門用語をわかりやすく解説する日本語辞典サイト。
初心者から上級者まで、入れ子式の解説で「わからない言葉をその場で」調べられます。

## ✨ 特長

- **321語以上を収録** — AI基礎・機械学習・LLM・プロンプト・生成AI・RAG/エージェント・評価・インフラ・AI安全・活用・主要モデル/企業の17カテゴリ
- **入れ子式の解説** — 解説文中の専門用語にホバー/タップでその場にポップアップ。リンクで詳細へ
- **全文検索** — 用語名・読み・説明・タグを横断。表記ゆれ・全角半角に対応(Fuse.js)
- **ふりがな表示** — 難しい漢字にワンタップでルビ(kuromoji.js)
- **用語関係グラフ** — 用語同士のつながりをネットワーク図で可視化(React Force Graph)
- **マイ単語帳 & フラッシュカード** — 気になる用語を保存して3Dめくりで反復学習
- **人気・急上昇ランキング**
- **修正提案フォーム** — コミュニティで品質を継続的に改善
- **ダークモード/ライトモード** ・ レスポンシブ ・ SEO(OGP・JSON-LD・sitemap)

## 🛠 技術スタック

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- TypeScript / Tailwind CSS v4
- Framer Motion ・ Fuse.js ・ react-force-graph-2d ・ kuromoji.js

## 🚀 開発

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 本番ビルド(全ページ静的生成)
```

環境変数は `.env.local.example` を参照（基本機能はキーなしで動作します）。

## 📂 用語データの追加

用語は `data/terms-*.ts`（カテゴリ別ファイル）に定義し、`data/terms-extra.ts` で集約しています。
新しい用語はカテゴリに対応するファイルに追記するだけで、一覧・検索・グラフ・ランキング・フラッシュカードすべてに自動反映されます。
解説文中で `[[slug]]` と書くと、その用語への内部リンク（ポップアップ＋グラフのエッジ）が生成されます。

## 📄 ライセンス

学習・参考目的で提供されています。

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)
