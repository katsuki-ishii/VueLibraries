# Vuetify コーディング規約

> 基準ドキュメントをVuetify 3プロジェクト向けに調整したもの。

## 1. 基本原則

- ロジックはすべて composables に集約する。
- コンポーネントは UI とイベント配線に特化させる。
- setup は長くなりすぎないようにし、肥大化した部分は composables へ移動する。
- Options API の構造（data、methods など）は残さない。
- 関数・変数は用途が一読で分かる命名にする。

## 2. ディレクトリ構造

Vuetify の画面フロー（ログイン→チャット/データ編集/テナント管理/ユーザー管理）に合わせ、ページ単位で UI を閉じつつ、ロジック・API・状態を機能別にそろえる。

### 推奨構造

```
src/
  assets/                   # 画像・フォント等
  components/
    common/                 # 再利用 UI（ボタン、フォーム部品、モーダル等）
    layout/                 # AppShell, Sidebar, AppBar
  composables/              # ロジック（状態・副作用・計算）
    auth/
    chat/
    data/
    tenant/
    user/
    shared/
  services/                 # API 呼び出し専用レイヤー（将来のバックエンド接続用）
    http/
    authService.js
    chatService.js
    dataService.js
    tenantService.js
    userService.js
  stores/                   # 画面横断で共有する state（Pinia）
    authStore.js
    uiStore.js              # トースト/ダイアログ等のUI状態
  router/
    index.js                # ルーター初期化・ガード
    routes.js               # ルート定義（/login /chat /data /tenants /users）
  plugins/
    vuetify.js              # Vuetify初期化・カスタムテーマ設定
  pages/                    # 画面単位のコンテナ
    LoginPage.vue
    ChatPage.vue
    DataPage.vue
    TenantPage.vue
    UserPage.vue
  App.vue
  main.js
```

### この構造を推奨する理由

- 認証→チャット画面のガード実装を `router/` に閉じ込め、ビューと分離できる。
- チャット・データ編集・テナント管理など機能別に composables・services・stores を並べ、責務を追いやすい。
- ページ固有 UI は pages 配下に閉じ、再利用部品は components/common へ昇格させる流れが明確。
- services と stores の階層を合わせることで API と状態の対応を把握しやすい。
- plugins を分離して Vuetify テーマ設定の配置を固定できる。

## 3. Vuetify固有の方針

### スタイリング

- **Vuetifyコンポーネントを最大限活用する**。独自CSSは最小限に。
- レイアウトはVuetifyのグリッドシステム（`v-container`, `v-row`, `v-col`）を使う。
- 余白・色はVuetifyユーティリティクラス（`ma-4`, `pa-2`, `text-primary`等）を優先。
- カスタムCSSが必要な場合は `<style scoped>` を使用し、グローバルCSSは避ける。
- カスタムCSSクラス名は kebab-case。

### テーマ

- カスタムテーマは `src/plugins/vuetify.js` に集約する。
- カラーコードの直書き禁止。テーマ変数（`primary`, `secondary` 等）を使う。
- テーマカラー:
  | 変数 | コード | 用途 |
  |------|--------|------|
  | primary | #4F46E5 | メインカラー（ボタン、アクティブ要素、リンク） |
  | secondary | #06B6D4 | アクセント（ハイライト、CTA、バッジ） |
  | accent | #818CF8 | 補助アクセント（ホバー、選択状態、アイコン） |
  | background | #F1F5F9 | ページ背景 |
  | surface | #FFFFFF | カード、ダイアログ背景 |
  | sidebar | #1E1B4B | サイドバー背景（ダークインディゴ） |
  | error | #EF4444 | エラー |
  | success | #10B981 | 成功 |
  | warning | #F59E0B | 警告 |
- サイドバー: 背景 `#1E1B4B`（ダークインディゴ）、テキスト白、アクティブ項目は `primary` で強調
- グラデーション: 必要に応じて `primary → secondary`（#4F46E5 → #06B6D4）を使ってよい

### コンポーネント利用

