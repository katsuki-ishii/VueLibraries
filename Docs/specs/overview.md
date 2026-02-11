# Vuetify — アプリケーション概要

## 目的

RAG型社内AI業務アプリのフロントエンドモック。
バックエンドなし。全データはインメモリのモックデータ。
UIプロトタイピングとデザイン検証が目的。

## 技術スタック

| レイヤー | 技術 | バージョン |
|----------|------|-----------|
| フレームワーク | Vue 3 (Composition API, `<script setup>`) | 3.5 |
| UIライブラリ | Vuetify 3 (Material Design 3) | 3.11 |
| ビルド | Vite | 6 |
| ルーティング | Vue Router | 4 |
| アイコン | Material Design Icons | 7 |
| フォント | Inter (Google Fonts 400/500/600/700) | — |

## カラーテーマ: Indigo x Cyan

| 用途 | Light | Dark |
|------|-------|------|
| Primary | `#4F46E5` | `#818CF8` |
| Secondary | `#06B6D4` | `#22D3EE` |
| Background | `#F1F5F9` | `#0F172A` |
| Surface | `#FFFFFF` | `#1E293B` |
| Sidebar | `#1E1B4B` | `#0F172A` |
| Success | `#10B981` | `#34D399` |
| Warning | `#F59E0B` | `#FBBF24` |
| Error | `#EF4444` | `#F87171` |

## デザイン基準

詳細は `Docs/coding-conventions.md` セクション16 参照。

| 項目 | 値 |
|------|-----|
| カード | elevation:0, border, rounded-lg (12px) |
| ボタン | rounded-lg (8px), hover: translateY(-1px) + shadow |
| チップ | rounded-xl (16px) |
| 余白 | 8px グリッド (8/16/24/32/48) |
| シャドウ (subtle) | `0 2px 8px rgba(0,0,0,0.08)` |
| シャドウ (elevated) | `0 8px 24px rgba(0,0,0,0.12)` |
| シャドウ (modal) | `0 24px 48px rgba(0,0,0,0.16)` |
| ステータス色 | success=緑, warning=黄, error=赤, info=cyan |
| トランジション | 200ms ease |

## 画面構成

| # | 画面 | パス | ファイル |
|---|------|------|---------|
| 1 | ログイン | `/login` | LoginPage.vue |
| 2 | ダッシュボード | `/dashboard` | DashboardPage.vue |
| 3 | チャット | `/chat` | ChatPage.vue |
| 4 | テナント管理 | `/tenants` | TenantPage.vue |
| 5 | データ編集 | `/data` | DataPage.vue |
| 6 | ユーザー管理 | `/users` | UserPage.vue |

デフォルトルート: `/` → `/dashboard` にリダイレクト

## ディレクトリ構成

```
src/
├── App.vue                    # レイアウト (サイドバー + AppBar + RouterView)
├── main.js                    # エントリポイント
├── plugins/vuetify.js         # テーマ + コンポーネントdefaults
├── router/index.js            # ルート定義
├── pages/                     # 画面コンポーネント
├── components/common/         # 共通コンポーネント
├── composables/shared/        # 共通composable
└── services/http/             # HTTPクライアント (モックスタブ)
```

## 共通仕様へのリンク

- [共通機能](./common-features.md) — ダークモード、通知、スケルトン等
- [レイアウト](./layout.md) — サイドバー、AppBar、ページ遷移
- 各画面仕様 → `Docs/specs/screens/` 配下
