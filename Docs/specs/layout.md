# レイアウト仕様 (App.vue)

## 構成

```
┌─────────────────────────────────────┐
│  AppBar                             │
│  [≡] Vuetify        [🌓]       │
├──────────┬──────────────────────────┤
│          │                          │
│ Sidebar  │  <RouterView>            │
│ (Drawer) │  (各画面コンテンツ)       │
│          │                          │
└──────────┴──────────────────────────┘
```

## AppBar

- タイトル: "Vuetify" (font-weight: semibold)
- 左端: ハンバーガーメニュー (mdi-menu) → サイドバー開閉 ※対応中
- 右端: ダークモードトグル (太陽/月アイコン)
- スタイル: ~~グラデーション~~ → クリーンなミニマルデザインに変更中

## サイドバー (v-navigation-drawer)

- ログイン画面では非表示 (`v-if="route.path !== '/login'"`)
- テーマ: dark
- 背景: sidebar色 (`#1E1B4B` / dark: `#0F172A`)
- 開閉: ~~permanent~~ → v-model トグルに変更中

### ナビゲーション項目 (カテゴリ分け)

v-list-subheader でセクション見出しを表示。

**単独**
| タイトル | アイコン | パス |
|---------|---------|------|
| ダッシュボード | mdi-view-dashboard | /dashboard |

**AI機能**
| タイトル | アイコン | パス |
|---------|---------|------|
| チャット | mdi-chat | /chat |
| データ編集 | mdi-database-edit | /data |
| AI設定 | mdi-brain | /ai-settings |

**音声機能**
| タイトル | アイコン | パス |
|---------|---------|------|
| 文字起こし | mdi-microphone | /transcription |
| 音声分析 | mdi-chart-bar | /voice-analysis |
| 分析設定 | mdi-cog-outline | /voice-settings |

**管理**
| タイトル | アイコン | パス |
|---------|---------|------|
| テナント管理 | mdi-domain | /tenants |
| ユーザー管理 | mdi-account-multiple | /users |

**下部固定**
| タイトル | アイコン | パス |
|---------|---------|------|
| 設定 | mdi-cog | /settings |

### アクティブ状態

- 左ボーダー: 3px solid primary色
- 背景: `rgba(79, 70, 229, 0.08)`
- ホバー: `rgba(79, 70, 229, 0.12)`