- Vuetifyが提供するコンポーネントがある場合、独自実装はしない。
- props/slots を活用し、Vuetifyコンポーネントのカスタマイズは公式APIに従う。
- `v-data-table`, `v-dialog`, `v-form` 等の複合コンポーネントは、テンプレートが長くなりやすいため、適宜子コンポーネントに分割する。

## 4. composables の設計方針

- composables は必ず関数として定義し、必要な値・関数のみ返す。
- UI や DOM に依存するコードは含めない。
- サービス（API 呼び出し）を内部で使用してもよいが、state 管理は composable 側で行う。
- 必要であれば機能別フォルダで整理する。

### composable の例

```js
// src/composables/user/useUser.js
import { ref, computed } from 'vue'
import { getUser, updateUser as updateUserApi } from '@/services/userService'

export function useUser() {
  const user = ref(null)
  const isLoading = ref(false)

  async function loadUser() {
    isLoading.value = true
    try {
      user.value = await getUser()
    } finally {
      isLoading.value = false
    }
  }

  async function updateUser(payload) {
    await updateUserApi(payload)
    user.value = payload
  }

  const fullName = computed(() => {
    if (!user.value) return ''
    return `${user.value.first} ${user.value.last}`
  })

  return { user, isLoading, fullName, loadUser, updateUser }
}
```

## 5. services の設計方針

- services は API 呼び出し専用にする。
- HTTP クライアント設定は src/services/http/ に集約する。
- 返り値の整形以上のロジックは composables へ寄せる。
- **モック段階**: services はダミーデータを返す関数として実装。将来のAPI接続時に差し替え可能な構造にする。

### service の例（モック）

```js
// src/services/userService.js
const MOCK_USERS = [
  { id: 1, name: '山田太郎', email: 'yamada@example.com', role: 'admin' },
  // ...
]

export function getUsers() {
  return Promise.resolve([...MOCK_USERS])
}

export function updateUser(payload) {
  return Promise.resolve(payload)
}
```

## 6. Pinia ストアの方針

- 画面を跨いで必要な state を保持することを基本とする。
- **同一画面内の複数コンポーネント間で状態共有が必要で、props 受け渡しが複雑になる場合は Pinia を使用してよい**。
- composables はローカルな機能単位の状態保持に使う。
- store へ入れる state は「共有したい理由」が明確であることを条件とする。

### Pinia を使うべきケース

- 画面を跨いで使うユーザー情報や設定値。
- 同一画面内で複数コンポーネント間にまたがる状態を共有する必要があり、props バケツリレーが煩雑になる場合。
- 複雑な UI 状態（タブ、フィルター、選択状態など）を複数コンポーネントで扱う場合。

### Pinia を使わない方がよいケース

- 単一コンポーネント内で完結する状態。
- 一時的な UI 状態（モーダル開閉、ローカルな検索キーワードなど）。
- composables で簡単に共有できる程度の軽い状態。

## 7. 命名規則

### 基本ルール

- **コンポーネント名**: PascalCase、複数単語を使用（例: `HeaderBar.vue`, `AppShell.vue`）
- **ページ名**: `XxxPage.vue` 形式（例: `ChatPage.vue`, `LoginPage.vue`）
- **変数・関数名**: camelCase（例: `userName`, `loadUser`, `handleClick`）
- **定数名**: `UPPER_SNAKE_CASE`（再代入されない定数のみ）
- **boolean 変数**: `is`, `has`, `should`, `can` プレフィックス（例: `isModalOpen`, `hasPermission`）
- **配列**: 複数形の名詞を使用（例: `users`, `items`, `tenants`）

### 特殊な命名

- **Composables**: `use` プレフィックス（例: `useUser`, `useAuth`）
- **Pinia ストア**: `useXxxStore` 形式（例: `useUserStore = defineStore('user', ...)`）
- **サービスファイル**: `xxxService.js` 形式、関数は動詞で始める（例: `getUser`, `updateUser`）
- **イベントハンドラ**: `handle` プレフィックス（例: `handleClick`, `handleSubmit`）
- **Props**: camelCase、名詞または形容詞（例: `userName`, `isVisible`）
- **Emits**: camelCase、動詞または動詞句（例: `update`, `save`, `close`）

