# CLAUDE.md

このファイルは、Claude Code (claude.ai/code) がこのリポジトリのコードを操作する際のガイダンスを提供します。

## プロジェクト概要

**Vuetify** は Vue 3 + Vuetify を使用したアプリケーションです。プロジェクトは初期セットアップ段階にあり、環境準備の計画は `Docs/plan.md` に記載されています。

## 環境セットアップ

### 前提条件
- Node.js LTS
- npm（またはお好みのパッケージマネージャ）
- PowerShell UTF-8 エンコーディング（Windows の場合は `chcp 65001`）

### 初期セットアップコマンド
```bash
# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev

# 本番環境用にビルド
npm run build

# コードをリント
npm run lint

# コードをフォーマット
npm run format
```

## 技術スタック

- **フロントエンドフレームワーク**: Vue 3
- **UIライブラリ**: Vuetify
- **ビルドツール**: Vite
- **テスト**: Vitest（予定）
- **リント**: ESLint（予定）
- **フォーマッター**: Prettier（予定）
- **Git コミット**: Conventional Commits + commitlint（予定）

## プロジェクト構造

```
VuetifyMock/
├── Docs/                 # ドキュメント・計画
├── src/                  # ソースコード（作成予定）
│   ├── components/       # Vue コンポーネント
│   ├── pages/           # ページコンポーネント
│   ├── App.vue          # ルートコンポーネント
│   └── main.js          # エントリーポイント
├── public/              # 静的アセット
├── package.json         # プロジェクト依存関係
├── vite.config.js       # Vite 設定
└── .env.example         # 環境変数テンプレート
```

## コーディング規約

**`Docs/coding-conventions.md` を必ず参照すること。** 主要ルール:

- **Composition API + `<script setup>`** のみ使用（Options API 禁止）
- ロジックは **composables** に集約、コンポーネントはUI特化
- **Vuetifyコンポーネントを最大限活用**（独自実装の重複禁止）
- カラーコード直書き禁止 → `plugins/vuetify.js` のテーマ変数を使う
- setup 構造順序: import → state → computed → methods → watch → lifecycle
- 肥大化基準: setup 150行 / template 200行を超えたら分割

## 開発ワークフロー

- Git コミットは **Conventional Commits** 形式に従う
- コード品質は **ESLint** と **Prettier** で管理
- コンポーネントは `src/components/` に作成
- ページレベルのコンポーネントは `src/pages/` に配置

## よく使うコマンド

| タスク | コマンド |
|--------|---------|
| 開発サーバー起動 | `npm run dev` |
| 本番ビルド | `npm run build` |
| コードリント | `npm run lint` |
| コードフォーマット | `npm run format` |
| ビルド時のプレビュー | `npm run preview` |
| テスト実行 | `npm run test`（利用可能な場合） |

## 環境変数

ローカル開発用に `.env.example` を `.env.local` にコピーしてください。`.env.local` を git にコミットしないでください。

## Git

- リポジトリは Node.js のデフォルト設定で `.gitignore` を使用
- コミットは Conventional Commits 形式に従う
- ブランチ戦略は初期開発段階で定義予定
