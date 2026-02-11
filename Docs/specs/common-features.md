# 共通機能仕様

## ダークモード

- AppBarのトグルボタンで切替 (太陽/月アイコン)
- Vuetify の `useTheme()` で `customTheme` ↔ `darkTheme` を切替
- 全画面・全コンポーネントに自動適用

## トースト通知 (useSnackbar)

共通composable `src/composables/shared/useSnackbar.js` で管理。

| メソッド | 色 | タイムアウト | 用途 |
|----------|-----|-----------|------|
| `showSuccess(msg)` | success (緑) | 3000ms | 正常完了 |
| `showError(msg)` | error (赤) | 5000ms | エラー |
| `showWarning(msg)` | warning (黄) | 4000ms | 警告・削除 |
| `showInfo(msg)` | info (cyan) | 3000ms | 情報 |

表示位置: 画面右下 (`location="bottom end"`)

### 使用箇所

| 画面 | タイミング | メソッド | メッセージ |
|------|-----------|---------|-----------|
| Dashboard | クイックアクション押下 | showSuccess | (アクション名) |
| Chat | — | — | (未使用) |
| Tenant | テナント作成 | showSuccess | テナントを作成しました |
| Tenant | テナント切替 | showInfo | テナントを切り替えました |
| Data | ファイルアップロード完了 | showSuccess | ファイルをアップロードしました |
| Data | 手動データ登録 | showSuccess | データを登録しました |
| Data | データ削除 | showWarning | データを削除しました |
| User | ユーザー招待 | showSuccess | 招待メールを送信しました |
| User | ユーザー削除 | showWarning | ユーザーを削除しました |

## スケルトンローダー

- 対象: Dashboard, Tenant, Data, User の4画面
- `onMounted` で `isLoading = ref(true)` → `setTimeout(800ms)` → `false`
- ローディング中: `v-skeleton-loader` を表示
- 完了後: `v-fade-transition` で実コンテンツ表示

| 画面 | スケルトンtype |
|------|---------------|
| Dashboard | card (×4) + list |
| Tenant | table |
| Data | card + table |
| User | table |

## ページ遷移アニメーション

- `<Transition name="fade" mode="out-in">` で RouterView をラップ
- opacity 0→1、duration 200ms ease

## コマンドパレット (Ctrl+K)

- `src/components/common/CommandPalette.vue` として作成済み
- 現状 App.vue に未統合 (cmd_004で対応予定)
- 機能: 検索入力 → 画面一覧フィルタ → Enter/クリックで遷移
- キーボード: ↑↓選択、Enter遷移、Esc閉じ
