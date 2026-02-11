import { ref, computed } from 'vue'

const OPERATORS = [
  '田中太郎', '鈴木花子', '佐藤健一', '山田美咲',
  '高橋誠', '渡辺由美', '中村亮太', '小林恵',
]

const CATEGORIES = ['請求・料金', '契約変更', '技術サポート', '苦情・クレーム', '一般問い合わせ']

const RESULT_OPTIONS = [
  { label: '解決', value: '解決', color: 'success' },
  { label: '未解決', value: '未解決', color: 'error' },
  { label: 'エスカレーション', value: 'エスカレーション', color: 'warning' },
  { label: 'フォロー中', value: 'フォロー中', color: 'info' },
]

const DURATION_OPTIONS = [
  { title: '全て', value: null },
  { title: '5分未満', value: 'short' },
  { title: '5〜15分', value: 'medium' },
  { title: '15分以上', value: 'long' },
]

const QUALITY_LABELS = {
  manner: '応対マナー',
  resolution: '問題解決力',
  clarity: '説明の明確さ',
  empathy: '共感力',
}

const HEADERS = [
  { title: '日時', key: 'date', sortable: true },
  { title: 'オペレーター', key: 'operator', sortable: true },
  { title: '顧客名', key: 'customer', sortable: true },
  { title: '通話時間', key: 'duration', sortable: true },
  { title: '感情', key: 'sentimentScore', sortable: true },
  { title: 'カテゴリ', key: 'category', sortable: true },
  { title: '対応結果', key: 'result', sortable: true },
  { title: 'AI要約', key: 'summary', sortable: false },
]

