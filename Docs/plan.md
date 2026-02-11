# Vuetify — WBS 進捗管理

## Phase 0: 環境準備

- [x] **プロジェクト準備**
  - [x] Git 初期化 + .gitignore / .editorconfig 設置
  - [x] Node.js LTS 確認
  - [x] package.json 初期化 (npm)
  - [x] README 叩き台
- [x] **開発環境構築**
  - [x] Vite + Vue3 プロジェクト生成
  - [x] Vuetify 3 + Vue Router 4 導入
  - [x] MDI アイコンフォント導入
  - [x] npm run dev 起動確認
  - [x] npm run build 確認

## Phase 1: 基盤構築

- [x] **cmd_001: 5画面モック作成**
  - [x] プロジェクト初期構築 (Vite + Vue3 + Vuetify3 + Router)
  - [x] vuetify.js テーマ設定
  - [x] サイドバー型レイアウト (App.vue)
  - [x] LoginPage.vue — フォーム認証モック
  - [x] ChatPage.vue — RAGチャットUI
  - [x] TenantPage.vue — テナント一覧・作成
  - [x] DataPage.vue — ファイルアップロード・手動入力
  - [x] UserPage.vue — ユーザー一覧・招待

## Phase 2: デザイン刷新

- [x] **cmd_002: デザイントレンド全面反映**
  - [x] coding-conventions.md にデザインガイド追加 (セクション16)
  - [x] context/vuetify.md にトレンド要点追記
  - [x] vuetify.js テーマ刷新 (Indigo×Cyan + defaults設定)
  - [x] App.vue レイアウト刷新 (サイドバー色・アクティブナビ・Interフォント)
  - [x] LoginPage.vue モダン化 (角丸カード・ボタンスタイル)
  - [x] ChatPage.vue デザイン刷新 (バブル・入力エリア・旧カラー除去)
  - [x] DataPage.vue デザイン刷新 (チップ色統一・テーブル・アップロードゾーン)
  - [x] TenantPage.vue + UserPage.vue デザイン刷新 (hover・チップ・ダイアログ)

## Phase 3: UXリッチ化

- [x] **cmd_003: UXリッチ化**
  - [x] ダークモード (darkTheme定義 + AppBarトグル)
  - [x] ページ遷移フェードアニメーション
  - [x] ChatPage タイピングアニメーション (50ms/文字 + 点滅カーソル)
  - [x] スケルトンローダー (Dashboard/Tenant/Data/User, 800ms)
  - [x] useSnackbar composable 作成
  - [x] トースト通知統合 (Data/Tenant/User 3画面)

## Phase 4: コード品質改善

- [x] **cmd_006: コーディング規約違反修正**
  - [x] 006a: ChatPage composables分離 (useChat.js等)
  - [x] 006b: DataPage composables分離 (useFileUpload.js, useDataList.js等)
  - [x] 006c: TenantPage + UserPage composables分離 (useTenant.js, useUser.js)
  - [x] 006d: カラー直書き置換 + LoginPage composable + boolean命名修正
  - [x] 006e: ディレクトリ構造整備 (components/, services/http/)

## Phase 5: 機能拡充

- [x] **cmd_004: ダッシュボード + コマンドパレット**
  - [x] DashboardPage.vue 新規作成 (統計カード・アクティビティ・クイックアクション)
  - [x] ルーター更新 (/ → /dashboard リダイレクト)
  - [x] CommandPalette.vue 作成 (Ctrl+K, 検索フィルタ, キーボード操作)
  - [x] App.vue にコマンドパレット統合

- [x] **cmd_005: 設定画面 + レスポンシブ対応**
  - [x] SettingsPage.vue 新規作成 (プロフィール/通知/テーマ/言語タブ)
  - [x] ルーター + サイドバーにギアアイコン追加
  - [x] レスポンシブ: サイドバー → ハンバーガーメニュー (mobile-breakpoint=960)
  - [x] 各画面のグリッド cols/sm/md/lg 調整
  - [x] ChatPage モバイル対応 (サイドパネル制御)

