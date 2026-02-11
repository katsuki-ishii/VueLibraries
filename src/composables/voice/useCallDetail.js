import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const CALL_DETAILS = [
  {
    id: 1,
    datetime: '2026-02-10 14:23',
    operator: { name: '田中太郎', initials: 'TT' },
    customer: '石井 正',
    duration: '7:03',
    result: { label: '解決', color: 'success' },
    emotionScore: 82,
    aiSummary: 'お客様より請求書の金額に誤りがあるとのお問い合わせ。\n確認の結果、先月のプラン変更が請求に反映されていないことが判明。\n請求書の再発行を手配し、差額2,400円の返金処理を実施。\n翌営業日までに修正済み請求書をメール送付する旨を案内。\nお客様は対応に満足され、通話を終了。',
    conversation: [
      { speaker: 'operator', text: 'お電話ありがとうございます。カスタマーサポートの田中でございます。', time: '0:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '石井ですが、今月届いた請求書の金額がおかしいんですけど。先月プラン変更したはずなのに。', time: '0:12', emotion: '不満', emotionColor: 'warning', flagText: '' },
      { speaker: 'operator', text: 'ご不便をおかけして申し訳ございません。お客様番号をお伺いできますでしょうか。', time: '0:25', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'B-3421です。', time: '0:38', emotion: '不満', emotionColor: 'warning', flagText: '' },
      { speaker: 'operator', text: '確認いたします。少々お待ちください。…お待たせしました。確認の結果、先月のプラン変更が請求に反映されておりませんでした。大変申し訳ございません。', time: '1:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'やっぱりそうですか。ちゃんと処理してくださいよ。', time: '1:45', emotion: '不満', emotionColor: 'warning', flagText: '顧客の不満が明確に — プラン変更未反映への不信' },
      { speaker: 'operator', text: '重ねてお詫び申し上げます。ただちに請求書の再発行を手配いたします。差額の2,400円はご返金とさせていただきますが、口座振込でよろしいでしょうか。', time: '2:00', emotion: '共感的', emotionColor: 'primary', flagText: '' },
      { speaker: 'customer', text: 'はい、返金でお願いします。', time: '2:30', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'かしこまりました。3〜5営業日でお振込みとなります。修正済みの請求書は翌営業日中にメールでお送りいたします。', time: '2:45', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'わかりました。今後はこういうことがないようにしてくださいね。', time: '3:15', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'はい、再発防止に努めてまいります。他にご不明点はございますか。', time: '3:30', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '大丈夫です。よろしくお願いします。', time: '3:45', emotion: '満足', emotionColor: 'success', flagText: '' },
      { speaker: 'operator', text: 'お電話ありがとうございました。田中が承りました。失礼いたします。', time: '3:55', emotion: '冷静', emotionColor: 'info', flagText: '' },
    ],
    sentimentTimeline: [
      { time: '0:00', label: '中立', color: 'grey' },
      { time: '0:12', label: '不満', color: 'warning' },
      { time: '1:45', label: '不満', color: 'warning' },
      { time: '2:30', label: '中立', color: 'grey' },
      { time: '3:45', label: '満足', color: 'success' },
    ],
    turningPoint: { time: '2:00', description: '返金対応の提案で不満→中立に改善' },
    customerEmotions: [
      { name: '満足', percentage: 20, color: 'success' },
      { name: '中立', percentage: 35, color: 'grey' },
      { name: '不満', percentage: 40, color: 'warning' },
      { name: '怒り', percentage: 5, color: 'error' },
    ],
    operatorEmotions: [
      { name: '共感的', percentage: 25, color: 'primary' },
      { name: '冷静', percentage: 60, color: 'info' },
      { name: '事務的', percentage: 15, color: 'grey' },
    ],
    complianceItems: [
      { label: 'オープニング挨拶「お電話ありがとうございます」', isPassed: true },
      { label: '顧客本人確認（お客様番号確認）', isPassed: true },
      { label: '個人情報取扱いの同意確認', isPassed: true },
      { label: '復唱確認（要件の繰り返し）', isPassed: true },
      { label: 'クロージング「他にご不明点はございますか」', isPassed: true },
      { label: '担当者名の名乗り', isPassed: true },
    ],
    complianceScore: { passed: 6, total: 6 },
    keywords: [
      { text: '請求書', size: 'large' },
      { text: '金額誤り', size: 'large' },
      { text: '再発行', size: 'default' },
      { text: '返金', size: 'default' },
      { text: 'プラン変更', size: 'default' },
      { text: '差額2400円', size: 'small' },
    ],
    topicFlow: ['金額確認', 'プラン変更確認', '原因特定', '返金提案', '手続き完了'],
    overallQuality: 85,
    qualityItems: [
      { name: '応対マナー', score: 4.0, average: 3.8 },
      { name: '問題解決力', score: 5.0, average: 3.5 },
      { name: '説明の明確さ', score: 4.0, average: 3.6 },
      { name: '共感力', score: 4.0, average: 3.5 },
    ],
    qualityAlert: '',
    customerActions: [
      { text: '修正済み請求書のメール送付 — 翌営業日中', priority: { label: '高', color: 'error' }, deadline: '本日中', isChecked: false },
      { text: '差額2,400円の返金処理 — 口座振込', priority: { label: '高', color: 'error' }, deadline: '本日中', isChecked: false },
      { text: '返金完了後のフォロー架電', priority: { label: '低', color: 'info' }, deadline: '5営業日以内', isChecked: false },
    ],
    skillActions: [
      { text: 'プラン変更反映の確認手順を再徹底', reason: '請求反映漏れの再発防止' },
    ],
    managerNote: '田中OPの対応は丁寧で迅速。プラン変更が請求に反映されなかった件はシステム連携の問題の可能性あり。\n請求部門と連携し、プラン変更時の反映フローを確認すること。',
  },
  {
    id: 2,
    datetime: '2026-02-09 10:45',
    operator: { name: '佐藤健一', initials: 'SK' },
    customer: '吉田 明美',
    duration: '6:07',
    result: { label: '解決', color: 'success' },
    emotionScore: 68,
    aiSummary: 'お客様より毎月の引き落とし日を25日から月末に変更したいとの要望。\nシステム上翌月からの適用となる旨を説明。\n変更手続きを完了し、確認書をメールで送付済み。\nお客様は翌月適用に少し不満があったが、最終的に了承。',
    conversation: [
      { speaker: 'operator', text: 'お電話ありがとうございます。佐藤でございます。', time: '0:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '吉田です。引き落とし日を変更したいのですが。', time: '0:10', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'かしこまりました。お客様番号をお伺いしてもよろしいでしょうか。', time: '0:18', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'C-5567です。今25日引き落としなんですけど、月末に変えられますか？', time: '0:30', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: '確認いたします。…はい、月末への変更は可能です。ただ、システムの都合上、翌月からの適用となります。', time: '1:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'え、今月からは無理なんですか？給料日の関係で早く変えたいんですけど。', time: '1:30', emotion: '不満', emotionColor: 'warning', flagText: '即時変更の期待と実際のギャップ' },
      { speaker: 'operator', text: '申し訳ございません。引き落とし日の変更には金融機関との連携が必要で、最短でも翌月からの適用となります。', time: '1:50', emotion: '事務的', emotionColor: 'grey', flagText: '' },
      { speaker: 'customer', text: 'そうですか…まあ仕方ないですね。じゃあ翌月からでお願いします。', time: '2:15', emotion: '了承', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'かしこまりました。変更手続きを行います。確認書をメールでお送りしますので、内容をご確認ください。', time: '2:30', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'はい、お願いします。', time: '2:50', emotion: '中立', emotionColor: 'grey', flagText: '' },
    ],
    sentimentTimeline: [
      { time: '0:00', label: '中立', color: 'grey' },
      { time: '1:30', label: '不満', color: 'warning' },
      { time: '2:15', label: '了承', color: 'grey' },
      { time: '2:50', label: '中立', color: 'grey' },
    ],
    turningPoint: { time: '1:30', description: '翌月適用の制約に不満を表明' },
    customerEmotions: [
      { name: '満足', percentage: 10, color: 'success' },
      { name: '中立', percentage: 50, color: 'grey' },
      { name: '不満', percentage: 35, color: 'warning' },
      { name: '怒り', percentage: 5, color: 'error' },
    ],
    operatorEmotions: [
      { name: '共感的', percentage: 10, color: 'primary' },
      { name: '冷静', percentage: 55, color: 'info' },
      { name: '事務的', percentage: 35, color: 'grey' },
    ],
    complianceItems: [
      { label: 'オープニング挨拶「お電話ありがとうございます」', isPassed: true },
      { label: '顧客本人確認（お客様番号確認）', isPassed: true },
      { label: '個人情報取扱いの同意確認', isPassed: false },
      { label: '復唱確認（要件の繰り返し）', isPassed: true },
      { label: 'クロージング「他にご不明点はございますか」', isPassed: false },
      { label: '担当者名の名乗り', isPassed: true },
    ],
    complianceScore: { passed: 4, total: 6 },
    keywords: [
      { text: '引き落とし日', size: 'large' },
      { text: '変更手続き', size: 'default' },
      { text: '翌月適用', size: 'default' },
      { text: '確認書', size: 'small' },
      { text: '月末', size: 'small' },
    ],
    topicFlow: ['変更希望受付', '制約説明', '了承確認', '手続き実施', '確認書送付'],
    overallQuality: 70,
    qualityItems: [
      { name: '応対マナー', score: 3.0, average: 3.8 },
      { name: '問題解決力', score: 4.0, average: 3.5 },
      { name: '説明の明確さ', score: 4.0, average: 3.6 },
      { name: '共感力', score: 3.0, average: 3.5 },
    ],
    qualityAlert: '応対マナーと共感力が平均を下回っています。お客様の不満に対する共感表現を強化してください。',
    customerActions: [
      { text: '引き落とし日変更の確認書メール送付', priority: { label: '高', color: 'error' }, deadline: '本日中', isChecked: false },
      { text: '翌月適用の社内処理完了確認', priority: { label: '中', color: 'warning' }, deadline: '2営業日以内', isChecked: false },
    ],
    skillActions: [
      { text: 'クロージング挨拶の徹底', reason: 'コンプライアンスチェック: クロージング未実施' },
      { text: '共感表現の研修受講を推奨', reason: '共感力スコア3.0（基準3.5以上）' },
    ],
    managerNote: '佐藤OPは手続き自体は正確だが、お客様の不満への共感が不足。\n翌月適用の制約を伝える際に代替案の提示や共感の言葉があると改善される。',
  },
  {
    id: 3,
    datetime: '2026-02-08 16:30',
    operator: { name: '中村亮太', initials: 'NR' },
    customer: '前田 隆',
    duration: '10:12',
    result: { label: 'フォロー中', color: 'info' },
    emotionScore: 45,
    aiSummary: 'お客様より請求明細に見覚えのない項目が3件あるとのお問い合わせ。\n1件はオプション自動更新と判明したが、残り2件は調査が必要。\n経理部門に確認依頼を出し、3営業日以内に回答する旨をお伝え。\nお客様は繰り返しの問い合わせに苛立ちを見せ、即時解決を求めたが叶わず。\n事前通知なしのオプション自動更新について強い不満を表明。\n個人情報取扱いの同意確認および担当者名の名乗りが欠落。',
    conversation: [
      { speaker: 'operator', text: 'お電話ありがとうございます。中村でございます。', time: '0:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '前田ですが、請求明細に身に覚えのない項目が3つもあるんですけど、どういうことですか？', time: '0:15', emotion: '困惑', emotionColor: 'warning', flagText: '' },
      { speaker: 'operator', text: 'お客様番号をお伺いできますか。', time: '0:30', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'D-8901。先月も似たようなことがあって電話したんですよ。いい加減にしてくれませんか。', time: '0:45', emotion: '苛立ち', emotionColor: 'error', flagText: '2回目の同様の問い合わせ — 対応履歴の確認が必要' },
      { speaker: 'operator', text: '確認いたします。少々お待ちください。…1件目はセキュリティオプションの自動更新です。無料トライアル期間終了後に自動で有料に切り替わったものです。', time: '1:30', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'そんなの知らないよ。勝手に有料にされても困る。事前に連絡してくれないと。', time: '2:15', emotion: '怒り', emotionColor: 'error', flagText: 'オプション自動更新の通知不足に対する怒り' },
      { speaker: 'operator', text: '申し訳ございません。残りの2件については、こちらでも原因がすぐには特定できません。経理部門に確認を依頼いたします。', time: '2:45', emotion: '事務的', emotionColor: 'grey', flagText: '' },
      { speaker: 'customer', text: 'また待たされるんですか？先月もそう言われて結局1週間かかったんですよ。', time: '3:15', emotion: '怒り', emotionColor: 'error', flagText: '' },
      { speaker: 'operator', text: '前回のご対応についてもお詫び申し上げます。今回は3営業日以内に必ずご回答いたします。', time: '3:45', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '3営業日？もっと早くできないんですか？毎月こんなことされたら契約続けられないですよ。', time: '4:20', emotion: '怒り', emotionColor: 'error', flagText: '解約示唆 — 顧客維持のリスク' },
      { speaker: 'operator', text: '大変申し訳ございません。最優先で対応いたします。自動更新のオプションについては、今すぐ解除手続きを行いますがよろしいでしょうか。', time: '4:50', emotion: '焦り', emotionColor: 'warning', flagText: '' },
      { speaker: 'customer', text: 'もちろん解除してください。それと、先月の分も返金してもらえるんですよね？', time: '5:20', emotion: '不満', emotionColor: 'warning', flagText: '' },
      { speaker: 'operator', text: 'オプション解除は完了しました。返金については経理部門と併せて確認し、3営業日以内にご連絡いたします。', time: '5:50', emotion: '冷静', emotionColor: 'info', flagText: '' },
    ],
    sentimentTimeline: [
      { time: '0:00', label: '困惑', color: 'warning' },
      { time: '0:45', label: '苛立ち', color: 'error' },
      { time: '2:15', label: '怒り', color: 'error' },
      { time: '4:20', label: '怒り', color: 'error' },
      { time: '5:20', label: '不満', color: 'warning' },
    ],
    turningPoint: { time: '2:15', description: 'オプション自動更新の事前通知がなかったことで怒りに変化' },
    customerEmotions: [
      { name: '満足', percentage: 0, color: 'success' },
      { name: '中立', percentage: 10, color: 'grey' },
      { name: '不満', percentage: 35, color: 'warning' },
      { name: '怒り', percentage: 45, color: 'error' },
      { name: '困惑', percentage: 10, color: 'warning' },
    ],
    operatorEmotions: [
      { name: '共感的', percentage: 5, color: 'primary' },
      { name: '冷静', percentage: 50, color: 'info' },
      { name: '焦り', percentage: 15, color: 'warning' },
      { name: '事務的', percentage: 30, color: 'grey' },
    ],
    complianceItems: [
      { label: 'オープニング挨拶「お電話ありがとうございます」', isPassed: true },
      { label: '顧客本人確認（お客様番号確認）', isPassed: true },
      { label: '個人情報取扱いの同意確認', isPassed: false },
      { label: '復唱確認（要件の繰り返し）', isPassed: true },
      { label: 'クロージング「他にご不明点はございますか」', isPassed: true },
      { label: '担当者名の名乗り', isPassed: false },
    ],
    complianceScore: { passed: 4, total: 6 },
    keywords: [
      { text: '明細不明', size: 'large' },
      { text: 'オプション自動更新', size: 'large' },
      { text: '経理確認', size: 'default' },
      { text: '返金', size: 'default' },
      { text: '調査中', size: 'small' },
      { text: '事前通知', size: 'small' },
      { text: '2回目問合せ', size: 'small' },
    ],
    topicFlow: ['明細確認', '不明項目特定', '自動更新説明', '不満表明', '調査依頼', '解除対応'],
    overallQuality: 52,
    qualityItems: [
      { name: '応対マナー', score: 3.0, average: 3.8 },
      { name: '問題解決力', score: 2.0, average: 3.5 },
      { name: '説明の明確さ', score: 3.0, average: 3.6 },
      { name: '共感力', score: 2.0, average: 3.5 },
    ],
    qualityAlert: '共感力が過去平均を下回っています（2.0 vs 平均3.5）。クレーム対応時の共感表現を強化してください。',
    customerActions: [
      { text: '顧客への折り返し架電（3営業日以内）— 不明項目2件の調査結果報告', priority: { label: '高', color: 'error' }, deadline: '3営業日以内', isChecked: false },
      { text: '経理部門への確認依頼 — 不明項目2件の調査', priority: { label: '高', color: 'error' }, deadline: '本日中', isChecked: false },
      { text: 'オプション自動更新分の返金処理', priority: { label: '中', color: 'warning' }, deadline: '2営業日以内', isChecked: false },
    ],
    skillActions: [
      { text: 'クレーム対応研修の受講を推奨', reason: '共感力スコア2.0（基準3.0以上）' },
      { text: '優秀対応事例 #A-0142 を参考に', reason: '同カテゴリで感情スコア92' },
      { text: '請求明細の読み方勉強会', reason: '不明項目の即時説明ができなかった' },
    ],
    managerNote: '前田様は2回目の同種問い合わせ。前回対応履歴が引き継がれていない可能性あり。\n中村OPの共感表現が不足しており、お客様の怒りを十分に受け止められていない。\nオプション自動更新の事前通知プロセスの見直しが急務。',
  },
  {
    id: 4,
    datetime: '2026-02-08 11:15',
    operator: { name: '渡辺由美', initials: 'WY' },
    customer: '木村 恵子',
    duration: '4:58',
    result: { label: '解決', color: 'success' },
    emotionScore: 71,
    aiSummary: 'お客様より同月に2回引き落としがあったとのお問い合わせ。\n調査の結果、システムエラーによる二重請求と判明。\n即時返金処理を実施し、3〜5営業日で口座に反映される旨を案内。\nお詫びとして翌月利用料の10%割引を適用。\nお客様は迅速な対応に満足。',
    conversation: [
      { speaker: 'operator', text: 'お電話ありがとうございます。カスタマーサポートの渡辺でございます。', time: '0:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '木村です。今月の引き落としが2回あったんですけど、おかしくないですか？', time: '0:10', emotion: '怒り', emotionColor: 'error', flagText: '' },
      { speaker: 'operator', text: 'それは大変ご迷惑をおかけしております。すぐに確認いたしますので、お客様番号をお伺いできますか。', time: '0:20', emotion: '共感的', emotionColor: 'primary', flagText: '' },
      { speaker: 'customer', text: 'E-2234です。2月5日と2月8日に同じ金額が引き落とされてます。', time: '0:35', emotion: '怒り', emotionColor: 'error', flagText: '' },
      { speaker: 'operator', text: '確認いたしました。大変申し訳ございません。システムエラーにより二重請求が発生しておりました。ただちに返金処理を行います。', time: '1:15', emotion: '共感的', emotionColor: 'primary', flagText: '' },
      { speaker: 'customer', text: 'やっぱりそちらのミスですよね。いつ返金されますか？', time: '1:40', emotion: '不満', emotionColor: 'warning', flagText: '' },
      { speaker: 'operator', text: '3〜5営業日でお客様の口座にお振込みいたします。また、ご迷惑をおかけしたお詫びとして、翌月のご利用料金から10%割引させていただきます。', time: '2:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'そうしてもらえるならありがたいです。でもこういうエラーは困りますよ。', time: '2:30', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'おっしゃる通りです。システム部門に報告し、再発防止に努めます。他にご不明点はございますか。', time: '2:50', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '大丈夫です。迅速に対応してくれてありがとう。', time: '3:05', emotion: '満足', emotionColor: 'success', flagText: '' },
    ],
    sentimentTimeline: [
      { time: '0:00', label: '怒り', color: 'error' },
      { time: '1:15', label: '不満', color: 'warning' },
      { time: '2:30', label: '中立', color: 'grey' },
      { time: '3:05', label: '満足', color: 'success' },
    ],
    turningPoint: { time: '1:15', description: '原因特定と迅速な返金対応で怒り→不満に改善' },
    customerEmotions: [
      { name: '満足', percentage: 20, color: 'success' },
      { name: '中立', percentage: 25, color: 'grey' },
      { name: '不満', percentage: 30, color: 'warning' },
      { name: '怒り', percentage: 25, color: 'error' },
    ],
    operatorEmotions: [
      { name: '共感的', percentage: 40, color: 'primary' },
      { name: '冷静', percentage: 50, color: 'info' },
      { name: '事務的', percentage: 10, color: 'grey' },
    ],
    complianceItems: [
      { label: 'オープニング挨拶「お電話ありがとうございます」', isPassed: true },
      { label: '顧客本人確認（お客様番号確認）', isPassed: true },
      { label: '個人情報取扱いの同意確認', isPassed: true },
      { label: '復唱確認（要件の繰り返し）', isPassed: true },
      { label: 'クロージング「他にご不明点はございますか」', isPassed: true },
      { label: '担当者名の名乗り', isPassed: true },
    ],
    complianceScore: { passed: 6, total: 6 },
    keywords: [
      { text: '二重請求', size: 'large' },
      { text: 'システムエラー', size: 'large' },
      { text: '返金', size: 'default' },
      { text: '割引', size: 'default' },
      { text: '口座振込', size: 'small' },
    ],
    topicFlow: ['二重引落報告', '原因調査', '返金対応', '割引提案', '再発防止'],
    overallQuality: 82,
    qualityItems: [
      { name: '応対マナー', score: 4.0, average: 3.8 },
      { name: '問題解決力', score: 4.0, average: 3.5 },
      { name: '説明の明確さ', score: 3.0, average: 3.6 },
      { name: '共感力', score: 3.0, average: 3.5 },
    ],
    qualityAlert: '',
    customerActions: [
      { text: '返金処理の完了確認', priority: { label: '高', color: 'error' }, deadline: '本日中', isChecked: false },
      { text: '翌月10%割引の適用手続き', priority: { label: '中', color: 'warning' }, deadline: '2営業日以内', isChecked: false },
    ],
    skillActions: [
      { text: '二重請求対応の優秀事例として共有可能', reason: '迅速な原因特定と割引提案が高評価' },
    ],
    managerNote: '渡辺OPの対応は迅速かつ適切。二重請求というシステム起因の問題に対して、返金+割引の提案で顧客満足度を回復させた。\nシステムエラーの原因調査をシステム部門に依頼済みか確認すること。',
  },
  {
    id: 5,
    datetime: '2026-02-07 09:30',
    operator: { name: '鈴木花子', initials: 'SH' },
    customer: '林 大輔',
    duration: '4:05',
    result: { label: '解決', color: 'success' },
    emotionScore: 88,
    aiSummary: 'お客様より支払い方法の変更希望。\nクレジットカードから口座振替への切替手続きを実施。\n口座情報を確認し、翌月から口座振替に変更。\n手続き完了の確認メールを送付済み。\nお客様は丁寧な対応に感謝を表明。',
    conversation: [
      { speaker: 'operator', text: 'お電話ありがとうございます。鈴木でございます。', time: '0:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '林です。支払い方法をクレジットカードから口座振替に変更したいんですが。', time: '0:10', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'かしこまりました。お客様番号をお伺いしてもよろしいでしょうか。', time: '0:18', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'F-1190です。', time: '0:25', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: '林様、確認が取れました。口座振替への変更ですね。ご利用の金融機関名と口座番号をお伺いできますか。', time: '0:45', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'みずほ銀行の普通口座で、口座番号は1234567です。', time: '1:00', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'ありがとうございます。みずほ銀行、普通口座、1234567番で登録いたします。翌月から口座振替に切り替わります。', time: '1:20', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: '今月分はまだクレジットカードで引き落とされるんですか？', time: '1:45', emotion: '中立', emotionColor: 'grey', flagText: '' },
      { speaker: 'operator', text: 'はい、今月分は従来通りクレジットカードでのお支払いとなります。翌月以降が口座振替です。確認メールをお送りしますのでご確認ください。', time: '2:00', emotion: '冷静', emotionColor: 'info', flagText: '' },
      { speaker: 'customer', text: 'わかりました。丁寧にありがとうございます。', time: '2:20', emotion: '満足', emotionColor: 'success', flagText: '' },
    ],
    sentimentTimeline: [
      { time: '0:00', label: '中立', color: 'grey' },
      { time: '1:00', label: '中立', color: 'grey' },
      { time: '2:20', label: '満足', color: 'success' },
    ],
    turningPoint: null,
    customerEmotions: [
      { name: '満足', percentage: 35, color: 'success' },
      { name: '中立', percentage: 60, color: 'grey' },
      { name: '不満', percentage: 5, color: 'warning' },
    ],
    operatorEmotions: [
      { name: '共感的', percentage: 15, color: 'primary' },
      { name: '冷静', percentage: 75, color: 'info' },
      { name: '事務的', percentage: 10, color: 'grey' },
    ],
    complianceItems: [
      { label: 'オープニング挨拶「お電話ありがとうございます」', isPassed: true },
      { label: '顧客本人確認（お客様番号確認）', isPassed: true },
      { label: '個人情報取扱いの同意確認', isPassed: true },
      { label: '復唱確認（要件の繰り返し）', isPassed: true },
      { label: 'クロージング「他にご不明点はございますか」', isPassed: false },
      { label: '担当者名の名乗り', isPassed: true },
    ],
    complianceScore: { passed: 5, total: 6 },
    keywords: [
      { text: '支払い方法', size: 'large' },
      { text: '口座振替', size: 'large' },
      { text: 'クレジットカード', size: 'default' },
      { text: '切替', size: 'default' },
      { text: 'みずほ銀行', size: 'small' },
    ],
    topicFlow: ['変更希望受付', '本人確認', '口座情報確認', '手続き完了', '確認メール送付'],
    overallQuality: 90,
    qualityItems: [
      { name: '応対マナー', score: 5.0, average: 3.8 },
      { name: '問題解決力', score: 5.0, average: 3.5 },
      { name: '説明の明確さ', score: 4.0, average: 3.6 },
      { name: '共感力', score: 4.0, average: 3.5 },
    ],
    qualityAlert: '',
    customerActions: [
      { text: '口座振替の社内処理完了確認', priority: { label: '中', color: 'warning' }, deadline: '2営業日以内', isChecked: false },
      { text: '手続き完了確認メール送付', priority: { label: '高', color: 'error' }, deadline: '本日中', isChecked: false },
    ],
    skillActions: [
      { text: '優秀対応事例として社内共有を推奨', reason: '感情スコア88、品質スコア90の高評価対応' },
    ],
    managerNote: '鈴木OPの対応は模範的。簡潔かつ正確な手続き案内で顧客満足度が高い。\nクロージング挨拶が欠けた点のみ改善が必要。',
  },
]

export function useCallDetail() {
  const route = useRoute()
  const router = useRouter()

  // state
  const isLoading = ref(true)
  const callDetail = ref(null)
  const isNotFound = ref(false)
  const managerNote = ref('')

  // computed
  const complianceRate = computed(() => {
    if (!callDetail.value) return 0
    const { passed, total } = callDetail.value.complianceScore
    return Math.round((passed / total) * 100)
  })

  // methods
  function loadCallDetail() {
    isLoading.value = true
    const id = Number(route.params.id)
    setTimeout(() => {
      const found = CALL_DETAILS.find(c => c.id === id)
      if (found) {
        callDetail.value = found
        managerNote.value = found.managerNote
      } else {
        isNotFound.value = true
      }
      isLoading.value = false
    }, 600)
  }

  function handleBackToList() {
    router.push('/voice-analysis')
  }

  // lifecycle
  onMounted(() => loadCallDetail())

  return {
    isLoading,
    callDetail,
    isNotFound,
    managerNote,
    complianceRate,
    handleBackToList,
  }
}