// ── 請求・料金 (8件) ──
const BILLING_RECORDS = [
  {
    id: 1, date: '2026-02-10 14:23', operator: '田中太郎', customer: '石井 正',
    duration: 423, sentimentScore: 82, category: '請求・料金', result: '解決',
    summary: '請求書の金額確認。プラン変更未反映分を修正し再発行手配。',
    fullSummary: 'お客様より請求書の金額に誤りがあるとのお問い合わせ。確認の結果、先月のプラン変更が反映されていないことが判明。請求書の再発行を手配し、差額の返金処理を実施。翌営業日までに修正済み請求書をメール送付する旨を案内した。',
    sentimentTimeline: [
      { time: '0:00', emotion: '不満', color: 'warning' },
      { time: '2:15', emotion: '不安', color: 'warning' },
      { time: '4:30', emotion: '安心', color: 'info' },
      { time: '7:00', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '請求書', weight: 3 }, { text: '金額誤り', weight: 3 },
      { text: '再発行', weight: 2 }, { text: '返金', weight: 2 }, { text: 'プラン変更', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '請求書の再発行手配', done: false },
      { id: 2, text: '差額返金処理の実施', done: false },
      { id: 3, text: '修正済み請求書のメール送付', done: false },
    ],
    qualityScores: { manner: 4, resolution: 5, clarity: 4, empathy: 4 },
  },
  {
    id: 2, date: '2026-02-09 10:45', operator: '佐藤健一', customer: '吉田 明美',
    duration: 367, sentimentScore: 68, category: '請求・料金', result: '解決',
    summary: '引き落とし日の変更希望。翌月から変更適用で手続き完了。',
    fullSummary: 'お客様より毎月の引き落とし日を25日から月末に変更したいとの要望。システム上翌月からの適用となる旨を説明し、変更手続きを完了。確認書をメールで送付済み。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '2:00', emotion: '了解', color: 'info' },
      { time: '4:30', emotion: '納得', color: 'success' },
      { time: '6:07', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '引き落とし日', weight: 3 }, { text: '変更手続き', weight: 2 },
      { text: '翌月適用', weight: 2 }, { text: '確認書', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '引き落とし日変更の確認書送付', done: false },
      { id: 2, text: '翌月適用の社内処理完了確認', done: false },
    ],
    qualityScores: { manner: 3, resolution: 4, clarity: 4, empathy: 3 },
  },
  {
    id: 3, date: '2026-02-08 16:30', operator: '中村亮太', customer: '前田 隆',
    duration: 612, sentimentScore: 45, category: '請求・料金', result: 'フォロー中',
    summary: '明細不明点の問い合わせ。複数項目の確認が必要で継続対応中。',
    fullSummary: 'お客様より請求明細に見覚えのない項目が3件あるとの問い合わせ。1件はオプション自動更新、残り2件は調査が必要。経理部門に確認依頼を出し、3営業日以内に回答する旨をお伝えした。お客様はやや不満気味。',
    sentimentTimeline: [
      { time: '0:00', emotion: '困惑', color: 'warning' },
      { time: '3:00', emotion: '不満', color: 'warning' },
      { time: '6:00', emotion: '苛立ち', color: 'error' },
      { time: '8:30', emotion: '不安', color: 'warning' },
      { time: '10:12', emotion: '渋々了承', color: 'grey' },
    ],
    keywords: [
      { text: '明細不明', weight: 3 }, { text: 'オプション', weight: 2 },
      { text: '自動更新', weight: 2 }, { text: '経理確認', weight: 2 }, { text: '調査中', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '経理部門への確認依頼', done: false },
      { id: 2, text: '不明項目2件の調査', done: false },
      { id: 3, text: '3営業日以内に回答架電', done: false },
    ],
    qualityScores: { manner: 3, resolution: 2, clarity: 3, empathy: 2 },
  },
  {
    id: 4, date: '2026-02-08 11:15', operator: '渡辺由美', customer: '木村 恵子',
    duration: 298, sentimentScore: 71, category: '請求・料金', result: '解決',
    summary: '二重請求の問い合わせ。システムエラーと判明し即時返金対応。',
    fullSummary: 'お客様より同月に2回引き落としがあったとのお問い合わせ。調査の結果、システムエラーによる二重請求と判明。即時返金処理を実施し、返金は3〜5営業日で口座に反映される旨を案内。お詫びとして翌月利用料の10%割引を適用。',
    sentimentTimeline: [
      { time: '0:00', emotion: '怒り', color: 'error' },
      { time: '1:30', emotion: '不満', color: 'warning' },
      { time: '3:00', emotion: '安心', color: 'info' },
      { time: '4:58', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '二重請求', weight: 3 }, { text: 'システムエラー', weight: 3 },
      { text: '返金', weight: 2 }, { text: '割引', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '返金処理の完了確認', done: false },
      { id: 2, text: '翌月10%割引の適用', done: false },
    ],
    qualityScores: { manner: 4, resolution: 4, clarity: 3, empathy: 3 },
  },
  {
    id: 5, date: '2026-02-07 09:30', operator: '鈴木花子', customer: '林 大輔',
    duration: 245, sentimentScore: 88, category: '請求・料金', result: '解決',
    summary: '支払い方法をクレジットカードから口座振替に変更。即日手続き完了。',
    fullSummary: 'お客様より支払い方法の変更希望。クレジットカードから口座振替への切替手続きを実施。口座情報を確認し、翌月から口座振替に変更。手続き完了の確認メールを送付済み。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '1:30', emotion: '了解', color: 'info' },
      { time: '3:00', emotion: '満足', color: 'success' },
      { time: '4:05', emotion: '感謝', color: 'success' },
    ],
    keywords: [
      { text: '支払い方法', weight: 3 }, { text: '口座振替', weight: 3 },
      { text: 'クレジットカード', weight: 2 }, { text: '切替', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '口座振替の社内処理完了確認', done: false },
      { id: 2, text: '手続き完了確認メール送付', done: false },
    ],
    qualityScores: { manner: 5, resolution: 5, clarity: 4, empathy: 4 },
  },
  {
    id: 6, date: '2026-02-06 15:40', operator: '高橋誠', customer: '清水 裕子',
    duration: 534, sentimentScore: 63, category: '請求・料金', result: '解決',
    summary: '過払い金の返金手続き。計算確認に時間を要したが返金処理完了。',
    fullSummary: 'お客様よりサービス解約後も引き落としが続いているとの申告。確認の結果、解約処理の遅延により2ヶ月分の過払いが発生。過払い金の計算・確認に時間を要したが、全額返金処理を完了。お詫び状の送付を手配。',
    sentimentTimeline: [
      { time: '0:00', emotion: '怒り', color: 'error' },
      { time: '2:30', emotion: '不満', color: 'warning' },
      { time: '5:00', emotion: '待機', color: 'grey' },
      { time: '7:30', emotion: '了解', color: 'info' },
      { time: '8:54', emotion: '納得', color: 'success' },
    ],
    keywords: [
      { text: '過払い', weight: 3 }, { text: '解約後引落', weight: 3 },
      { text: '返金', weight: 2 }, { text: 'お詫び状', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '過払い金返金処理の完了確認', done: false },
      { id: 2, text: 'お詫び状の送付手配', done: false },
      { id: 3, text: '解約処理遅延の原因調査', done: false },
    ],
    qualityScores: { manner: 3, resolution: 3, clarity: 3, empathy: 3 },
  },
  {
    id: 7, date: '2026-02-05 13:10', operator: '小林恵', customer: '池田 剛',
    duration: 487, sentimentScore: 38, category: '請求・料金', result: '未解決',
    summary: '請求書が届かない問題。原因特定できず上席対応を要望されたが不在。',
    fullSummary: 'お客様より3ヶ月連続で請求書が届かないとの苦情。住所・メール設定を確認したが問題なし。システム上は送付済みステータス。原因特定に至らず、お客様から上席対応を求められたが上席不在のため折り返し対応を案内。お客様は非常に不満。',
    sentimentTimeline: [
      { time: '0:00', emotion: '怒り', color: 'error' },
      { time: '2:00', emotion: '苛立ち', color: 'error' },
      { time: '4:30', emotion: '不満', color: 'warning' },
      { time: '6:30', emotion: '怒り', color: 'error' },
      { time: '8:07', emotion: '諦め', color: 'error' },
    ],
    keywords: [
      { text: '請求書未着', weight: 3 }, { text: '3ヶ月連続', weight: 3 },
      { text: '上席対応', weight: 2 }, { text: '原因不明', weight: 2 }, { text: '折り返し', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '上席からの折り返し架電', done: false },
      { id: 2, text: '請求書未着の原因調査（システム部門）', done: false },
      { id: 3, text: '過去3ヶ月分の請求書再送', done: false },
    ],
    qualityScores: { manner: 2, resolution: 1, clarity: 3, empathy: 2 },
  },
  {
    id: 8, date: '2026-02-04 10:00', operator: '山田美咲', customer: '上田 真理',
    duration: 312, sentimentScore: 75, category: '請求・料金', result: '解決',
    summary: '現在のプラン料金の確認と割引適用状況の説明。',
    fullSummary: 'お客様より現在のプラン料金内訳と適用中の割引について確認したいとのお問い合わせ。基本料金・オプション料金・長期利用割引の内訳を丁寧に説明。追加の割引キャンペーンも案内し、お客様は現状のプランで継続を決定。',
    sentimentTimeline: [
      { time: '0:00', emotion: '疑問', color: 'grey' },
      { time: '1:30', emotion: '理解', color: 'info' },
      { time: '3:30', emotion: '納得', color: 'success' },
      { time: '5:12', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: 'プラン料金', weight: 3 }, { text: '割引', weight: 2 },
      { text: '内訳', weight: 2 }, { text: 'キャンペーン', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '料金内訳の確認書メール送付', done: false },
    ],
    qualityScores: { manner: 4, resolution: 4, clarity: 4, empathy: 3 },
  },
]