- [x] **cmd_007: チャット画面UX改善**
  - [x] 007a: 入力エリアデザイン刷新 (フローティング入力バー、ChatGPT/Claude風)
  - [x] 007b: 参照元ドキュメントビューア (右スライドイン v-navigation-drawer)

- [x] **cmd_008: AI機能設定画面**
  - [x] 008a: AISettingsPage.vue 新規作成 (v-tabs 4セクション)
    - [x] モデル選択 (GPT-4o / Claude / Gemini / ローカルLLM カード選択)
    - [x] システムプロンプト (v-textarea + プリセットテンプレート v-chip-group)
    - [x] パラメータ (回答の創造性 / 回答の長さ / top-p v-slider)
    - [x] RAG設定 (検索件数 / 信頼度閾値 / チャンク戦略)
  - [x] 008b: ルーター + サイドバー「AI機能」グループに追加

- [ ] **cmd_009: AI回答フィードバック機能**
  - [ ] 009a: チャット画面にフィードバックUI追加 (👍👎ボタン + コメントダイアログ)
  - [ ] 009b: ダッシュボードにフィードバック集約セクション追加 (満足度 + カテゴリ分析 + 直近一覧)

- [x] **cmd_010: 音声機能**
  - [x] 010a: TranscriptionPage.vue 新規作成 (リアルタイム文字起こし + 音声取り込み v-tabs)
  - [x] 010b: VoiceAnalysisPage.vue 新規作成 (AI分析: 要約・感情・キーワード・アクションアイテム)
  - [x] 010c: ルーター + サイドバー「音声機能」グループ新設

- [x] **cmd_011: 音声分析画面をSV向け検索ワークベンチに全面改修**
  - [x] 011a: 検索・フィルタパネル + 結果サマリ + 通話一覧テーブル(展開行) + ダミー32件

- [x] **cmd_012: 通話分析詳細ページ + ネクストアクション提案**
  - [x] 012a: CallDetailPage.vue (会話フロー・感情詳細・コンプライアンス・品質スコア・ネクストアクション3カテゴリ)
  - [x] 012b: ルーター (/voice-analysis/:id) + 一覧テーブルからのリンク

- [x] **cmd_013: 音声分析設定画面**
  - [x] 013a: VoiceSettingsPage.vue (評価基準・アラート閾値・コンプライアンスルール・ネクストアクションテンプレート)
  - [x] 013b: ルーター + サイドバー「音声機能」グループに追加

## 緊急対応

- [x] App.vue: サイドバー開閉トグル (permanent → v-model + ハンバーガーボタン)
- [x] App.vue: ヘッダーグラデーション廃止 → ミニマルデザインに変更

## バックログ — Vuetifyショーケース

- [x] **通知センター** — v-menu + v-badge + v-list (AppBarベルアイコン、未読バッジ)
- [ ] **削除確認ダイアログ** — v-dialog のバリエーション (確認/警告/情報)
- [ ] **テーブル高度機能** — v-data-table のソート・フィルタ・グループ化・展開行
- [ ] **プロフィール画面** — v-avatar + v-form + v-file-input (アバターアップロード)
- [ ] **ステッパーフォーム** — v-stepper でウィザード形式のデータ登録
- [ ] **日付ピッカー統合** — v-date-picker でアクティビティの期間フィルタ
- [ ] **ツリービュー** — v-treeview でナレッジベースのフォルダ階層表示
- [ ] **カルーセル** — v-carousel でダッシュボードのお知らせスライド
- [ ] **ボトムシート** — v-bottom-sheet でモバイル時のアクションメニュー
- [ ] **スピードダイヤル** — v-speed-dial (FAB) で画面右下のクイックアクション
- [ ] **仮想スクロール** — v-virtual-scroll でチャット履歴の大量メッセージ表示
- [ ] **チャット: ファイル添付** — v-file-input + v-chip でファイル付きメッセージ
- [ ] **ドラッグ&ドロップ並び替え** — v-list + sortable でナビ項目やデータ順序変更
- [ ] **カラーピッカー** — v-color-picker で設定画面のテーマカスタマイズ
