import { ref, computed } from 'vue'

const DUMMY_CONVERSATION = [
  { speaker: 'customer', text: '先月の請求書について確認したいんですが。' },
  { speaker: 'operator', text: '承知いたしました。お客様番号をお教えいただけますか。' },
  { speaker: 'customer', text: 'はい、A-12345です。' },
  { speaker: 'operator', text: 'ありがとうございます。確認いたしますので少々お待ちください。' },
  { speaker: 'customer', text: 'はい、お願いします。' },
  { speaker: 'operator', text: 'お待たせいたしました。先月のご請求額は15,800円でございます。' },
  { speaker: 'customer', text: '先月より少し高くなっていると思うのですが、内訳を教えていただけますか。' },
  { speaker: 'operator', text: '基本料金が8,000円、オプションサービスが4,800円、通話料が3,000円となっております。' },
  { speaker: 'customer', text: 'オプションサービスというのは何ですか？' },
  { speaker: 'operator', text: 'クラウドストレージの追加容量プランでございます。先月15日にお申し込みいただいております。' },
  { speaker: 'customer', text: 'ああ、そうでしたか。わかりました。ありがとうございます。' },
  { speaker: 'operator', text: 'ほかにご不明な点はございますか。' },
  { speaker: 'customer', text: 'いえ、大丈夫です。ありがとうございました。' },
  { speaker: 'operator', text: 'お電話ありがとうございました。またのお問い合わせをお待ちしております。' },
]

const DUMMY_FILES = [
  {
    id: 1,
    name: 'meeting_recording_0401.mp3',
    size: '12.4 MB',
    date: '2026-02-10 14:30',
    status: 'completed',
    transcript: [
      { speaker: 'customer', text: '新しいプランへの移行について相談したいのですが。' },
      { speaker: 'operator', text: 'はい、現在のご利用状況を確認させていただきます。' },
      { speaker: 'customer', text: '月々の利用量が増えてきているので、上位プランが気になっています。' },
      { speaker: 'operator', text: 'プレミアムプランですと、現在の料金に2,000円追加で容量が3倍になります。' },
    ],
  },
  {
    id: 2,
    name: 'support_call_0402.wav',
    size: '24.1 MB',
    date: '2026-02-10 16:45',
    status: 'processing',
    transcript: [],
  },
  {
    id: 3,
    name: 'inquiry_0403.m4a',
    size: '8.7 MB',
    date: '2026-02-11 09:15',
    status: 'pending',
    transcript: [],
  },
  {
    id: 4,
    name: 'feedback_call_0404.webm',
    size: '15.3 MB',
    date: '2026-02-11 10:00',
    status: 'completed',
    transcript: [
      { speaker: 'customer', text: 'サービスの品質についてフィードバックがあります。' },
      { speaker: 'operator', text: 'ぜひお聞かせください。改善に活用させていただきます。' },
      { speaker: 'customer', text: '先日のサポート対応がとても丁寧で助かりました。' },
      { speaker: 'operator', text: 'ありがとうございます。担当者にも伝えさせていただきます。' },
    ],
  },
]

export function useTranscription() {
  const isRecording = ref(false)
  const isPaused = ref(false)
  const elapsedTime = ref(0)
  const transcriptLines = ref([])
  const uploadedFiles = ref(JSON.parse(JSON.stringify(DUMMY_FILES)))
  const selectedFileId = ref(null)

  let timerInterval = null
  let typingInterval = null
  let currentLineIndex = 0

  const selectedFileTranscript = computed(() => {
    if (!selectedFileId.value) return []
    const file = uploadedFiles.value.find(f => f.id === selectedFileId.value)
    return file?.transcript || []
  })

  const isTranscriptionComplete = computed(() => {
    return !isRecording.value && !isPaused.value && transcriptLines.value.length > 0
  })

  function startTimer() {
    timerInterval = setInterval(() => { elapsedTime.value++ }, 1000)
  }

  function startTyping() {
    typingInterval = setInterval(() => {
      if (currentLineIndex < DUMMY_CONVERSATION.length) {
        transcriptLines.value.push(DUMMY_CONVERSATION[currentLineIndex])
        currentLineIndex++
      } else {
        stopRecording()
      }
    }, 2000)
  }

  function clearTimers() {
    clearInterval(timerInterval)
    clearInterval(typingInterval)
    timerInterval = null
    typingInterval = null
  }

  function startRecording() {
    isRecording.value = true
    isPaused.value = false
    elapsedTime.value = 0
    transcriptLines.value = []
    currentLineIndex = 0
    startTimer()
    startTyping()
  }

  function stopRecording() {
    isRecording.value = false
    isPaused.value = false
    clearTimers()
  }

  function pauseRecording() {
    if (!isRecording.value) return
    isPaused.value = true
    isRecording.value = false
    clearTimers()
  }

  function resumeRecording() {
    if (!isPaused.value) return
    isPaused.value = false
    isRecording.value = true
    startTimer()
    startTyping()
  }

  function selectFile(fileId) {
    selectedFileId.value = selectedFileId.value === fileId ? null : fileId
  }

  function formatElapsedTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0')
    const s = String(seconds % 60).padStart(2, '0')
    return `${m}:${s}`
  }

  function cleanup() {
    clearTimers()
  }

  return {
    isRecording,
    isPaused,
    elapsedTime,
    transcriptLines,
    uploadedFiles,
    selectedFileId,
    selectedFileTranscript,
    isTranscriptionComplete,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    selectFile,
    formatElapsedTime,
    cleanup,
  }
}
