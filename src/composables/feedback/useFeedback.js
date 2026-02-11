import { ref, computed } from 'vue'

const DUMMY_FEEDBACK_DATA = [
  { id: 1, datetime: '2026-02-11 09:15', user: '田中太郎', question: '有給休暇の申請方法を教えてください', answer: '有給休暇の申請は、社内ポータルの「勤怠管理」メニューから行います。\n\n1. 勤怠管理 > 休暇申請をクリック\n2. 休暇種別で「有給休暇」を選択\n3. 取得日と理由を入力\n4. 上長承認後に確定されます\n\n残日数は同画面で確認できます。', rating: 'positive', categories: ['回答が正確', 'わかりやすい'], comment: 'ステップが分かりやすくて助かりました。' },
  { id: 2, datetime: '2026-02-11 08:42', user: '佐藤花子', question: '経費精算の締め日はいつですか？', answer: '経費精算の締め日は毎月25日です。25日までに提出された精算書は、翌月10日に振り込まれます。', rating: 'positive', categories: ['回答が正確'], comment: '' },
  { id: 3, datetime: '2026-02-11 08:30', user: '鈴木一郎', question: 'VPN接続が不安定な場合の対処法は？', answer: 'VPN接続が不安定な場合、以下をお試しください。\n\n1. VPNクライアントを再起動\n2. ネットワーク設定をリセット\n3. 別のVPNサーバーに接続\n\nそれでも改善しない場合はIT部門にお問い合わせください。', rating: 'negative', categories: ['回答が不正確', '情報が古い'], comment: 'VPNクライアントのバージョンが変わっていて、手順が合いませんでした。' },
  { id: 4, datetime: '2026-02-10 17:20', user: '高橋美咲', question: '新入社員研修の日程を確認したい', answer: '2026年度の新入社員研修は4月1日〜4月14日の2週間で実施予定です。詳細は人事部のポータルをご確認ください。', rating: 'positive', categories: ['回答が正確', '参照元が適切'], comment: '' },
  { id: 5, datetime: '2026-02-10 16:45', user: '伊藤健太', question: 'プロジェクト管理ツールの使い方', answer: '社内で利用しているプロジェクト管理ツールの基本操作をご説明します。\n\nタスクの作成: 「＋」ボタンからタスクを追加\nステータス管理: ドラッグ&ドロップで変更\n期限設定: カレンダーアイコンから設定', rating: 'positive', categories: ['わかりやすい'], comment: '画面キャプチャがあるとさらに分かりやすいと思います。' },
  { id: 6, datetime: '2026-02-10 15:30', user: '渡辺麻衣', question: '社用車の予約方法について', answer: '社用車の予約は総務部のGoogleカレンダーから行えます。使用日時と目的地を記入してください。', rating: 'negative', categories: ['参照元が不適切'], comment: '今はGoogleカレンダーではなく専用システムに変わっています。' },
  { id: 7, datetime: '2026-02-10 14:15', user: '山本大輔', question: 'セキュリティインシデント発生時の報告手順', answer: 'セキュリティインシデントが発生した場合:\n\n1. 直ちにIT部門へ電話連絡（内線: 5500）\n2. インシデント報告書を24時間以内に提出\n3. 関連するPCやデバイスを隔離\n4. 上長への報告\n\n緊急度に応じて外部機関への通報も必要です。', rating: 'positive', categories: ['回答が正確', '参照元が適切', 'わかりやすい'], comment: '' },
  { id: 8, datetime: '2026-02-10 11:50', user: '中村由美', question: 'リモートワーク申請に必要な書類', answer: 'リモートワーク申請には以下の書類が必要です:\n- リモートワーク申請書\n- 自宅作業環境チェックリスト\n- 情報セキュリティ誓約書', rating: 'positive', categories: ['回答が正確'], comment: '必要書類が明確でした。' },
  { id: 9, datetime: '2026-02-10 10:20', user: '小林正義', question: '社内Wi-Fiのパスワードが分からない', answer: 'セキュリティポリシー上、Wi-Fiパスワードはチャットでお伝えできません。IT部門窓口（3F）にてお問い合わせください。', rating: 'positive', categories: ['回答が正確'], comment: '' },
  { id: 10, datetime: '2026-02-09 16:30', user: '加藤裕子', question: '会議室の予約がキャンセルできない', answer: '会議室の予約キャンセルは、予約管理画面から「キャンセル」ボタンをクリックしてください。開始30分前までキャンセル可能です。', rating: 'negative', categories: ['回答が不正確'], comment: 'キャンセルボタンが見つかりません。UIが変更されたようです。' },
  { id: 11, datetime: '2026-02-09 14:10', user: '松本翔太', question: '出張旅費の上限額について教えてください', answer: '出張旅費の上限は役職により異なります:\n- 一般社員: 宿泊1万円/日、日当3,000円\n- 管理職: 宿泊1.5万円/日、日当5,000円\n- 役員: 宿泊2万円/日、日当8,000円\n\n交通費は実費精算です。', rating: 'positive', categories: ['回答が正確', '参照元が適切'], comment: '' },
  { id: 12, datetime: '2026-02-09 11:25', user: '井上陽子', question: '健康診断の予約変更はできますか', answer: '健康診断の予約変更は、受診日の5営業日前までに人事部へメールで連絡してください。', rating: 'negative', categories: ['情報が古い'], comment: '今年から専用フォームでの変更に切り替わっています。' },
  { id: 13, datetime: '2026-02-09 09:45', user: '木村拓也', question: '社内勉強会の開催申請方法', answer: '社内勉強会の開催には:\n1. 人材開発部に企画書を提出\n2. 会場・日時を調整\n3. 社内ポータルで告知\n\n予算が必要な場合は部門長の承認も必要です。', rating: 'positive', categories: ['わかりやすい', '参照元が適切'], comment: '' },
  { id: 14, datetime: '2026-02-08 17:00', user: '林美穂', question: '名刺の追加発注について', answer: '名刺の追加発注は総務部の発注フォームから申請できます。通常5営業日で届きます。デザイン変更がある場合は広報部にもご相談ください。', rating: 'positive', categories: ['回答が正確'], comment: '' },
  { id: 15, datetime: '2026-02-08 15:20', user: '清水哲也', question: 'ファイルサーバーの容量制限は？', answer: '各部門のファイルサーバー容量は500GBです。個人フォルダは50GB制限となっています。容量超過時はIT部門に増設を申請してください。', rating: 'negative', categories: ['回答が不正確', '参照元が不適切'], comment: '昨年から部門容量は1TBに増設済みです。情報が古いです。' },
  { id: 16, datetime: '2026-02-08 13:40', user: '山田花子', question: '年末調整の提出期限はいつですか', answer: '年末調整の提出期限は毎年11月末日です。必要書類は10月中旬に配布されます。電子申請も可能です。', rating: 'positive', categories: ['回答が正確', 'わかりやすい'], comment: '' },
  { id: 17, datetime: '2026-02-08 10:15', user: '吉田誠', question: 'メールの誤送信をした場合の対処法', answer: '誤送信した場合は:\n1. 相手に削除依頼のメールを送信\n2. 上長に報告\n3. 機密情報が含まれる場合はIT部門に連絡\n\nOutlookの「メッセージの取り消し」機能も利用可能です（社内メールのみ）。', rating: 'positive', categories: ['回答が正確', '参照元が適切'], comment: '' },
  { id: 18, datetime: '2026-02-07 16:30', user: '斎藤優', question: '社内SNSの利用ルールについて', answer: '社内SNSの利用ルールについてはコミュニケーション規程をご参照ください。基本的に業務関連の情報共有にご利用ください。', rating: 'negative', categories: ['回答が不正確'], comment: '具体的なルールが示されておらず、参考になりませんでした。' },
]