// ── 契約変更 (6件) ──
const CONTRACT_RECORDS = [
  {
    id: 9, date: '2026-02-07 14:00', operator: '鈴木花子', customer: '松本 浩',
    duration: 356, sentimentScore: 91, category: '契約変更', result: '解決',
    summary: 'スタンダード→プレミアムプラン変更。翌月適用で手続き完了。',
    fullSummary: 'お客様よりスタンダードプランからプレミアムプランへの変更希望。プラン内容の違い・料金差額・切替時期を詳細に説明。翌月1日からの適用で合意し、変更手続きを完了。確認メールを送付済み。',
    sentimentTimeline: [
      { time: '0:00', emotion: '関心', color: 'info' },
      { time: '2:00', emotion: '期待', color: 'info' },
      { time: '4:00', emotion: '納得', color: 'success' },
      { time: '5:56', emotion: '喜び', color: 'success' },
    ],
    keywords: [
      { text: 'プラン変更', weight: 3 }, { text: 'プレミアム', weight: 3 },
      { text: '料金差額', weight: 2 }, { text: '翌月適用', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'プラン変更の社内処理完了確認', done: false },
      { id: 2, text: '変更確認メールの送付', done: false },
    ],
    qualityScores: { manner: 5, resolution: 5, clarity: 4, empathy: 4 },
  },
  {
    id: 10, date: '2026-02-06 11:20', operator: '佐藤健一', customer: '加藤 千尋',
    duration: 445, sentimentScore: 72, category: '契約変更', result: '解決',
    summary: 'セキュリティオプション追加。設定方法も併せて案内済み。',
    fullSummary: 'お客様よりセキュリティオプションの追加申込。オプション内容・料金・適用タイミングを説明し、即日適用で手続き完了。初期設定方法についても画面共有で案内し、お客様自身で設定完了を確認。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '2:30', emotion: '理解', color: 'info' },
      { time: '5:00', emotion: '満足', color: 'success' },
      { time: '7:25', emotion: '感謝', color: 'success' },
    ],
    keywords: [
      { text: 'セキュリティ', weight: 3 }, { text: 'オプション追加', weight: 3 },
      { text: '初期設定', weight: 2 }, { text: '画面共有', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'オプション適用の確認メール送付', done: false },
      { id: 2, text: '設定完了後のフォロー架電（1週間後）', done: false },
    ],
    qualityScores: { manner: 4, resolution: 4, clarity: 4, empathy: 3 },
  },
  {
    id: 11, date: '2026-02-05 15:45', operator: '中村亮太', customer: '森 健二',
    duration: 678, sentimentScore: 48, category: '契約変更', result: 'フォロー中',
    summary: '名義変更の手続き。必要書類の案内をしたが書類不備で保留中。',
    fullSummary: 'お客様より法人名義から個人名義への変更希望。必要書類（本人確認書類・委任状・法人印鑑証明）を案内。お客様から提出された書類に不備があり、再提出を依頼。書類到着後に手続き再開する旨を説明。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '3:00', emotion: '困惑', color: 'warning' },
      { time: '6:00', emotion: '不満', color: 'warning' },
      { time: '9:00', emotion: '諦め', color: 'grey' },
      { time: '11:18', emotion: '了承', color: 'grey' },
    ],
    keywords: [
      { text: '名義変更', weight: 3 }, { text: '書類不備', weight: 3 },
      { text: '法人→個人', weight: 2 }, { text: '再提出', weight: 2 }, { text: '委任状', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '書類再提出の案内メール送付', done: false },
      { id: 2, text: '書類到着後の手続き再開', done: false },
      { id: 3, text: '1週間後フォロー架電', done: false },
    ],
    qualityScores: { manner: 3, resolution: 2, clarity: 3, empathy: 2 },
  },
  {
    id: 12, date: '2026-02-04 13:30', operator: '田中太郎', customer: '岡田 理沙',
    duration: 289, sentimentScore: 85, category: '契約変更', result: '解決',
    summary: '契約更新の手続き。2年契約で割引適用、即日完了。',
    fullSummary: 'お客様より契約更新のお問い合わせ。現在の1年契約から2年契約への変更を提案し、長期割引15%が適用される旨を説明。お客様は2年契約での更新を希望され、即日手続きを完了。更新確認書を送付済み。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '1:30', emotion: '関心', color: 'info' },
      { time: '3:00', emotion: '満足', color: 'success' },
      { time: '4:49', emotion: '喜び', color: 'success' },
    ],
    keywords: [
      { text: '契約更新', weight: 3 }, { text: '2年契約', weight: 3 },
      { text: '長期割引', weight: 2 }, { text: '15%', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '更新確認書の送付', done: false },
      { id: 2, text: '割引適用の社内処理確認', done: false },
    ],
    qualityScores: { manner: 5, resolution: 5, clarity: 5, empathy: 4 },
  },
  {
    id: 13, date: '2026-02-03 09:15', operator: '山田美咲', customer: '遠藤 修',
    duration: 198, sentimentScore: 67, category: '契約変更', result: '解決',
    summary: '動画配信オプション解除。違約金なしで即日解除完了。',
    fullSummary: 'お客様より動画配信オプションの解除希望。利用頻度が低いため解約したいとのこと。契約期間内だが違約金なしで解除可能な旨を説明し、即日解除手続きを完了。翌月から料金に反映される。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '1:30', emotion: '安心', color: 'info' },
      { time: '3:18', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: 'オプション解除', weight: 3 }, { text: '動画配信', weight: 2 },
      { text: '違約金なし', weight: 2 }, { text: '即日', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'オプション解除の確認メール送付', done: false },
    ],
    qualityScores: { manner: 3, resolution: 4, clarity: 3, empathy: 3 },
  },
  {
    id: 14, date: '2026-02-03 16:50', operator: '高橋誠', customer: '青木 綾',
    duration: 923, sentimentScore: 58, category: '契約変更', result: 'エスカレーション',
    summary: '法人契約への切替希望。審査が必要で営業部門にエスカレーション。',
    fullSummary: 'お客様より個人契約から法人契約への切替を希望。法人契約には与信審査が必要であり、営業部門での対応が必要な旨を説明。お客様情報をヒアリングし、営業部門へエスカレーション。2営業日以内に営業担当から連絡する旨を案内。',
    sentimentTimeline: [
      { time: '0:00', emotion: '期待', color: 'info' },
      { time: '4:00', emotion: '困惑', color: 'warning' },
      { time: '8:00', emotion: '不満', color: 'warning' },
      { time: '12:00', emotion: '了承', color: 'grey' },
      { time: '15:23', emotion: '中立', color: 'grey' },
    ],
    keywords: [
      { text: '法人契約', weight: 3 }, { text: '与信審査', weight: 3 },
      { text: 'エスカレーション', weight: 2 }, { text: '営業部門', weight: 2 }, { text: '切替', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '営業部門へのエスカレーション完了', done: false },
      { id: 2, text: 'お客様への進捗連絡（2営業日以内）', done: false },
      { id: 3, text: '法人審査書類の準備案内', done: false },
    ],
    qualityScores: { manner: 3, resolution: 3, clarity: 3, empathy: 3 },
  },
]

