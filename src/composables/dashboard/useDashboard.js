import { ref, onMounted } from 'vue'

const STATS = [
  {
    label: '総質問数',
    value: '1,247',
    icon: 'mdi-chat-processing',
    color: 'primary',
    trend: '↑ 12%',
  },
  {
    label: '回答精度',
    value: '94.2%',
    icon: 'mdi-check-circle',
    color: 'success',
    trend: '↑ 3.1%',
  },
  {
    label: '登録データ数',
    value: '356',
    icon: 'mdi-database',
    color: 'secondary',
    trend: '↑ 28件',
  },
  {
    label: 'アクティブユーザー',
    value: '28',
    icon: 'mdi-account-group',
    color: 'primary',
    trend: '↑ 5人',
  },
]

const ACTIVITIES = [
  { id: 1, text: '田中太郎が「製品仕様書_v2.3.pdf」をアップロードしました', time: '5分前', color: 'secondary' },
  { id: 2, text: 'AIが質問「製品XYZ-100の耐荷重」に回答しました', time: '12分前', color: 'primary' },
  { id: 3, text: '鈴木花子が新しいテナント「名古屋支店」を作成しました', time: '30分前', color: 'success' },
  { id: 4, text: '佐藤健一がユーザー「新入社員A」を招待しました', time: '1時間前', color: 'primary' },
  { id: 5, text: 'AIが質問「安全衛生規則」に回答しました', time: '2時間前', color: 'primary' },
  { id: 6, text: '山本裕子が「品質管理基準.pdf」をアップロードしました', time: '3時間前', color: 'secondary' },
]

const FEEDBACK_SUMMARY = {
  total: 384,
  positive: 312,
  negative: 72,
  satisfaction: 81,
}

const FEEDBACK_CATEGORIES = [
  { name: '回答が正確', count: 276, percentage: 72 },
  { name: '参照元が適切', count: 196, percentage: 51 },
  { name: 'わかりやすい', count: 173, percentage: 45 },
]

const RECENT_FEEDBACK = [
  { rating: 'positive', question: '有給休暇の申請方法を教えてください', timestamp: '10分前' },
  { rating: 'positive', question: '経費精算の締め日はいつですか？', timestamp: '25分前' },
  { rating: 'negative', question: 'VPN接続が不安定な場合の対処法は？', timestamp: '45分前' },
  { rating: 'positive', question: '新入社員研修の日程を確認したい', timestamp: '1時間前' },
  { rating: 'positive', question: 'プロジェクト管理ツールの使い方', timestamp: '2時間前' },
]

export function useDashboard() {
  // state
  const isLoading = ref(true)
  const stats = ref([])
  const activities = ref([])
  const feedbackSummary = ref({})
  const feedbackCategories = ref([])
  const recentFeedback = ref([])

  // methods
  function fetchDashboardData() {
    isLoading.value = true
    setTimeout(() => {
      stats.value = STATS
      activities.value = ACTIVITIES
      feedbackSummary.value = FEEDBACK_SUMMARY
      feedbackCategories.value = FEEDBACK_CATEGORIES
      recentFeedback.value = RECENT_FEEDBACK
      isLoading.value = false
    }, 800)
  }

  // lifecycle
  onMounted(() => fetchDashboardData())

  return {
    isLoading,
    stats,
    activities,
    feedbackSummary,
    feedbackCategories,
    recentFeedback,
    fetchDashboardData,
  }
}