## 8. コンポーネントの設計

- 再利用可能な UI 部品は components/common に配置する。
- layout 系（AppBar、Sidebar）は components/layout に分離する。
- 特定ページに属する UI 部品は該当ページの近くに置く。
- コンポーネントにはビジネスロジックを入れず composables から取得する。

### コンポーネント例（Vuetify版）

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useUser } from '@/composables/user/useUser'

const { user, loadUser, updateUser } = useUser()
const isDialogOpen = ref(false)

function handleSave() {
  updateUser(user.value)
  isDialogOpen.value = false
}

onMounted(loadUser)
</script>

<template>
  <v-container>
    <v-card>
      <v-card-title>{{ user?.name }}</v-card-title>
      <v-card-actions>
        <v-btn color="primary" @click="isDialogOpen = true">編集</v-btn>
      </v-card-actions>
    </v-card>

    <v-dialog v-model="isDialogOpen" max-width="500">
      <EditUserDialog :user="user" @save="handleSave" @close="isDialogOpen = false" />
    </v-dialog>
  </v-container>
</template>
```

## 9. setup の構造

以下の順番を統一的に採用する。

1. import
2. state（ref, reactive）
3. computed
4. methods（関数）
5. watch
6. lifecycle hooks

## 10. watch と computed の方針

### computed

- 値の導出専用。副作用を入れない。
- テンプレート内で複数回参照される値は computed に置き換える。

### watch

- 副作用が必要な場合にのみ使う。
- 可能であればイベント伝播や明示的な関数呼び出しで代替する。

#### watch を使うべきケース

- ルートパラメータやクエリパラメータの変更を監視する場合。
- フォームバリデーションの非同期処理。

#### watch を使わない方がよいケース

- ユーザーアクションに直接反応する処理（イベントハンドラで対応）。
- 親コンポーネントからの props 変更（computed で対応可能な場合）。

## 11. ref と reactive の使い分け

### 基本原則

- 単一値（文字列、数値、真偽値など）は ref を使う。
- 複数プロパティで1つの意味を成す"まとまり"は reactive を使う（フォーム入力等）。
- composables の返り値は ref を基本とする。
- API の生データは ref に入れて、加工は computed で行う。

```js
// reactive を使うケース: フォーム
const form = reactive({
  name: '',
  email: '',
  role: 'user',
})