// ── 技術サポート (7件) ──
const TECH_RECORDS = [
  {
    id: 15, date: '2026-02-10 09:00', operator: '田中太郎', customer: '西村 拓也',
    duration: 534, sentimentScore: 80, category: '技術サポート', result: '解決',
    summary: 'インターネット接続障害。ルーター再起動とDNS設定変更で復旧。',
    fullSummary: 'お客様よりインターネットに接続できないとの問い合わせ。リモートで状況を確認し、ルーターの再起動を案内。再起動後も改善しないため、DNS設定の変更を実施。設定変更後に正常接続を確認。念のため速度テストも実施し問題ないことを確認。',
    sentimentTimeline: [
      { time: '0:00', emotion: '焦り', color: 'error' },
      { time: '2:30', emotion: '不安', color: 'warning' },
      { time: '5:00', emotion: '期待', color: 'info' },
      { time: '7:30', emotion: '安堵', color: 'success' },
      { time: '8:54', emotion: '感謝', color: 'success' },
    ],
    keywords: [
      { text: '接続障害', weight: 3 }, { text: 'DNS設定', weight: 3 },
      { text: 'ルーター再起動', weight: 2 }, { text: '速度テスト', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '接続障害の原因レポート作成', done: false },
      { id: 2, text: '3日後フォロー架電', done: false },
    ],
    qualityScores: { manner: 4, resolution: 5, clarity: 4, empathy: 4 },
  },
  {
    id: 16, date: '2026-02-09 14:30', operator: '渡辺由美', customer: '中島 真紀',
    duration: 423, sentimentScore: 73, category: '技術サポート', result: '解決',
    summary: 'メールアカウント設定方法の案内。画面共有で設定完了を確認。',
    fullSummary: 'お客様より新しいスマートフォンでのメールアカウント設定方法の問い合わせ。画面共有機能を使用しながら、受信サーバー・送信サーバーの設定を一つずつ案内。テストメールの送受信で正常動作を確認。',
    sentimentTimeline: [
      { time: '0:00', emotion: '困惑', color: 'warning' },
      { time: '2:00', emotion: '理解', color: 'info' },
      { time: '5:00', emotion: '安心', color: 'info' },
      { time: '7:03', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: 'メール設定', weight: 3 }, { text: 'スマートフォン', weight: 2 },
      { text: '画面共有', weight: 2 }, { text: 'サーバー設定', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '設定手順書のメール送付', done: false },
    ],
    qualityScores: { manner: 4, resolution: 4, clarity: 3, empathy: 3 },
  },
  {
    id: 17, date: '2026-02-08 09:45', operator: '小林恵', customer: '藤田 淳',
    duration: 756, sentimentScore: 42, category: '技術サポート', result: 'フォロー中',
    summary: '専用機器の故障。交換品の手配が必要で到着まで3〜5営業日。',
    fullSummary: 'お客様より専用ルーター「HG-200」の電源ランプが点滅し続ける不具合。リモート診断の結果、ハードウェア故障と判明。交換品の発送を手配したが在庫状況により3〜5営業日かかる見込み。お客様は業務に支障があると不満を表明。',
    sentimentTimeline: [
      { time: '0:00', emotion: '焦り', color: 'error' },
      { time: '3:00', emotion: '不安', color: 'warning' },
      { time: '6:00', emotion: '不満', color: 'warning' },
      { time: '9:00', emotion: '怒り', color: 'error' },
      { time: '12:36', emotion: '渋々了承', color: 'grey' },
    ],
    keywords: [
      { text: '機器故障', weight: 3 }, { text: 'HG-200', weight: 3 },
      { text: '交換品', weight: 2 }, { text: '在庫不足', weight: 2 }, { text: '業務支障', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '交換品の発送手配', done: false },
      { id: 2, text: '到着予定日の連絡', done: false },
      { id: 3, text: '代替機の貸出検討', done: false },
    ],
    qualityScores: { manner: 2, resolution: 2, clarity: 3, empathy: 2 },
  },
  {
    id: 18, date: '2026-02-07 11:30', operator: '鈴木花子', customer: '原田 優',
    duration: 312, sentimentScore: 86, category: '技術サポート', result: '解決',
    summary: 'モバイルアプリの不具合対応。キャッシュクリアとアップデートで解決。',
    fullSummary: 'お客様よりモバイルアプリが起動後すぐにクラッシュする不具合の報告。キャッシュクリアを案内したところ改善。さらにアプリのバージョンが古かったため最新版へのアップデートを案内し、正常動作を確認。',
    sentimentTimeline: [
      { time: '0:00', emotion: '困惑', color: 'warning' },
      { time: '1:30', emotion: '期待', color: 'info' },
      { time: '3:30', emotion: '安堵', color: 'success' },
      { time: '5:12', emotion: '感謝', color: 'success' },
    ],
    keywords: [
      { text: 'アプリ不具合', weight: 3 }, { text: 'クラッシュ', weight: 3 },
      { text: 'キャッシュクリア', weight: 2 }, { text: 'アップデート', weight: 2 },
    ],
    actionItems: [
      { id: 1, text: '不具合レポートの開発チーム共有', done: false },
    ],
    qualityScores: { manner: 5, resolution: 5, clarity: 5, empathy: 4 },
  },
  {
    id: 19, date: '2026-02-06 10:00', operator: '佐藤健一', customer: '小川 正志',
    duration: 178, sentimentScore: 70, category: '技術サポート', result: '解決',
    summary: 'パスワードリセット対応。本人確認後に仮パスワード発行。',
    fullSummary: 'お客様よりログインパスワードを忘れたとの問い合わせ。本人確認（登録メールアドレス・電話番号・生年月日）を実施後、仮パスワードを発行。初回ログイン時にパスワード変更を促す設定を有効化。',
    sentimentTimeline: [
      { time: '0:00', emotion: '焦り', color: 'warning' },
      { time: '1:00', emotion: '中立', color: 'grey' },
      { time: '2:58', emotion: '安心', color: 'success' },
    ],
    keywords: [
      { text: 'パスワードリセット', weight: 3 }, { text: '本人確認', weight: 2 },
      { text: '仮パスワード', weight: 2 }, { text: 'ログイン', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '仮パスワード発行メール送付', done: false },
    ],
    qualityScores: { manner: 3, resolution: 4, clarity: 3, empathy: 3 },
  },
  {
    id: 20, date: '2026-02-05 16:20', operator: '山田美咲', customer: '井上 麻衣',
    duration: 445, sentimentScore: 65, category: '技術サポート', result: '解決',
    summary: 'PC版メールクライアントの設定支援。IMAP設定を案内し完了。',
    fullSummary: 'お客様より新しいPCでのメールクライアント設定の問い合わせ。IMAP設定（サーバー名・ポート番号・SSL設定）を一つずつ案内。設定完了後にテストメール送受信で動作確認。過去メールの同期も正常に開始されたことを確認。',
    sentimentTimeline: [
      { time: '0:00', emotion: '困惑', color: 'warning' },
      { time: '2:30', emotion: '理解', color: 'info' },
      { time: '5:00', emotion: '作業中', color: 'grey' },
      { time: '7:25', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: 'メール設定', weight: 3 }, { text: 'IMAP', weight: 3 },
      { text: 'SSL', weight: 2 }, { text: 'ポート番号', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'IMAP設定手順書のメール送付', done: false },
    ],
    qualityScores: { manner: 3, resolution: 4, clarity: 3, empathy: 3 },
  },
  {
    id: 21, date: '2026-02-04 14:40', operator: '高橋誠', customer: '斉藤 翔太',
    duration: 934, sentimentScore: 55, category: '技術サポート', result: 'エスカレーション',
    summary: 'VPN接続不安定の問題。切り分け実施も解決せずネットワーク部門へ。',
    fullSummary: 'お客様よりVPN接続が頻繁に切断される問題の報告。クライアント再インストール・設定リセット・別プロトコルでの接続を試みたが改善せず。サーバー側の問題の可能性が高いため、ネットワーク部門へエスカレーション。暫定措置としてWebアクセスを案内。',
    sentimentTimeline: [
      { time: '0:00', emotion: '不満', color: 'warning' },
      { time: '4:00', emotion: '期待', color: 'info' },
      { time: '8:00', emotion: '失望', color: 'warning' },
      { time: '12:00', emotion: '苛立ち', color: 'error' },
      { time: '15:34', emotion: '了承', color: 'grey' },
    ],
    keywords: [
      { text: 'VPN', weight: 3 }, { text: '接続切断', weight: 3 },
      { text: 'サーバー側', weight: 2 }, { text: 'エスカレーション', weight: 2 }, { text: '暫定措置', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'ネットワーク部門への調査依頼', done: false },
      { id: 2, text: '調査結果のお客様報告（3営業日以内）', done: false },
      { id: 3, text: 'Webアクセス手順の案内メール送付', done: false },
    ],
    qualityScores: { manner: 3, resolution: 2, clarity: 3, empathy: 3 },
  },
]

