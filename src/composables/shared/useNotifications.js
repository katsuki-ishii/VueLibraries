import { ref, computed } from 'vue'

// グローバル共有状態（シングルトン）
const notifications = ref([
  {
    id: 1,
    type: 'success',
    title: 'データ取り込み完了',
    message: '「2024年度_売上報告.xlsx」のインデックス生成が完了しました。',
    time: '2分前',
    read: false,
  },
  {
    id: 2,
    type: 'info',
    title: '新しいチャットメッセージ',
    message: '田中さんがRAGチャットで新しい質問を投稿しました。',
    time: '8分前',
    read: false,
  },
  {
    id: 3,
    type: 'warning',
    title: 'ストレージ使用量',
    message: 'テナント「東京支社」のストレージ使用量が80%を超えました。',
    time: '15分前',
    read: false,
  },
  {
    id: 4,
    type: 'success',
    title: 'ユーザー追加完了',
    message: '佐藤花子さんが「大阪支社」テナントに追加されました。',
    time: '32分前',
    read: false,
  },
  {
    id: 5,
    type: 'error',
    title: 'PDF変換エラー',
    message: '「契約書_v3.pdf」の処理中にエラーが発生しました。再試行してください。',
    time: '1時間前',
    read: true,
  },
  {
    id: 6,
    type: 'info',
    title: 'システムアップデート',
    message: 'バージョン2.4.0がリリースされました。新機能をご確認ください。',
    time: '2時間前',
    read: true,
  },
  {
    id: 7,
    type: 'success',
    title: 'バックアップ完了',
    message: '定期バックアップが正常に完了しました。',
    time: '3時間前',
    read: true,
  },
  {
    id: 8,
    type: 'warning',
    title: 'APIレート制限',
    message: '外部API呼び出しがレート制限に近づいています。',
    time: '5時間前',
    read: true,
  },
  {
    id: 9,
    type: 'info',
    title: 'テナント設定変更',
    message: '「名古屋支社」のアクセス権限設定が更新されました。',
    time: '昨日',
    read: true,
  },
  {
    id: 10,
    type: 'success',
    title: 'レポート生成完了',
    message: '月次利用統計レポートが生成されました。ダウンロード可能です。',
    time: '昨日',
    read: true,
  },
])

const isNotificationDrawerOpen = ref(false)

const unreadCount = computed(() => {
  return notifications.value.filter((n) => !n.read).length
})

export function useNotifications() {
  function markAsRead(id) {
    const notification = notifications.value.find((n) => n.id === id)
    if (notification) {
      notification.read = true
    }
  }

  function markAllAsRead() {
    notifications.value.forEach((n) => {
      n.read = true
    })
  }

  function openDrawer() {
    isNotificationDrawerOpen.value = true
  }

  function closeDrawer() {
    isNotificationDrawerOpen.value = false
  }

  return {
    notifications,
    unreadCount,
    isNotificationDrawerOpen,
    markAsRead,
    markAllAsRead,
    openDrawer,
    closeDrawer,
  }
}