// ref を使うケース: 単一値
const isLoading = ref(false)
const users = ref([])
```

### 注意

- 深いネストが必要な場合は reactive を避ける。
- reactive を返す場合は構造が固定されていることが前提。

## 12. props / emits

- defineProps / defineEmits を用いる。
- props のデフォルト値は必要に応じて親で明示する。
- emits は UI の動作を表す名前にする（save, close など）。

## 13. ディレクティブの方針

### v-if と v-show の使い分け

- **v-if**: 切り替え頻度が低い要素。
- **v-show**: 切り替え頻度が高い要素（タブ、メニューなど）。

### v-for

- **key 属性は必須**。一意で安定した値を使用（インデックスは避ける）。
- `in` を推奨（Vue公式に準拠）。

### 省略記法

- `v-bind` → `:`、`v-on` → `@` を推奨。

### ディレクティブの順序

1. `v-if` / `v-show` / `v-for`
2. `:` （属性バインディング）
3. `v-model`
4. `@` （イベントハンドラ）

### v-html

- XSS のリスクがあるため、信頼できるソースからのみ使用。可能な限り避ける。

## 14. pages の方針

- ページの読み込みや画面遷移に関する最小限の処理だけを書く。
- ロジックは composables へ逃がす。
- 不要な再レンダリングを避けるため state をストアに過剰に置かない。

## 15. 肥大化判断基準

### コンポーネント / ページ

- setup が **150行** を超えたら分割を検討。
- 関数が **10個** を超えたら責務過多。
- template が **200行** を超えたら部分コンポーネント化。
- props が **8個** 以上ならコンポーネント分割を検討。

### composables

- **200行** を超えたらロジック分割を検討。
- return する変数や関数が **11個** 以上なら責務を分割。
- watch が **3つ** 以上ならロジックが集中しすぎている可能性。

### stores（Pinia）

- state が **10項目** 以上なら store の責務過多。
- actions が **10個** 以上なら composables に移すことを検討。
- 単一画面でしか使わない state は composables 側に移動。

## 16. デザイントレンドガイド（2025-2026）

Linear / Vercel / Notion 等のモダンSaaSを参考にした視覚デザイン基準。

### フォント

- **Inter**（Google Fonts）をプロジェクトフォントとする
- 見出し: weight 600-700、本文: weight 400-500
- フォントスタック: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### シャドウ階層

3段階のシャドウで奥行きを表現する。Vuetifyの `elevation` ではなく、カスタムシャドウで統一感を出す。

| レベル | 用途 | 値 |
|--------|------|-----|
| subtle | カード、入力欄 | `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)` |
| elevated | ホバー状態、ドロップダウン | `0 4px 16px rgba(0,0,0,0.08)` |
| modal | ダイアログ、オーバーレイ | `0 24px 48px rgba(0,0,0,0.16)` |

### border-radius

| 要素 | 値 | Vuetify `rounded` |
|------|-----|---------------------|
| カード | 12px | `rounded="lg"` |
| ボタン | 8px | `rounded="lg"` |
| チップ | 16px | `rounded="xl"` |
| 入力欄 | 8px | `rounded="lg"` |
| ダイアログ | 16px | `rounded="xl"` |
| アバター | 50% | `rounded="circle"` |

### 8px スペーシンググリッド

余白は **8の倍数** で統一。Vuetifyのスペーシングユーティリティ (`ma-2` = 8px, `pa-4` = 16px 等) に準拠。

| トークン | 値 | 用途 |
|----------|-----|------|
| xs | 4px | アイコンとテキストの間 |
| sm | 8px | リスト項目間、チップ間 |
| md | 16px | カード内パディング、フォーム項目間 |
| lg | 24px | セクション間（カード内） |
| xl | 32px | ページ上部余白、主要セクション間 |
| 2xl | 48px | ページセクション間（大） |

### マイクロインタラクション

- **ボタンhover**: `transform: translateY(-1px)` + shadow を subtle→elevated に変化
- **カードhover**: shadow を subtle→elevated、`transition: all 0.2s ease`
- **ナビアクティブ**: 左ボーダー 3px primary + 背景 `rgba(79,70,229,0.08)`
- **トランジション時間**: 150-200ms（速すぎず遅すぎず）
- **イージング**: `ease` または `cubic-bezier(0.4, 0, 0.2, 1)`

### ステータスカラーセマンティクス

ステータス表示は全画面で統一する。

| 状態 | テーマ変数 | 用途例 |
|------|-----------|--------|
| 成功/有効/完了 | `success` (#10B981) | テナント有効、処理完了チップ |
| 警告/処理中 | `warning` (#F59E0B) | 処理中チップ、注意表示 |
| エラー/無効 | `error` (#EF4444) | テナント無効、エラーチップ |
| 情報 | `secondary` (#06B6D4) | 情報バッジ、ヒント |

### グラデーション

- AppBarやログインボタンなどのアクセントに使用可
- 方向: `135deg`（左上→右下）
- 値: `linear-gradient(135deg, #4F46E5, #06B6D4)`
- テキストグラデーションは使わない（業務アプリでは過剰）

## 17. レビュー観点

- setup の構成順序は守られているか。
- ロジックが composables へ適切に分離されているか。
- 命名規則が遵守されているか。
- Vuetifyコンポーネントを適切に活用しているか（独自実装の重複がないか）。
- テーマカラーの直書きがないか（`plugins/vuetify.js` のテーマ変数を使っているか）。
- services が API 呼び出し専用として保たれているか。
- pages が肥大化していないか。
- stores に余計なロジックが入っていないか。