// ── 苦情・クレーム (5件) ──
const COMPLAINT_RECORDS = [
  {
    id: 22, date: '2026-02-09 16:00', operator: '中村亮太', customer: '武田 義男',
    duration: 1023, sentimentScore: 28, category: '苦情・クレーム', result: '未解決',
    summary: '対応遅延への強い苦情。3回目の問い合わせで未だ解決せず激怒。',
    fullSummary: 'お客様より先週から同じ問題で3回目の電話との強い苦情。前回・前々回の対応履歴を確認したが、いずれも「確認中」で止まっていた。お客様は非常に激怒されており、返金と解約を要求。上席対応を案内したが「もう信用できない」と拒否。',
    sentimentTimeline: [
      { time: '0:00', emotion: '激怒', color: 'error' },
      { time: '4:00', emotion: '怒り', color: 'error' },
      { time: '8:00', emotion: '失望', color: 'error' },
      { time: '12:00', emotion: '怒り', color: 'error' },
      { time: '17:03', emotion: '諦め', color: 'error' },
    ],
    keywords: [
      { text: '対応遅延', weight: 3 }, { text: '3回目', weight: 3 },
      { text: '解約要求', weight: 2 }, { text: '返金', weight: 2 }, { text: '上席拒否', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '過去対応履歴の精査', done: false },
      { id: 2, text: '上席からの緊急フォロー架電', done: false },
      { id: 3, text: '返金・解約の可否検討', done: false },
      { id: 4, text: '再発防止策の策定', done: false },
    ],
    qualityScores: { manner: 2, resolution: 1, clarity: 2, empathy: 1 },
  },
  {
    id: 23, date: '2026-02-08 14:20', operator: '小林恵', customer: '杉山 恵美',
    duration: 845, sentimentScore: 32, category: '苦情・クレーム', result: 'エスカレーション',
    summary: '料金誤請求のクレーム。解約済みサービスの請求が続いている。',
    fullSummary: 'お客様より半年前に解約したサービスの料金が毎月請求され続けているとの強い苦情。確認の結果、解約処理が完了していなかったことが判明。6ヶ月分の過払い約48,000円の返金が必要。金額が大きいため経理部門にエスカレーション。',
    sentimentTimeline: [
      { time: '0:00', emotion: '怒り', color: 'error' },
      { time: '3:30', emotion: '激怒', color: 'error' },
      { time: '7:00', emotion: '不信', color: 'error' },
      { time: '10:30', emotion: '怒り', color: 'error' },
      { time: '14:05', emotion: '渋々了承', color: 'warning' },
    ],
    keywords: [
      { text: '料金誤請求', weight: 3 }, { text: '解約未処理', weight: 3 },
      { text: '過払い48000円', weight: 2 }, { text: 'エスカレーション', weight: 2 }, { text: '半年間', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '経理部門への返金エスカレーション', done: false },
      { id: 2, text: '解約処理の即時完了', done: false },
      { id: 3, text: '返金処理（48,000円）の承認取得', done: false },
      { id: 4, text: 'お詫び文書の送付', done: false },
    ],
    qualityScores: { manner: 2, resolution: 2, clarity: 3, empathy: 2 },
  },
  {
    id: 24, date: '2026-02-07 15:30', operator: '佐藤健一', customer: '川口 洋介',
    duration: 623, sentimentScore: 50, category: '苦情・クレーム', result: 'フォロー中',
    summary: 'サービス品質への不満。通信速度低下が続いており改善要望。',
    fullSummary: 'お客様より1ヶ月前から通信速度が著しく低下しているとの不満。速度テストの結果、契約速度の30%程度しか出ていないことを確認。エリア内の設備増強工事が進行中であり、来月中に改善見込みである旨を説明。工事完了まで月額料金の20%割引を提案。',
    sentimentTimeline: [
      { time: '0:00', emotion: '不満', color: 'warning' },
      { time: '3:00', emotion: '苛立ち', color: 'error' },
      { time: '6:00', emotion: '理解', color: 'info' },
      { time: '8:00', emotion: '了承', color: 'grey' },
      { time: '10:23', emotion: '中立', color: 'grey' },
    ],
    keywords: [
      { text: '速度低下', weight: 3 }, { text: '品質不満', weight: 3 },
      { text: '設備増強', weight: 2 }, { text: '割引提案', weight: 2 }, { text: '30%', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '設備増強工事の進捗確認', done: false },
      { id: 2, text: '20%割引の適用手続き', done: false },
      { id: 3, text: '工事完了後の速度確認架電', done: false },
    ],
    qualityScores: { manner: 3, resolution: 3, clarity: 4, empathy: 3 },
  },
  {
    id: 25, date: '2026-02-06 09:50', operator: '渡辺由美', customer: '橋本 美月',
    duration: 534, sentimentScore: 56, category: '苦情・クレーム', result: '解決',
    summary: '前回担当者の対応への不満。丁寧に再対応し問題解決済み。',
    fullSummary: 'お客様より前回の担当者の対応が不十分だったとの苦情。具体的には説明が不十分で質問に答えられなかったとのこと。改めて問題の詳細をヒアリングし、丁寧に再対応。お客様のご不満に対してお詫びし、問題を解決。対応改善の約束をした。',
    sentimentTimeline: [
      { time: '0:00', emotion: '不満', color: 'warning' },
      { time: '2:00', emotion: '怒り', color: 'error' },
      { time: '5:00', emotion: '理解', color: 'info' },
      { time: '7:00', emotion: '安心', color: 'info' },
      { time: '8:54', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '対応不満', weight: 3 }, { text: '前回担当', weight: 2 },
      { text: '再対応', weight: 2 }, { text: 'お詫び', weight: 2 }, { text: '品質改善', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '前回対応者へのフィードバック', done: false },
      { id: 2, text: '対応品質改善レポートの作成', done: false },
    ],
    qualityScores: { manner: 4, resolution: 4, clarity: 3, empathy: 4 },
  },
  {
    id: 26, date: '2026-02-04 16:10', operator: '高橋誠', customer: '久保 達也',
    duration: 712, sentimentScore: 35, category: '苦情・クレーム', result: '未解決',
    summary: '電話待機30分以上への苦情。問題自体も解決に至らず継続中。',
    fullSummary: 'お客様より電話がつながるまで30分以上待たされたとの強い苦情。接続後もシステム障害の問い合わせだったが、障害対応チームが対応中のため詳細情報を提供できず。復旧見込み時刻も不明。お客様は「待たせた上に何も解決しない」と非常に不満。',
    sentimentTimeline: [
      { time: '0:00', emotion: '激怒', color: 'error' },
      { time: '3:00', emotion: '怒り', color: 'error' },
      { time: '6:00', emotion: '失望', color: 'error' },
      { time: '9:00', emotion: '諦め', color: 'warning' },
      { time: '11:52', emotion: '不満', color: 'warning' },
    ],
    keywords: [
      { text: '長時間待機', weight: 3 }, { text: '30分以上', weight: 3 },
      { text: 'システム障害', weight: 2 }, { text: '復旧不明', weight: 2 }, { text: '人員不足', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'システム障害復旧後の報告架電', done: false },
      { id: 2, text: '待機時間改善の運用検討', done: false },
      { id: 3, text: 'お詫びクーポンの送付', done: false },
    ],
    qualityScores: { manner: 3, resolution: 1, clarity: 2, empathy: 2 },
  },
]

