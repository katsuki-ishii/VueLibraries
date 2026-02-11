import { ref, computed, nextTick } from 'vue'
import { useSnackbar } from '../shared/useSnackbar'
import { useTypingAnimation } from './useTypingAnimation'

const DUMMY_RESPONSES = [
  {
    content: 'ご質問ありがとうございます。該当する情報を社内ドキュメントから検索しました。詳細は参照元をご確認ください。',
    references: [
      {
        document: '社内規定集_2026年版.pdf',
        page: 45,
        score: 91,
        documentContent: '第5章 勤務規定\n\n5.1 勤務時間\n標準勤務時間は1日8時間、週40時間とする。==フレックスタイム制度を導入している部署においては、コアタイム（10:00〜15:00）を除き、始業・終業時刻を従業員が決定できる。==\n\n5.2 休暇制度\n年次有給休暇は入社6ヶ月経過後に10日付与される。勤続年数に応じて最大20日まで増加する。==特別休暇として、慶弔休暇・リフレッシュ休暇（勤続5年ごとに5日）が別途付与される。==',
        retrievedAt: '2026-02-10 14:30',
      },
      {
        document: '業務マニュアル_総務部.pdf',
        page: 78,
        score: 83,
        documentContent: '第8章 備品管理\n\n8.1 申請手続き\n備品の購入申請は、所属部署の部長承認を経て総務部に提出する。==予算5万円以上の備品については、経理部の事前承認も必要となる。==\n\n8.2 在庫管理\n消耗品の在庫管理は各フロアの備品担当者が月次で実施する。在庫数が最低保有数を下回った場合、自動的に発注リクエストが生成される。',
        retrievedAt: '2026-02-10 14:30',
      },
    ],
  },
  {
    content: '関連する情報が見つかりました。複数のドキュメントに記載がありますので、参照元で詳細をご確認いただけます。不明点があれば追加でお尋ねください。',
    references: [
      {
        document: '技術仕様書_v4.2.pdf',
        page: 23,
        score: 96,
        documentContent: '第3章 システムアーキテクチャ\n\n3.1 全体構成\n本システムはマイクロサービスアーキテクチャを採用し、各サービスはKubernetes上にデプロイされる。==API Gatewayを介した通信により、サービス間の疎結合を実現している。==\n\n3.2 データフロー\nユーザーリクエストはロードバランサーを経由してAPI Gatewayに到達する。==認証・認可はOAuth 2.0 + JWTトークンにより処理され、各サービスは独立したデータストアを保持する。==',
        retrievedAt: '2026-02-10 14:31',
      },
      {
        document: '設計ガイドライン.pdf',
        page: 67,
        score: 88,
        documentContent: '第7章 命名規則\n\n7.1 変数名\nキャメルケースを基本とする。==ブール型変数にはis/has/canのプレフィックスを付与し、意図を明確にする。==定数はアッパースネークケースで定義する。\n\n7.2 関数名\n動詞から始める。取得系はget/fetch、更新系はupdate/set、削除系はdelete/removeを使用する。',
        retrievedAt: '2026-02-10 14:31',
      },
      {
        document: '品質管理基準.pdf',
        page: 12,
        score: 74,
        documentContent: '第2章 テスト基準\n\n2.1 カバレッジ要件\n==ユニットテストのカバレッジは80%以上を必須とする。==クリティカルパス（決済処理、認証フロー等）については100%を目標とする。\n\n2.2 レビュー基準\nすべてのプルリクエストは2名以上のレビュアー承認を必要とする。セキュリティ関連の変更には追加でセキュリティチームのレビューを受ける。',
        retrievedAt: '2026-02-10 14:31',
      },
    ],
  },
  {
    content: 'お問い合わせの件について、過去の事例と照らし合わせて回答いたします。同様のケースでは以下の対応が推奨されています。',
    references: [
      {
        document: '事例集_2025年度.pdf',
        page: 102,
        score: 89,
        documentContent: '事例47: 大規模システム移行プロジェクト\n\n概要\n==レガシーシステムからクラウドネイティブ環境への移行を18ヶ月で完遂。==段階的移行アプローチにより、サービス停止時間をゼロに抑えた。\n\n教訓\n==移行前のデータ整合性チェックに十分な期間を確保することが成功の鍵であった。==テスト環境での並行稼働期間を当初計画の2倍に延長したことで、本番移行時の問題を事前に検出できた。',
        retrievedAt: '2026-02-10 14:32',
      },
      {
        document: 'FAQ集_最新版.pdf',
        page: 34,
        score: 82,
        documentContent: 'Q: プロジェクト遅延が発生した場合の対応手順は？\n\nA: 以下のステップで対応する。\n==1. 遅延原因の特定と影響範囲の分析を48時間以内に実施する。==\n2. ステークホルダーへの報告書を作成し、リスケジュール案を提示する。\n3. 追加リソースの投入可否を検討する。\n==4. 週次進捗レビューの頻度を日次に変更し、遅延回復までモニタリングを強化する。==',
        retrievedAt: '2026-02-10 14:32',
      },
    ],
  },
]

