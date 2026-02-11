# AI回答フィードバック機能

**配置:** チャット画面(ChatMessageBubble.vue) + ダッシュボード(DashboardPage.vue)に集約
**独立画面:** なし（ダッシュボード内セクション）

## 概要

チャット画面のAI回答にユーザーが👍👎で品質フィードバックを送り、
ダッシュボードで管理者が集計・確認できる。

## チャット画面側のUI (ChatMessageBubble.vue)

### フィードバックボタン
- AI回答バブルの下部（タイムスタンプの横）に配置
- 👍 (mdi-thumb-up-outline) と 👎 (mdi-thumb-down-outline) の2ボタン
- クリック済み: アイコンがfilledに変化 + primary/error色
- 未評価時: opacity低め、ホバーで浮き上がる
- 一度評価したら再送信不可

### コメントダイアログ
- 👍👎クリック後に v-dialog 表示（任意入力、スキップ可）
- v-textarea (3行) + 「スキップ」「送信」ボタン
- カテゴリ選択 (v-chip-group):
  - ポジティブ: 「回答が正確」「参照元が適切」「わかりやすい」
  - ネガティブ: 「回答が不正確」「参照元が不適切」「情報が古い」
- 送信時: showSuccess('フィードバックを送信しました')

## ダッシュボード集約セクション (DashboardPage.vue)

既存の統計カード・アクティビティの下に追加:

### フィードバックサマリ (v-card 内)
- 満足度: v-progress-circular (%, success色)
- 👍数 / 👎数 の横並び表示
- カテゴリ別分析: v-chip + v-progress-linear (上位2〜3カテゴリ)
- 直近フィードバック5件: v-list (👍👎アイコン + 質問抜粋 + 日時)

## 技術仕様

- useChat.js にフィードバック state + submitFeedback メソッド追加
- useDashboard.js にフィードバックダミーデータ追加