// ── 一般問い合わせ (6件) ──
const GENERAL_RECORDS = [
  {
    id: 27, date: '2026-02-10 10:15', operator: '田中太郎', customer: '今井 直子',
    duration: 145, sentimentScore: 92, category: '一般問い合わせ', result: '解決',
    summary: '年末年始の営業時間と窓口案内。迅速に回答完了。',
    fullSummary: 'お客様より年度末の営業時間および各種窓口の案内を求めるお問い合わせ。営業時間・オンライン受付の利用方法・緊急時の連絡先を案内。お客様は迅速な回答に満足。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '1:00', emotion: '満足', color: 'success' },
      { time: '2:25', emotion: '感謝', color: 'success' },
    ],
    keywords: [
      { text: '営業時間', weight: 3 }, { text: '窓口案内', weight: 2 },
      { text: 'オンライン受付', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '営業時間一覧のメール送付', done: false },
    ],
    qualityScores: { manner: 5, resolution: 5, clarity: 5, empathy: 4 },
  },
  {
    id: 28, date: '2026-02-09 11:30', operator: '鈴木花子', customer: '河野 雄太',
    duration: 267, sentimentScore: 89, category: '一般問い合わせ', result: '解決',
    summary: '春のキャンペーン内容の問い合わせ。詳細を案内し申込方法を説明。',
    fullSummary: 'お客様より現在実施中の春のキャンペーンについて詳細を知りたいとのお問い合わせ。キャンペーン内容（3ヶ月無料+初期費用半額）・適用条件・申込期限を説明。お客様は検討の上申し込むとのことで、専用申込URLを案内。',
    sentimentTimeline: [
      { time: '0:00', emotion: '関心', color: 'info' },
      { time: '1:30', emotion: '期待', color: 'info' },
      { time: '3:00', emotion: '納得', color: 'success' },
      { time: '4:27', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: 'キャンペーン', weight: 3 }, { text: '3ヶ月無料', weight: 3 },
      { text: '初期費用半額', weight: 2 }, { text: '申込期限', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: 'キャンペーン詳細のメール送付', done: false },
      { id: 2, text: '1週間後フォロー架電', done: false },
    ],
    qualityScores: { manner: 5, resolution: 5, clarity: 4, empathy: 4 },
  },
  {
    id: 29, date: '2026-02-07 10:00', operator: '山田美咲', customer: '野口 沙織',
    duration: 234, sentimentScore: 74, category: '一般問い合わせ', result: '解決',
    summary: '住所変更の手続き方法確認。オンラインでの変更方法を案内。',
    fullSummary: 'お客様より引越しに伴う住所変更の手続き方法の問い合わせ。マイページからのオンライン変更手順を案内。併せて請求書送付先の変更も必要か確認し、同時に変更手続きを実施。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '1:30', emotion: '理解', color: 'info' },
      { time: '3:54', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '住所変更', weight: 3 }, { text: 'マイページ', weight: 2 },
      { text: '請求書送付先', weight: 2 }, { text: 'オンライン', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '住所変更の確認メール送付', done: false },
    ],
    qualityScores: { manner: 4, resolution: 4, clarity: 4, empathy: 3 },
  },
  {
    id: 30, date: '2026-02-06 13:45', operator: '渡辺由美', customer: '松田 健',
    duration: 189, sentimentScore: 69, category: '一般問い合わせ', result: '解決',
    summary: '最寄りの店舗・サービスセンターの場所と営業時間を案内。',
    fullSummary: 'お客様より最寄りのサービスセンターの場所を知りたいとの問い合わせ。お客様の住所から最寄り3店舗の所在地・営業時間・予約方法を案内。来店予約も希望されたため、翌日午後の予約を手配。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '1:30', emotion: '了解', color: 'info' },
      { time: '3:09', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '店舗案内', weight: 3 }, { text: 'サービスセンター', weight: 2 },
      { text: '来店予約', weight: 2 }, { text: '営業時間', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '来店予約確認メールの送付', done: false },
    ],
    qualityScores: { manner: 3, resolution: 4, clarity: 3, empathy: 3 },
  },
  {
    id: 31, date: '2026-01-28 14:00', operator: '中村亮太', customer: '白石 由香里',
    duration: 356, sentimentScore: 60, category: '一般問い合わせ', result: '解決',
    summary: '法人向けサービス資料の請求。PDF資料をメール送付で対応。',
    fullSummary: 'お客様より法人向けサービスの資料請求。利用人数（約50名）と主な利用目的（ドキュメント共有・プロジェクト管理）をヒアリングし、最適なプランの提案資料を作成。PDFでメール送付することを案内。',
    sentimentTimeline: [
      { time: '0:00', emotion: '関心', color: 'info' },
      { time: '2:00', emotion: '中立', color: 'grey' },
      { time: '4:00', emotion: '期待', color: 'info' },
      { time: '5:56', emotion: '満足', color: 'success' },
    ],
    keywords: [
      { text: '資料請求', weight: 3 }, { text: '法人向け', weight: 2 },
      { text: '50名規模', weight: 2 }, { text: 'プロジェクト管理', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '提案資料の作成・メール送付', done: false },
      { id: 2, text: '営業担当への引き継ぎ', done: false },
    ],
    qualityScores: { manner: 3, resolution: 3, clarity: 3, empathy: 2 },
  },
  {
    id: 32, date: '2026-01-27 11:00', operator: '小林恵', customer: '金子 博',
    duration: 423, sentimentScore: 52, category: '一般問い合わせ', result: '解決',
    summary: 'サービス全体の概要説明。質問が多く対応に時間がかかった。',
    fullSummary: 'お客様よりサービス全体の概要を知りたいとの問い合わせ。個人プラン・法人プランの違い、各機能の説明、料金体系、解約条件などを一通り説明。お客様は質問が多く対応に時間を要したが、最終的に個人プランでの利用を検討するとのこと。',
    sentimentTimeline: [
      { time: '0:00', emotion: '中立', color: 'grey' },
      { time: '2:00', emotion: '疑問', color: 'grey' },
      { time: '4:00', emotion: '理解', color: 'info' },
      { time: '6:00', emotion: '検討', color: 'grey' },
      { time: '7:03', emotion: '了解', color: 'info' },
    ],
    keywords: [
      { text: 'サービス概要', weight: 3 }, { text: '料金体系', weight: 2 },
      { text: '個人プラン', weight: 2 }, { text: '解約条件', weight: 1 },
    ],
    actionItems: [
      { id: 1, text: '概要資料のメール送付', done: false },
      { id: 2, text: '1週間後フォロー架電', done: false },
    ],
    qualityScores: { manner: 2, resolution: 3, clarity: 2, empathy: 2 },
  },
]

