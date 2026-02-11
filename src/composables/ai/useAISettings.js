import { ref, reactive, onMounted } from 'vue'
import { useSnackbar } from '../shared/useSnackbar'

const MODELS = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    icon: 'mdi-creation',
    description: '最高精度の汎用モデル。複雑な推論・分析に最適。',
    speed: 3,
    accuracy: 5,
    cost: 5,
  },
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    icon: 'mdi-robot-outline',
    description: '精度・速度・コストのバランスに優れたモデル。',
    speed: 4,
    accuracy: 4,
    cost: 3,
  },
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    icon: 'mdi-google',
    description: '高速応答と100万トークンの大コンテキストが強み。',
    speed: 5,
    accuracy: 4,
    cost: 3,
  },
  {
    id: 'llama-3.1-70b',
    name: 'Llama 3.1 70B',
    provider: 'ローカル',
    icon: 'mdi-server',
    description: '自社サーバー稼働。低コストでプライバシーを確保。',
    speed: 3,
    accuracy: 3,
    cost: 1,
  },
]

const PROMPT_PRESETS = [
  { label: '一般業務アシスタント', text: 'あなたは社内業務を支援するAIアシスタントです。丁寧で正確な回答を心がけ、社内ドキュメントに基づいた情報を提供してください。不明な点は素直に「分かりません」と回答してください。' },
  { label: '技術文書専門', text: 'あなたは技術文書の専門家です。仕様書・設計書・マニュアルの内容を正確に解釈し、技術的な質問に対して具体的かつ詳細な回答を提供してください。数値や規格は正確に引用してください。' },
  { label: 'カスタマーサポート', text: 'あなたはカスタマーサポート担当です。お客様の質問に対して、分かりやすく親切な言葉遣いで回答してください。専門用語は避け、具体的な手順を示してください。' },
  { label: 'コード生成特化', text: 'あなたはプログラミングの専門家です。コードの生成・レビュー・デバッグを行います。言語やフレームワークのベストプラクティスに従い、可読性が高く保守しやすいコードを提案してください。' },
]

const CHUNK_STRATEGIES = [
  { title: '固定長分割', value: 'fixed' },
  { title: '意味単位で分割', value: 'semantic' },
  { title: 'ハイブリッド', value: 'hybrid' },
]

const MAX_TOKENS_OPTIONS = [
  { label: '簡潔', value: 512 },
  { label: '標準', value: 2048 },
  { label: '詳細', value: 4096 },
]

const DEFAULT_SETTINGS = {
  selectedModel: 'claude-3.5-sonnet',
  systemPrompt: PROMPT_PRESETS[0].text,
  temperature: 0.7,
  maxTokens: 2048,
  topP: 0.9,
  searchCount: 3,
  minConfidence: 60,
  chunkStrategy: 'semantic',
  overlapRate: 10,
  showScoreInAnswer: true,
}

export function useAISettings() {
  const { showSuccess } = useSnackbar()

  // state
  const isLoading = ref(true)
  const activeTab = ref('model')
  const isAdvancedMode = ref(false)
  const selectedModel = ref(DEFAULT_SETTINGS.selectedModel)
  const systemPrompt = ref(DEFAULT_SETTINGS.systemPrompt)

  const params = reactive({
    temperature: DEFAULT_SETTINGS.temperature,
    maxTokens: DEFAULT_SETTINGS.maxTokens,
    topP: DEFAULT_SETTINGS.topP,
  })

  const rag = reactive({
    searchCount: DEFAULT_SETTINGS.searchCount,
    minConfidence: DEFAULT_SETTINGS.minConfidence,
    chunkStrategy: DEFAULT_SETTINGS.chunkStrategy,
    overlapRate: DEFAULT_SETTINGS.overlapRate,
    showScoreInAnswer: DEFAULT_SETTINGS.showScoreInAnswer,
  })

  // methods
  function fetchSettings() {
    isLoading.value = true
    setTimeout(() => {
      isLoading.value = false
    }, 800)
  }

  function saveSettings() {
    showSuccess('AI設定を保存しました')
  }

  function resetSettings() {
    selectedModel.value = DEFAULT_SETTINGS.selectedModel
    systemPrompt.value = DEFAULT_SETTINGS.systemPrompt
    params.temperature = DEFAULT_SETTINGS.temperature
    params.maxTokens = DEFAULT_SETTINGS.maxTokens
    params.topP = DEFAULT_SETTINGS.topP
    rag.searchCount = DEFAULT_SETTINGS.searchCount
    rag.minConfidence = DEFAULT_SETTINGS.minConfidence
    rag.chunkStrategy = DEFAULT_SETTINGS.chunkStrategy
    rag.overlapRate = DEFAULT_SETTINGS.overlapRate
    rag.showScoreInAnswer = DEFAULT_SETTINGS.showScoreInAnswer
    isAdvancedMode.value = false
    showSuccess('おすすめ設定に戻しました')
  }

  function applyPreset(presetText) {
    systemPrompt.value = presetText
  }

  // lifecycle
  onMounted(() => fetchSettings())

  return {
    isLoading,
    activeTab,
    isAdvancedMode,
    models: MODELS,
    promptPresets: PROMPT_PRESETS,
    chunkStrategies: CHUNK_STRATEGIES,
    maxTokensOptions: MAX_TOKENS_OPTIONS,
    selectedModel,
    systemPrompt,
    params,
    rag,
    fetchSettings,
    saveSettings,
    resetSettings,
    applyPreset,
  }
}