const PERIOD_OPTIONS = ['今日', '今週', '今月', '全期間']
const RATING_OPTIONS = ['全て', '👍のみ', '👎のみ']
const POSITIVE_CATEGORIES = ['回答が正確', '参照元が適切', 'わかりやすい']
const NEGATIVE_CATEGORIES = ['回答が不正確', '参照元が不適切', '情報が古い']
const ALL_CATEGORIES = [...POSITIVE_CATEGORIES, ...NEGATIVE_CATEGORIES]

export function useFeedback() {
  const feedbackItems = ref(DUMMY_FEEDBACK_DATA)
  const period = ref('全期間')
  const ratingFilter = ref('全て')
  const isLoading = ref(true)

  const summaryStats = computed(() => {
    const items = feedbackItems.value
    const total = items.length
    const positive = items.filter((i) => i.rating === 'positive').length
    const negative = items.filter((i) => i.rating === 'negative').length
    const satisfaction = total > 0 ? Math.round((positive / total) * 100) : 0
    return { total, positive, negative, satisfaction }
  })

  const categoryStats = computed(() => {
    const items = feedbackItems.value
    const total = items.length
    return ALL_CATEGORIES.map((name) => {
      const count = items.filter((i) => i.categories.includes(name)).length
      const percentage = total > 0 ? Math.round((count / total) * 100) : 0
      const isPositive = POSITIVE_CATEGORIES.includes(name)
      return { name, count, percentage, isPositive }
    })
  })

  const filteredItems = computed(() => {
    let items = feedbackItems.value
    if (ratingFilter.value === '👍のみ') {
      items = items.filter((i) => i.rating === 'positive')
    } else if (ratingFilter.value === '👎のみ') {
      items = items.filter((i) => i.rating === 'negative')
    }
    return items
  })

  // simulate loading
  setTimeout(() => {
    isLoading.value = false
  }, 600)

  return {
    feedbackItems,
    period,
    ratingFilter,
    isLoading,
    summaryStats,
    categoryStats,
    filteredItems,
    PERIOD_OPTIONS,
    RATING_OPTIONS,
  }
}