const CALL_RECORDS = [
  ...BILLING_RECORDS, ...CONTRACT_RECORDS,
  ...TECH_RECORDS, ...COMPLAINT_RECORDS, ...GENERAL_RECORDS,
]

export function useVoiceAnalysis() {
  // state
  const keyword = ref('')
  const dateStart = ref('')
  const dateEnd = ref('')
  const selectedOperators = ref([])
  const sentimentRange = ref([0, 100])
  const selectedDuration = ref(null)
  const selectedResults = ref([])
  const selectedCategories = ref([])
  const isSearching = ref(false)

  // computed
  const filteredRecords = computed(() => {
    let records = [...CALL_RECORDS]

    if (keyword.value) {
      const kw = keyword.value.toLowerCase()
      records = records.filter(r =>
        r.summary.toLowerCase().includes(kw) ||
        r.fullSummary.toLowerCase().includes(kw) ||
        r.customer.includes(kw) ||
        r.operator.includes(kw)
      )
    }
    if (dateStart.value) {
      records = records.filter(r => r.date >= dateStart.value)
    }
    if (dateEnd.value) {
      records = records.filter(r => r.date <= dateEnd.value + ' 23:59')
    }
    if (selectedOperators.value.length > 0) {
      records = records.filter(r => selectedOperators.value.includes(r.operator))
    }
    records = records.filter(r =>
      r.sentimentScore >= sentimentRange.value[0] &&
      r.sentimentScore <= sentimentRange.value[1]
    )
    if (selectedDuration.value === 'short') {
      records = records.filter(r => r.duration < 300)
    } else if (selectedDuration.value === 'medium') {
      records = records.filter(r => r.duration >= 300 && r.duration <= 900)
    } else if (selectedDuration.value === 'long') {
      records = records.filter(r => r.duration > 900)
    }
    if (selectedResults.value.length > 0) {
      records = records.filter(r => selectedResults.value.includes(r.result))
    }
    if (selectedCategories.value.length > 0) {
      records = records.filter(r => selectedCategories.value.includes(r.category))
    }
    return records
  })

  const summaryStats = computed(() => {
    const recs = filteredRecords.value
    const count = recs.length
    const avgSentiment = count
      ? Math.round(recs.reduce((s, r) => s + r.sentimentScore, 0) / count)
      : 0
    const warningCount = recs.filter(r => r.sentimentScore < 40).length
    const avgDuration = count
      ? Math.round(recs.reduce((s, r) => s + r.duration, 0) / count)
      : 0
    return { count, avgSentiment, warningCount, avgDuration }
  })

  // methods
  function search() {
    isSearching.value = true
    setTimeout(() => { isSearching.value = false }, 400)
  }

  function clearFilters() {
    keyword.value = ''
    dateStart.value = ''
    dateEnd.value = ''
    selectedOperators.value = []
    sentimentRange.value = [0, 100]
    selectedDuration.value = null
    selectedResults.value = []
    selectedCategories.value = []
  }

  function getSentimentColor(score) {
    if (score >= 70) return 'success'
    if (score >= 40) return 'warning'
    return 'error'
  }

  function getResultColor(result) {
    const map = { '解決': 'success', '未解決': 'error', 'エスカレーション': 'warning', 'フォロー中': 'info' }
    return map[result] || 'grey'
  }

  function formatDuration(seconds) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${String(s).padStart(2, '0')}`
  }

  function truncateText(text, len) {
    return text.length > len ? text.substring(0, len) + '...' : text
  }

  function getKeywordSize(weight) {
    if (weight >= 3) return 'large'
    if (weight >= 2) return 'default'
    return 'small'
  }

  return {
    keyword, dateStart, dateEnd, selectedOperators, sentimentRange,
    selectedDuration, selectedResults, selectedCategories, isSearching,
    operators: OPERATORS, categories: CATEGORIES,
    resultOptions: RESULT_OPTIONS, durationOptions: DURATION_OPTIONS,
    qualityLabels: QUALITY_LABELS, headers: HEADERS,
    filteredRecords, summaryStats,
    search, clearFilters, getSentimentColor, getResultColor,
    formatDuration, truncateText, getKeywordSize,
  }
}
