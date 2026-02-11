import { ref, reactive, computed } from 'vue'
import { useSnackbar } from '../shared/useSnackbar'

const DEFAULT_CRITERIA = [
  { name: '応対マナー', weight: 25, description: '挨拶、敬語使用、声のトーン' },
  { name: '問題解決力', weight: 30, description: '適切な解決策の提案、対応の迅速さ' },
  { name: '説明の明確さ', weight: 25, description: '分かりやすい言葉遣い、論理的な説明' },
  { name: '共感力', weight: 20, description: '顧客感情への配慮、適切な相づち' },
]

const DEFAULT_REQUIRED_PHRASES = [
  { text: 'お電話ありがとうございます', isEnabled: true },
  { text: 'お客様番号を確認させていただきます', isEnabled: true },
  { text: '個人情報の取扱いについてご同意いただけますか', isEnabled: true },
  { text: '他にご不明な点はございますか', isEnabled: true },
  { text: '担当の〇〇が承りました', isEnabled: true },
]

const DEFAULT_PROHIBITED_PHRASES = [
  { text: 'わかりません', action: 'warning' },
  { text: 'できません', action: 'warning' },
  { text: '知りません', action: 'warning' },
]

const DEFAULT_TEMPLATES = {
  '請求・料金': [
    { name: '請求書の再送付手配', deadline: 'next_day', priority: 'medium' },
    { name: '料金プラン変更申請書の送付', deadline: 'same_day', priority: 'high' },
    { name: '次回請求時のフォローアップ架電', deadline: '1_week', priority: 'low' },
  ],
  '苦情・クレーム': [
    { name: '上長への報告書作成', deadline: 'same_day', priority: 'high' },
    { name: 'お詫び品/クーポンの手配', deadline: 'next_day', priority: 'high' },
    { name: '改善策の社内共有', deadline: '3_days', priority: 'medium' },
  ],
  '技術サポート': [
    { name: '技術部門へのエスカレーション', deadline: 'same_day', priority: 'high' },
    { name: '代替手段の案内メール送付', deadline: 'next_day', priority: 'medium' },
  ],
  '契約変更': [
    { name: '変更申請書の送付', deadline: 'same_day', priority: 'high' },
    { name: '変更完了の確認架電', deadline: '3_days', priority: 'medium' },
  ],
  '一般問い合わせ': [
    { name: 'FAQ更新の提案', deadline: '1_week', priority: 'low' },
  ],
}

export const DETECTION_ACTIONS = [
  { title: '警告のみ', value: 'warning' },
  { title: 'スコア減点', value: 'deduction' },
  { title: 'エスカレーション', value: 'escalation' },
]

export const DEADLINE_OPTIONS = [
  { title: '当日', value: 'same_day' },
  { title: '翌営業日', value: 'next_day' },
  { title: '3営業日', value: '3_days' },
  { title: '1週間', value: '1_week' },
]

export const PRIORITY_OPTIONS = [
  { title: '高', value: 'high' },
  { title: '中', value: 'medium' },
  { title: '低', value: 'low' },
]

const PREVIEW_COUNTS = { sentiment: 12, quality: 8, duration: 5 }

export function useVoiceSettings() {
  const { showSuccess } = useSnackbar()

  // state
  const activeTab = ref('criteria')
  const evaluationCriteria = ref(JSON.parse(JSON.stringify(DEFAULT_CRITERIA)))
  const thresholds = reactive({ sentiment: 40, quality: 2.5, duration: 20, isIncludeInReport: true })
  const requiredPhrases = ref(JSON.parse(JSON.stringify(DEFAULT_REQUIRED_PHRASES)))
  const prohibitedPhrases = ref(JSON.parse(JSON.stringify(DEFAULT_PROHIBITED_PHRASES)))
  const actionTemplates = reactive(JSON.parse(JSON.stringify(DEFAULT_TEMPLATES)))
  const isAutoSuggestEnabled = ref(true)

  // computed
  const totalWeight = computed(() => evaluationCriteria.value.reduce((sum, c) => sum + c.weight, 0))
  const isWeightValid = computed(() => totalWeight.value === 100)

  // methods — criteria
  function addCriteria() {
    evaluationCriteria.value.push({ name: '', weight: 0, description: '' })
  }

  function removeCriteria(index) {
    evaluationCriteria.value.splice(index, 1)
  }

  function resetCriteria() {
    evaluationCriteria.value = JSON.parse(JSON.stringify(DEFAULT_CRITERIA))
  }

  // methods — phrases
  function addRequiredPhrase(text) {
    if (!text.trim()) return
    requiredPhrases.value.push({ text: text.trim(), isEnabled: true })
  }

  function removeRequiredPhrase(index) {
    requiredPhrases.value.splice(index, 1)
  }

  function addProhibitedPhrase(text) {
    if (!text.trim()) return
    prohibitedPhrases.value.push({ text: text.trim(), action: 'warning' })
  }

  function removeProhibitedPhrase(index) {
    prohibitedPhrases.value.splice(index, 1)
  }

  // methods — templates
  function addTemplate(category) {
    actionTemplates[category].push({ name: '', deadline: 'next_day', priority: 'medium' })
  }

  function removeTemplate(category, index) {
    actionTemplates[category].splice(index, 1)
  }

  // methods — settings
  function saveSettings() {
    showSuccess('設定を保存しました')
  }

  function resetSettings() {
    evaluationCriteria.value = JSON.parse(JSON.stringify(DEFAULT_CRITERIA))
    Object.assign(thresholds, { sentiment: 40, quality: 2.5, duration: 20, isIncludeInReport: true })
    requiredPhrases.value = JSON.parse(JSON.stringify(DEFAULT_REQUIRED_PHRASES))
    prohibitedPhrases.value = JSON.parse(JSON.stringify(DEFAULT_PROHIBITED_PHRASES))
    Object.keys(DEFAULT_TEMPLATES).forEach(k => { actionTemplates[k] = JSON.parse(JSON.stringify(DEFAULT_TEMPLATES[k])) })
    isAutoSuggestEnabled.value = true
    showSuccess('設定をリセットしました')
  }

  return {
    activeTab,
    evaluationCriteria,
    thresholds,
    requiredPhrases,
    prohibitedPhrases,
    actionTemplates,
    isAutoSuggestEnabled,
    totalWeight,
    isWeightValid,
    previewCounts: PREVIEW_COUNTS,
    addCriteria,
    removeCriteria,
    resetCriteria,
    addRequiredPhrase,
    removeRequiredPhrase,
    addProhibitedPhrase,
    removeProhibitedPhrase,
    addTemplate,
    removeTemplate,
    saveSettings,
    resetSettings,
  }
}