export function useChat(scrollToBottom, sessionContext) {
  const { showSuccess } = useSnackbar()
  const { isAnimating, typingDisplayText, isReferencesVisible, stopTypingAnimation, startTypingAnimation } = useTypingAnimation()

  const { currentSessionId, updateMessageCount } = sessionContext

  // state
  const isLoading = ref(true)
  const isHistoryOpen = ref(false)
  const isTyping = ref(false)
  const userInput = ref('')

  // document viewer state
  const isDocumentViewerOpen = ref(false)
  const selectedDocuments = ref([])
  const selectedDocumentIndex = ref(0)

  const messagesData = ref({
    1: [
      {
        type: 'user',
        content: '製品XYZ-100の耐荷重について教えてください。',
        timestamp: '14:23',
      },
      {
        type: 'ai',
        content: '製品XYZ-100の最大耐荷重は500kgです。この値は安全率1.5を考慮した設計値となっており、実際の破壊荷重は750kg以上となります。使用環境が-10℃〜40℃の範囲であれば、この仕様値を保証できます。',
        timestamp: '14:23',
        feedback: null,
        references: [
          {
            document: '製品仕様書_XYZ-100_v2.3.pdf',
            page: 12,
            score: 95,
            documentContent: '第3章 構造強度\n\n3.1 耐荷重仕様\n==最大耐荷重は500kgとし、安全率1.5を考慮した設計値である。==実際の破壊荷重は750kg以上を保証する。\n\n3.2 使用環境条件\n==動作温度範囲: -10℃〜40℃==\n湿度範囲: 20%〜85%（結露なきこと）\n設置場所: 屋内使用を前提とする。屋外使用の場合は別途防水オプションが必要。',
            retrievedAt: '2026-02-10 14:32',
          },
          {
            document: '安全性試験レポート_2025Q4.pdf',
            page: 8,
            score: 87,
            documentContent: '4. 荷重試験結果\n\n4.1 静荷重試験\n試験体3台に対し、段階的に荷重を増加させた。==500kg荷重時のたわみは基準値2mm以内（実測: 1.3mm, 1.5mm, 1.2mm）。==\n\n4.2 繰返し荷重試験\n==300kg荷重で10万回の繰返し試験を実施。すべての試験体で亀裂・永久変形なし。==疲労限度に対して十分な余裕がある。',
            retrievedAt: '2026-02-10 14:32',
          },
          {
            document: '設計基準書_構造強度.pdf',
            page: 34,
            score: 72,
            documentContent: '6. 材料選定基準\n\n6.1 主要構造部材\n==主要構造部材にはSUS304ステンレス鋼を使用する。==降伏強度205MPa以上、引張強度520MPa以上のものを選定する。\n\n6.2 表面処理\n耐食性向上のため、電解研磨処理を施す。塩水噴霧試験500時間でさび発生なきことを品質基準とする。',
            retrievedAt: '2026-02-10 14:32',
          },
        ],
      },
      {
        type: 'user',
        content: '温度範囲外での使用はどうなりますか？',
        timestamp: '14:25',
      },
      {
        type: 'ai',
        content: '温度範囲外（-10℃未満、または40℃超過）での使用は推奨されません。低温環境では材料の脆性破壊リスクが高まり、高温環境では樹脂部品の変形や強度低下が発生する可能性があります。特殊環境での使用をご検討の場合は、別途ご相談ください。',
        timestamp: '14:25',
        feedback: null,
        references: [
          {
            document: '製品仕様書_XYZ-100_v2.3.pdf',
            page: 15,
            score: 92,
            documentContent: '第4章 環境条件\n\n4.1 温度範囲\n==推奨動作温度: -10℃〜40℃。この範囲外での使用は保証対象外となる。==\n\n4.2 低温環境でのリスク\n==-10℃未満では樹脂部品の脆性破壊リスクが増大する。==特にシール材の硬化により防水性能が低下する可能性がある。\n\n4.3 高温環境でのリスク\n==40℃超過では樹脂部品の変形・強度低下が発生する。==長時間の高温曝露は製品寿命を著しく短縮させる。',
            retrievedAt: '2026-02-10 14:33',
          },
          {
            document: '材料特性データシート.pdf',
            page: 3,
            score: 88,
            documentContent: '2. 物性値一覧\n\n2.1 SUS304 機械的性質\n==引張強度: 520MPa以上、降伏強度: 205MPa以上==\n伸び: 40%以上\n硬さ: HV 187以下\n\n2.2 温度依存性\n==低温域（-196℃〜0℃）: オーステナイト系のため脆性遷移なし。ただし組合せ部品に注意。==\n高温域: 500℃以上で酸化スケール発生。400℃以下での使用を推奨。',
            retrievedAt: '2026-02-10 14:33',
          },
        ],
      },
    ],
    2: [
      {
        type: 'user',
        content: '現場での保護具着用義務について確認したいです。',
        timestamp: '10:15',
      },
      {
        type: 'ai',
        content: '労働安全衛生規則第539条により、建設現場では以下の保護具着用が義務付けられています：\n1. ヘルメット（墜落・飛来落下の危険がある場所）\n2. 安全靴（重量物取扱作業時）\n3. 安全帯（高所作業時、2m以上）\n\n違反した場合、事業者には50万円以下の罰金が科せられる可能性があります。',
        timestamp: '10:16',
        feedback: null,
        references: [
          {
            document: '労働安全衛生規則_最新版.pdf',
            page: 142,
            score: 98,
            documentContent: '第539条 保護具の着用\n\n==事業者は、墜落のおそれのある場所において作業を行うときは、当該作業に従事する労働者に保護帽を着用させなければならない。==\n\n2. ==高さが2メートル以上の箇所で作業を行う場合は、安全帯（墜落制止用器具）の使用を義務付ける。==\n\n3. 重量物の取扱作業においては、安全靴の着用を義務付ける。\n\n罰則: ==本条に違反した事業者には、50万円以下の罰金が科せられることがある。==',
            retrievedAt: '2026-02-10 10:16',
          },
          {
            document: '現場安全マニュアル_v3.1.pdf',
            page: 22,
            score: 85,
            documentContent: '3. 保護具チェックリスト\n\n3.1 入場時確認事項\n==現場入場前に以下の保護具を確認すること: ヘルメット、安全靴、安全帯、保護メガネ（溶接作業時）。==\n\n3.2 点検頻度\n==ヘルメットは使用開始から3年で交換。==安全帯は1年ごとに法定点検を受けること。使用前には必ずベルト・フックの損傷を目視確認する。',
            retrievedAt: '2026-02-10 10:16',
          },
        ],
      },
    ],
    3: [
      {
        type: 'user',
        content: '新規プロジェクトの予算計画テンプレートはありますか？',
        timestamp: '16:40',
      },
      {
        type: 'ai',
        content: 'はい、プロジェクト予算計画テンプレートは以下の2種類をご用意しています：\n\n1. 簡易版（小規模プロジェクト向け）- 予算500万円以下\n2. 詳細版（大規模プロジェクト向け）- 予算500万円超\n\nどちらもExcel形式で、人件費・材料費・外注費・諸経費の各項目が含まれています。プロジェクト管理部に申請すれば取得可能です。',
        timestamp: '16:41',
        feedback: null,
        references: [
          {
            document: 'プロジェクト管理ガイドライン.pdf',
            page: 56,
            score: 94,
            documentContent: '第6章 予算計画\n\n6.1 テンプレート種類\n==プロジェクト予算計画テンプレートは2種類を用意している。==\n- 簡易版: 予算500万円以下の小規模プロジェクト向け\n- 詳細版: 予算500万円超の大規模プロジェクト向け\n\n6.2 記載項目\n==両テンプレートとも、人件費・材料費・外注費・諸経費の4区分で構成される。==詳細版では、さらにリスク予備費・マネジメント予備費の項目が追加される。',
            retrievedAt: '2026-02-10 16:41',
          },
          {
            document: '予算管理規程.pdf',
            page: 12,
            score: 79,
            documentContent: '第3条 予算承認フロー\n\n==予算500万円以下: 部長承認で執行可能。==\n==予算500万円超〜2000万円以下: 本部長承認が必要。==\n予算2000万円超: 取締役会の承認が必要。\n\n第4条 予算変更\n当初予算の10%を超える変更が生じた場合、再承認手続きを要する。',
            retrievedAt: '2026-02-10 16:41',
          },
        ],
      },
    ],
  })

  // computed
  const currentMessages = computed(() => messagesData.value[currentSessionId.value] || [])

  // methods
  async function sendMessage() {
    if (!userInput.value.trim() || isTyping.value || isAnimating.value) return

    const userMessage = {
      type: 'user',
      content: userInput.value.trim(),
      timestamp: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
    }

    if (!messagesData.value[currentSessionId.value]) {
      messagesData.value[currentSessionId.value] = []
    }
    messagesData.value[currentSessionId.value].push(userMessage)
    updateMessageCount(currentSessionId.value, messagesData.value[currentSessionId.value].length)

    userInput.value = ''
    isTyping.value = true

    await nextTick()
    scrollToBottom()

    const delay = Math.random() * 1000 + 1000
    setTimeout(() => {
      const randomResponse = DUMMY_RESPONSES[Math.floor(Math.random() * DUMMY_RESPONSES.length)]
      const aiMessage = {
        type: 'ai',
        content: randomResponse.content,
        timestamp: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
        references: randomResponse.references,
        feedback: null,
      }

      messagesData.value[currentSessionId.value].push(aiMessage)
      isTyping.value = false
      updateMessageCount(currentSessionId.value, messagesData.value[currentSessionId.value].length)

      startTypingAnimation(aiMessage.content, {
        onProgress: () => nextTick(() => scrollToBottom()),
        onComplete: () => nextTick(() => scrollToBottom()),
      })
    }, delay)
  }

  function addNewLine() {
    userInput.value += '\n'
  }

  function clearMessages() {
    messagesData.value[currentSessionId.value] = []
    updateMessageCount(currentSessionId.value, 0)
  }

  function loadSessionMessages(sessionId) {
    if (!messagesData.value[sessionId]) {
      messagesData.value[sessionId] = []
    }
    stopTypingAnimation()
    isTyping.value = false
  }

  function openDocumentViewer(documents, index = 0) {
    selectedDocuments.value = documents
    selectedDocumentIndex.value = index
    isDocumentViewerOpen.value = true
  }

  function closeDocumentViewer() {
    isDocumentViewerOpen.value = false
  }

  function submitFeedback(messageIndex, rating, comment, categories) {
    const messages = messagesData.value[currentSessionId.value]
    if (!messages || !messages[messageIndex]) return
    messages[messageIndex].feedback = { rating, comment, categories }
    showSuccess('フィードバックを送信しました')
  }

  function initializeChat() {
    setTimeout(() => {
      isLoading.value = false
      nextTick(() => scrollToBottom())
    }, 800)
  }

  function cleanup() {
    stopTypingAnimation()
  }

  return {
    isLoading,
    isHistoryOpen,
    isTyping,
    userInput,
    currentMessages,
    isAnimating,
    typingDisplayText,
    isReferencesVisible,
    isDocumentViewerOpen,
    selectedDocuments,
    selectedDocumentIndex,
    sendMessage,
    addNewLine,
    clearMessages,
    loadSessionMessages,
    openDocumentViewer,
    closeDocumentViewer,
    submitFeedback,
    initializeChat,
    cleanup,
  }
}
