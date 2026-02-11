import{p as g,Q as j,E as P,P as pe,_ as ue,o as r,c as p,a as n,t as _,h as d,q as e,R as xe,J as z,N as Q,w as C,K as W,l as L,T as $e,M as D,z as T,U as fe,H as re,j as q,V as ge,W as de,F as Se,X as H,A as ae,L as Ae,y as le,Z as Ie,$ as me,a0 as Me,a1 as De}from"./index-C0oSGKyL.js";import{s as ee}from"./index-BhCLWLSf.js";import{s as Te}from"./index-BHPDUUPi.js";import{s as Ve,a as Le,b as Oe,c as Re}from"./index-CD0aJCOr.js";import{s as Ee}from"./index-RfqZ7qHk.js";import{s as oe}from"./index-BMlpZkUj.js";import"./index-CSPn3-Bj.js";import"./index-BlQ0ljKV.js";import"./index-vX0jUsk7.js";const ze=[{id:1,title:"製品仕様について",date:"2026-02-08",messageCount:4},{id:2,title:"安全衛生規則の確認",date:"2026-02-09",messageCount:2},{id:3,title:"新規プロジェクト計画",date:"2026-02-10",messageCount:2},{id:4,title:"システム移行計画の相談",date:"2026-02-10",messageCount:0}];function Ne(){const s=g(ze.map(l=>({...l}))),f=g(1);function b(){const l=Math.max(...s.value.map(a=>a.id))+1,t={id:l,title:"新規チャット",date:new Date().toISOString().split("T")[0],messageCount:0};return s.value.unshift(t),f.value=l,t}function h(l){return s.value.find(a=>a.id===l)?(f.value=l,!0):!1}function S(l){if(s.value.length<=1)return!1;const t=s.value.findIndex(a=>a.id===l);return t===-1?!1:(s.value.splice(t,1),f.value===l&&(f.value=s.value[0].id),!0)}function A(l,t){const a=s.value.find(u=>u.id===l);return a?(a.title=t,!0):!1}function w(l,t){const a=s.value.find(u=>u.id===l);a&&(a.messageCount=t)}return{sessions:s,currentSessionId:f,createSession:b,switchSession:h,deleteSession:S,renameSession:A,updateMessageCount:w}}let G=null;function Pe(){const s=g(!1),f=g(""),b=g(!0);function h(){G&&(clearInterval(G),G=null),s.value=!1,b.value=!0}function S(A,{onProgress:w,onComplete:l}={}){s.value=!0,f.value="",b.value=!1;let t=0;G=setInterval(()=>{t<A.length?(f.value=A.substring(0,t+1),t++,t%4===0&&w&&w()):(clearInterval(G),G=null,s.value=!1,setTimeout(()=>{b.value=!0,l&&l()},300))},50)}return{isAnimating:s,typingDisplayText:f,isReferencesVisible:b,stopTypingAnimation:h,startTypingAnimation:S}}const ve=[{content:"ご質問ありがとうございます。該当する情報を社内ドキュメントから検索しました。詳細は参照元をご確認ください。",references:[{document:"社内規定集_2026年版.pdf",page:45,score:91,documentContent:`第5章 勤務規定

5.1 勤務時間
標準勤務時間は1日8時間、週40時間とする。==フレックスタイム制度を導入している部署においては、コアタイム（10:00〜15:00）を除き、始業・終業時刻を従業員が決定できる。==

5.2 休暇制度
年次有給休暇は入社6ヶ月経過後に10日付与される。勤続年数に応じて最大20日まで増加する。==特別休暇として、慶弔休暇・リフレッシュ休暇（勤続5年ごとに5日）が別途付与される。==`,retrievedAt:"2026-02-10 14:30"},{document:"業務マニュアル_総務部.pdf",page:78,score:83,documentContent:`第8章 備品管理

8.1 申請手続き
備品の購入申請は、所属部署の部長承認を経て総務部に提出する。==予算5万円以上の備品については、経理部の事前承認も必要となる。==

8.2 在庫管理
消耗品の在庫管理は各フロアの備品担当者が月次で実施する。在庫数が最低保有数を下回った場合、自動的に発注リクエストが生成される。`,retrievedAt:"2026-02-10 14:30"}]},{content:"関連する情報が見つかりました。複数のドキュメントに記載がありますので、参照元で詳細をご確認いただけます。不明点があれば追加でお尋ねください。",references:[{document:"技術仕様書_v4.2.pdf",page:23,score:96,documentContent:`第3章 システムアーキテクチャ

3.1 全体構成
本システムはマイクロサービスアーキテクチャを採用し、各サービスはKubernetes上にデプロイされる。==API Gatewayを介した通信により、サービス間の疎結合を実現している。==

3.2 データフロー
ユーザーリクエストはロードバランサーを経由してAPI Gatewayに到達する。==認証・認可はOAuth 2.0 + JWTトークンにより処理され、各サービスは独立したデータストアを保持する。==`,retrievedAt:"2026-02-10 14:31"},{document:"設計ガイドライン.pdf",page:67,score:88,documentContent:`第7章 命名規則

7.1 変数名
キャメルケースを基本とする。==ブール型変数にはis/has/canのプレフィックスを付与し、意図を明確にする。==定数はアッパースネークケースで定義する。

7.2 関数名
動詞から始める。取得系はget/fetch、更新系はupdate/set、削除系はdelete/removeを使用する。`,retrievedAt:"2026-02-10 14:31"},{document:"品質管理基準.pdf",page:12,score:74,documentContent:`第2章 テスト基準

2.1 カバレッジ要件
==ユニットテストのカバレッジは80%以上を必須とする。==クリティカルパス（決済処理、認証フロー等）については100%を目標とする。

2.2 レビュー基準
すべてのプルリクエストは2名以上のレビュアー承認を必要とする。セキュリティ関連の変更には追加でセキュリティチームのレビューを受ける。`,retrievedAt:"2026-02-10 14:31"}]},{content:"お問い合わせの件について、過去の事例と照らし合わせて回答いたします。同様のケースでは以下の対応が推奨されています。",references:[{document:"事例集_2025年度.pdf",page:102,score:89,documentContent:`事例47: 大規模システム移行プロジェクト

概要
==レガシーシステムからクラウドネイティブ環境への移行を18ヶ月で完遂。==段階的移行アプローチにより、サービス停止時間をゼロに抑えた。

教訓
==移行前のデータ整合性チェックに十分な期間を確保することが成功の鍵であった。==テスト環境での並行稼働期間を当初計画の2倍に延長したことで、本番移行時の問題を事前に検出できた。`,retrievedAt:"2026-02-10 14:32"},{document:"FAQ集_最新版.pdf",page:34,score:82,documentContent:`Q: プロジェクト遅延が発生した場合の対応手順は？

A: 以下のステップで対応する。
==1. 遅延原因の特定と影響範囲の分析を48時間以内に実施する。==
2. ステークホルダーへの報告書を作成し、リスケジュール案を提示する。
3. 追加リソースの投入可否を検討する。
==4. 週次進捗レビューの頻度を日次に変更し、遅延回復までモニタリングを強化する。==`,retrievedAt:"2026-02-10 14:32"}]}];function Ue(s,f){const{showSuccess:b}=pe(),{isAnimating:h,typingDisplayText:S,isReferencesVisible:A,stopTypingAnimation:w,startTypingAnimation:l}=Pe(),{currentSessionId:t,updateMessageCount:a}=f,u=g(!0),y=g(!1),x=g(!1),I=g(""),$=g(!1),O=g([]),m=g(0),i=g({1:[{type:"user",content:"製品XYZ-100の耐荷重について教えてください。",timestamp:"14:23"},{type:"ai",content:"製品XYZ-100の最大耐荷重は500kgです。この値は安全率1.5を考慮した設計値となっており、実際の破壊荷重は750kg以上となります。使用環境が-10℃〜40℃の範囲であれば、この仕様値を保証できます。",timestamp:"14:23",feedback:null,references:[{document:"製品仕様書_XYZ-100_v2.3.pdf",page:12,score:95,documentContent:`第3章 構造強度

3.1 耐荷重仕様
==最大耐荷重は500kgとし、安全率1.5を考慮した設計値である。==実際の破壊荷重は750kg以上を保証する。

3.2 使用環境条件
==動作温度範囲: -10℃〜40℃==
湿度範囲: 20%〜85%（結露なきこと）
設置場所: 屋内使用を前提とする。屋外使用の場合は別途防水オプションが必要。`,retrievedAt:"2026-02-10 14:32"},{document:"安全性試験レポート_2025Q4.pdf",page:8,score:87,documentContent:`4. 荷重試験結果

4.1 静荷重試験
試験体3台に対し、段階的に荷重を増加させた。==500kg荷重時のたわみは基準値2mm以内（実測: 1.3mm, 1.5mm, 1.2mm）。==

4.2 繰返し荷重試験
==300kg荷重で10万回の繰返し試験を実施。すべての試験体で亀裂・永久変形なし。==疲労限度に対して十分な余裕がある。`,retrievedAt:"2026-02-10 14:32"},{document:"設計基準書_構造強度.pdf",page:34,score:72,documentContent:`6. 材料選定基準

6.1 主要構造部材
==主要構造部材にはSUS304ステンレス鋼を使用する。==降伏強度205MPa以上、引張強度520MPa以上のものを選定する。

6.2 表面処理
耐食性向上のため、電解研磨処理を施す。塩水噴霧試験500時間でさび発生なきことを品質基準とする。`,retrievedAt:"2026-02-10 14:32"}]},{type:"user",content:"温度範囲外での使用はどうなりますか？",timestamp:"14:25"},{type:"ai",content:"温度範囲外（-10℃未満、または40℃超過）での使用は推奨されません。低温環境では材料の脆性破壊リスクが高まり、高温環境では樹脂部品の変形や強度低下が発生する可能性があります。特殊環境での使用をご検討の場合は、別途ご相談ください。",timestamp:"14:25",feedback:null,references:[{document:"製品仕様書_XYZ-100_v2.3.pdf",page:15,score:92,documentContent:`第4章 環境条件

4.1 温度範囲
==推奨動作温度: -10℃〜40℃。この範囲外での使用は保証対象外となる。==

4.2 低温環境でのリスク
==-10℃未満では樹脂部品の脆性破壊リスクが増大する。==特にシール材の硬化により防水性能が低下する可能性がある。

4.3 高温環境でのリスク
==40℃超過では樹脂部品の変形・強度低下が発生する。==長時間の高温曝露は製品寿命を著しく短縮させる。`,retrievedAt:"2026-02-10 14:33"},{document:"材料特性データシート.pdf",page:3,score:88,documentContent:`2. 物性値一覧

2.1 SUS304 機械的性質
==引張強度: 520MPa以上、降伏強度: 205MPa以上==
伸び: 40%以上
硬さ: HV 187以下

2.2 温度依存性
==低温域（-196℃〜0℃）: オーステナイト系のため脆性遷移なし。ただし組合せ部品に注意。==
高温域: 500℃以上で酸化スケール発生。400℃以下での使用を推奨。`,retrievedAt:"2026-02-10 14:33"}]}],2:[{type:"user",content:"現場での保護具着用義務について確認したいです。",timestamp:"10:15"},{type:"ai",content:`労働安全衛生規則第539条により、建設現場では以下の保護具着用が義務付けられています：
1. ヘルメット（墜落・飛来落下の危険がある場所）
2. 安全靴（重量物取扱作業時）
3. 安全帯（高所作業時、2m以上）

違反した場合、事業者には50万円以下の罰金が科せられる可能性があります。`,timestamp:"10:16",feedback:null,references:[{document:"労働安全衛生規則_最新版.pdf",page:142,score:98,documentContent:`第539条 保護具の着用

==事業者は、墜落のおそれのある場所において作業を行うときは、当該作業に従事する労働者に保護帽を着用させなければならない。==

2. ==高さが2メートル以上の箇所で作業を行う場合は、安全帯（墜落制止用器具）の使用を義務付ける。==

3. 重量物の取扱作業においては、安全靴の着用を義務付ける。

罰則: ==本条に違反した事業者には、50万円以下の罰金が科せられることがある。==`,retrievedAt:"2026-02-10 10:16"},{document:"現場安全マニュアル_v3.1.pdf",page:22,score:85,documentContent:`3. 保護具チェックリスト

3.1 入場時確認事項
==現場入場前に以下の保護具を確認すること: ヘルメット、安全靴、安全帯、保護メガネ（溶接作業時）。==

3.2 点検頻度
==ヘルメットは使用開始から3年で交換。==安全帯は1年ごとに法定点検を受けること。使用前には必ずベルト・フックの損傷を目視確認する。`,retrievedAt:"2026-02-10 10:16"}]}],3:[{type:"user",content:"新規プロジェクトの予算計画テンプレートはありますか？",timestamp:"16:40"},{type:"ai",content:`はい、プロジェクト予算計画テンプレートは以下の2種類をご用意しています：

1. 簡易版（小規模プロジェクト向け）- 予算500万円以下
2. 詳細版（大規模プロジェクト向け）- 予算500万円超

どちらもExcel形式で、人件費・材料費・外注費・諸経費の各項目が含まれています。プロジェクト管理部に申請すれば取得可能です。`,timestamp:"16:41",feedback:null,references:[{document:"プロジェクト管理ガイドライン.pdf",page:56,score:94,documentContent:`第6章 予算計画

6.1 テンプレート種類
==プロジェクト予算計画テンプレートは2種類を用意している。==
- 簡易版: 予算500万円以下の小規模プロジェクト向け
- 詳細版: 予算500万円超の大規模プロジェクト向け

6.2 記載項目
==両テンプレートとも、人件費・材料費・外注費・諸経費の4区分で構成される。==詳細版では、さらにリスク予備費・マネジメント予備費の項目が追加される。`,retrievedAt:"2026-02-10 16:41"},{document:"予算管理規程.pdf",page:12,score:79,documentContent:`第3条 予算承認フロー

==予算500万円以下: 部長承認で執行可能。==
==予算500万円超〜2000万円以下: 本部長承認が必要。==
予算2000万円超: 取締役会の承認が必要。

第4条 予算変更
当初予算の10%を超える変更が生じた場合、再承認手続きを要する。`,retrievedAt:"2026-02-10 16:41"}]}]}),v=P(()=>i.value[t.value]||[]);async function R(){if(!I.value.trim()||x.value||h.value)return;const M={type:"user",content:I.value.trim(),timestamp:new Date().toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"})};i.value[t.value]||(i.value[t.value]=[]),i.value[t.value].push(M),a(t.value,i.value[t.value].length),I.value="",x.value=!0,await j(),s();const E=Math.random()*1e3+1e3;setTimeout(()=>{const B=ve[Math.floor(Math.random()*ve.length)],F={type:"ai",content:B.content,timestamp:new Date().toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit"}),references:B.references,feedback:null};i.value[t.value].push(F),x.value=!1,a(t.value,i.value[t.value].length),l(F.content,{onProgress:()=>j(()=>s()),onComplete:()=>j(()=>s())})},E)}function U(){I.value+=`
`}function te(){i.value[t.value]=[],a(t.value,0)}function ne(M){i.value[M]||(i.value[M]=[]),w(),x.value=!1}function X(M,E=0){O.value=M,m.value=E,$.value=!0}function se(){$.value=!1}function ie(M,E,B,F){const Z=i.value[t.value];!Z||!Z[M]||(Z[M].feedback={rating:E,comment:B,categories:F},b("フィードバックを送信しました"))}function Y(){setTimeout(()=>{u.value=!1,j(()=>s())},800)}function K(){w()}return{isLoading:u,isHistoryOpen:y,isTyping:x,userInput:I,currentMessages:v,isAnimating:h,typingDisplayText:S,isReferencesVisible:A,isDocumentViewerOpen:$,selectedDocuments:O,selectedDocumentIndex:m,sendMessage:R,addNewLine:U,clearMessages:te,loadSessionMessages:ne,openDocumentViewer:X,closeDocumentViewer:se,submitFeedback:ie,initializeChat:Y,cleanup:K}}const Be={class:"message-bubble-wrapper"},Fe={key:0,class:"message-row message-row-user"},He={class:"user-bubble"},Ge={class:"bubble-text"},je={class:"bubble-timestamp bubble-timestamp-right"},We={key:1,class:"message-row message-row-ai"},Xe={class:"ai-bubble-wrapper"},Ye={class:"ai-header"},Ze={class:"ai-bubble"},Je={class:"message-content"},Ke={key:0,class:"references-section"},Qe={class:"ref-header-text"},qe={class:"ref-list"},et=["onClick"],tt={class:"ref-info"},nt={class:"ref-doc-name"},st={class:"ref-meta"},it={class:"ai-footer"},at={class:"bubble-timestamp"},lt={class:"feedback-actions"},ot=["disabled"],ut=["disabled"],ct={class:"feedback-categories"},rt=["onClick"],dt={key:0,class:"pi pi-check",style:{"font-size":"0.75rem","margin-right":"4px"}},mt={key:2,class:"thinking-indicator"},vt={__name:"ChatMessageBubble",props:{message:{type:Object,required:!0},messageIndex:{type:Number,default:0},isLastMessage:{type:Boolean,default:!1},isTyping:{type:Boolean,default:!1},isAnimating:{type:Boolean,default:!1},typingDisplayText:{type:String,default:""},isReferencesVisible:{type:Boolean,default:!0}},emits:["open-document","submit-feedback"],setup(s,{emit:f}){const b=["回答が正確","参照元が適切","わかりやすい"],h=["回答が不正確","参照元が不適切","情報が古い"],S=s,A=f,w=g(null),l=g(null),t=g(!1),a=g(""),u=g([]),y=P(()=>{var m;return((m=S.message.feedback)==null?void 0:m.rating)||w.value}),x=P(()=>l.value==="positive"?b:h);function I(m){const i=u.value.indexOf(m);i>=0?u.value.splice(i,1):u.value.push(m)}function $(m){y.value||(l.value=m,a.value="",u.value=[],t.value=!0)}function O(m){w.value=l.value,A("submit-feedback",{messageIndex:S.messageIndex,rating:l.value,comment:m?"":a.value,categories:m?[]:[...u.value]}),t.value=!1}return(m,i)=>(r(),p("div",Be,[s.message.type==="user"?(r(),p("div",Fe,[n("div",He,[n("div",Ge,_(s.message.content),1),n("div",je,_(s.message.timestamp),1)])])):(r(),p("div",We,[n("div",Xe,[n("div",Ye,[d(e(xe),{icon:"pi pi-android",shape:"circle",class:"ai-avatar"}),i[6]||(i[6]=n("span",{class:"ai-name"},"AI Assistant",-1))]),n("div",Ze,[n("div",Je,[s.isAnimating&&s.isLastMessage?(r(),p(z,{key:0},[Q(_(s.typingDisplayText),1),i[7]||(i[7]=n("span",{class:"typing-cursor"},"|",-1))],64)):(r(),p(z,{key:1},[Q(_(s.message.content),1)],64))]),d($e,{name:"fade-ref"},{default:C(()=>[s.message.references&&s.message.references.length>0&&(!s.isLastMessage||s.isReferencesVisible)?(r(),p("div",Ke,[d(e(Ve),{value:null},{default:C(()=>[d(e(Le),{value:"refs"},{default:C(()=>[d(e(Oe),null,{default:C(()=>[i[8]||(i[8]=n("i",{class:"pi pi-file",style:{color:"var(--p-primary-color)","margin-right":"8px"}},null,-1)),n("span",Qe,"参照元（"+_(s.message.references.length)+"件）",1)]),_:1}),d(e(Re),null,{default:C(()=>[n("ul",qe,[(r(!0),p(z,null,W(s.message.references,(v,R)=>(r(),p("li",{key:R,class:"ref-item",onClick:U=>m.$emit("open-document",{documents:s.message.references,index:R})},[i[9]||(i[9]=n("i",{class:"pi pi-file-edit ref-icon"},null,-1)),n("div",tt,[n("div",nt,_(v.document),1),n("div",st,[Q(" ページ: "+_(v.page)+" ",1),d(e(ee),{value:v.score+"%",severity:"info",class:"ref-score-tag"},null,8,["value"])])])],8,et))),128))])]),_:1})]),_:1})]),_:1})])):L("",!0)]),_:1}),n("div",it,[n("div",at,_(s.message.timestamp),1),n("div",lt,[n("button",{class:D(["feedback-btn",{"feedback-btn-active":y.value==="positive"}]),disabled:y.value!==null,onClick:i[0]||(i[0]=v=>$("positive"))},[n("i",{class:D(y.value==="positive"?"pi pi-thumbs-up-fill":"pi pi-thumbs-up")},null,2)],10,ot),n("button",{class:D(["feedback-btn",{"feedback-btn-negative":y.value==="negative"}]),disabled:y.value!==null,onClick:i[1]||(i[1]=v=>$("negative"))},[n("i",{class:D(y.value==="negative"?"pi pi-thumbs-down-fill":"pi pi-thumbs-down")},null,2)],10,ut)])])])])])),d(e(fe),{visible:t.value,"onUpdate:visible":i[5]||(i[5]=v=>t.value=v),header:l.value==="positive"?"よかった点を教えてください":"改善点を教えてください",style:{width:"480px"},modal:"",closable:!1},{footer:C(()=>[d(e(T),{label:"スキップ",text:"",onClick:i[3]||(i[3]=v=>O(!0))}),d(e(T),{label:"送信",onClick:i[4]||(i[4]=v=>O(!1))})]),default:C(()=>[n("div",ct,[(r(!0),p(z,null,W(x.value,v=>(r(),p("button",{key:v,class:D(["category-chip",{"category-chip-selected":u.value.includes(v),"category-chip-positive":l.value==="positive","category-chip-negative":l.value==="negative"}]),onClick:R=>I(v)},[u.value.includes(v)?(r(),p("i",dt)):L("",!0),Q(" "+_(v),1)],10,rt))),128))]),d(e(Te),{modelValue:a.value,"onUpdate:modelValue":i[2]||(i[2]=v=>a.value=v),rows:"3",placeholder:"コメント（任意）",class:"feedback-textarea",fluid:""},null,8,["modelValue"])]),_:1},8,["visible","header"]),s.isTyping&&s.isLastMessage?(r(),p("div",mt,[d(e(ee),{severity:"info",class:"thinking-tag"},{default:C(()=>[...i[10]||(i[10]=[n("span",{class:"thinking-dots"},[n("span",{class:"dot"}),n("span",{class:"dot"}),n("span",{class:"dot"})],-1),n("span",{class:"thinking-label"},"考え中",-1)])]),_:1})])):L("",!0)]))}},pt=ue(vt,[["__scopeId","data-v-71e28701"]]),ft={class:"viewer-title"},gt={key:0,class:"doc-tabs"},bt=["onClick"],ht={class:"doc-meta"},yt={key:0,class:"doc-retrieved-at"},kt=["innerHTML"],wt={__name:"DocumentViewer",props:{modelValue:{type:Boolean,default:!1},documents:{type:Array,default:()=>[]},selectedIndex:{type:Number,default:0}},emits:["update:modelValue"],setup(s){const f=s,b=g(f.selectedIndex);re(()=>f.selectedIndex,t=>{b.value=t}),re(()=>f.modelValue,t=>{t&&(b.value=f.selectedIndex)});const h=P(()=>f.documents[b.value]||f.documents[0]||null),S=P(()=>{var a;const t=((a=h.value)==null?void 0:a.score)??0;return t>=80?"success":t>=60?"warn":"danger"}),A=P(()=>{var a;const t=((a=h.value)==null?void 0:a.documentContent)||"";return t?t.split(`
`).map(u=>/^\d+\.\d+\s/.test(u)?`<h4 class="doc-heading-sub">${w(u)}</h4>`:/^第\d+章/.test(u)?`<h3 class="doc-heading-main">${w(u)}</h3>`:u.trim()===""?"<br />":`<p class="doc-paragraph">${w(u).replace(/==(.*?)==/g,'<mark class="doc-highlight">$1</mark>')}</p>`).join(""):""});function w(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function l(t){if(!t)return"";const a=t.replace(/\.[^.]+$/,"");return a.length>16?a.slice(0,16)+"…":a}return(t,a)=>(r(),q(e(ge),{visible:s.modelValue,position:"right",style:{width:"480px"},class:"document-viewer-drawer","onUpdate:visible":a[0]||(a[0]=u=>t.$emit("update:modelValue",u))},{header:C(()=>{var u;return[n("span",ft,_(((u=h.value)==null?void 0:u.document)||"参照ドキュメント"),1)]}),default:C(()=>{var u,y,x;return[s.documents.length>1?(r(),p("div",gt,[(r(!0),p(z,null,W(s.documents,(I,$)=>(r(),p("button",{key:$,class:D(["doc-tab",{"doc-tab-active":b.value===$}]),onClick:O=>b.value=$},_(l(I.document)),11,bt))),128))])):L("",!0),n("div",ht,[d(e(ee),{value:"ページ "+((u=h.value)==null?void 0:u.page),severity:"secondary"},null,8,["value"]),d(e(ee),{value:"信頼度 "+((y=h.value)==null?void 0:y.score)+"%",severity:S.value},null,8,["value","severity"]),(x=h.value)!=null&&x.retrievedAt?(r(),p("span",yt," 取得: "+_(h.value.retrievedAt),1)):L("",!0)]),a[1]||(a[1]=n("hr",{class:"doc-divider"},null,-1)),d(e(Ee),{class:"doc-body-card"},{content:C(()=>[n("div",{class:"document-body",innerHTML:A.value},null,8,kt)]),_:1})]}),_:1},8,["visible"]))}},Ct=ue(wt,[["__scopeId","data-v-177de2bf"]]),_t={class:"chat-page"},xt={class:"session-list"},$t=["onClick"],St={class:"session-info"},At={class:"session-title"},It={class:"session-meta"},Mt={key:0},Dt=["onClick"],Tt={key:0,class:"messages-container"},Vt={key:1,class:"messages-container"},Lt={class:"floating-input-wrapper"},Ot={class:"input-actions-left"},Rt=["disabled"],Et={class:"input-actions-right"},zt={__name:"ChatPage",setup(s){const f=g(typeof window<"u"?window.innerWidth:1024),b=P(()=>f.value<600);function h(){f.value=window.innerWidth}typeof window<"u"&&window.addEventListener("resize",h),de(()=>{typeof window<"u"&&window.removeEventListener("resize",h)});const{showSuccess:S}=pe(),A=Ne(),{sessions:w,currentSessionId:l,createSession:t,switchSession:a,deleteSession:u}=A,y=g(null),x=g(!1),I=g(null);function $(){y.value&&(y.value.scrollTop=y.value.scrollHeight)}const{isLoading:O,isHistoryOpen:m,isTyping:i,userInput:v,currentMessages:R,isAnimating:U,typingDisplayText:te,isReferencesVisible:ne,isDocumentViewerOpen:X,selectedDocuments:se,selectedDocumentIndex:ie,sendMessage:Y,addNewLine:K,clearMessages:M,loadSessionMessages:E,openDocumentViewer:B,submitFeedback:F,initializeChat:Z,cleanup:be}=Ue($,A),N=Me({show:!1,sessionId:null});function he(){const k=I.value;k&&(k.style.height="auto",k.style.height=Math.min(k.scrollHeight,120)+"px")}function ye(k){N.sessionId=k,N.show=!0}function ke(){const k=N.sessionId,o=l.value===k,V=u(k);N.show=!1,V&&(o&&(E(l.value),j(()=>$())),S("会話を削除しました"))}function we(k){if(l.value===k){m.value=!1;return}a(k),E(k),m.value=!1,j(()=>$())}function ce(){t(),M(),m.value=!1,S("新しいチャットを開始しました")}function Ce({documents:k,index:o}){B(k,o)}function _e({messageIndex:k,rating:o,comment:V,categories:c}){F(k,o,V,c)}return Se(()=>Z()),de(()=>be()),(k,o)=>{const V=De("tooltip");return r(),p("div",_t,[d(e(ge),{visible:e(m),"onUpdate:visible":o[0]||(o[0]=c=>le(m)?m.value=c:null),position:"left",style:Ae({width:b.value?"100%":"320px"}),class:"history-drawer"},{header:C(()=>[...o[10]||(o[10]=[n("span",{class:"history-drawer-title"},"会話履歴",-1)])]),footer:C(()=>[d(e(T),{label:"新規チャット",icon:"pi pi-plus",onClick:ce,class:"new-chat-btn",fluid:""})]),default:C(()=>[n("ul",xt,[(r(!0),p(z,null,W(e(w),c=>(r(),p("li",{key:c.id,class:D(["session-item",{"session-item-active":e(l)===c.id}]),onClick:J=>we(c.id)},[n("i",{class:D(["pi pi-comments",{"session-icon-active":e(l)===c.id}])},null,2),n("div",St,[n("div",At,_(c.title),1),n("div",It,[n("span",null,_(c.date),1),c.messageCount>0?(r(),p("span",Mt,"· "+_(c.messageCount)+"件",1)):L("",!0)])]),e(w).length>1?H((r(),p("button",{key:0,class:"session-delete-btn",onClick:ae(J=>ye(c.id),["stop"])},[...o[11]||(o[11]=[n("i",{class:"pi pi-trash"},null,-1)])],8,Dt)),[[V,"削除",void 0,{right:!0}]]):L("",!0)],10,$t))),128))])]),_:1},8,["visible","style"]),n("div",{class:"messages-area",ref_key:"messagesContainer",ref:y},[e(O)?(r(),p("div",Tt,[(r(),p(z,null,W(3,c=>n("div",{class:"skeleton-block",key:c},[d(e(oe),{width:"60%",height:"1rem",class:"skeleton-line"}),d(e(oe),{width:"100%",height:"1rem",class:"skeleton-line"}),d(e(oe),{width:"80%",height:"1rem",class:"skeleton-line"})])),64))])):(r(),p("div",Vt,[(r(!0),p(z,null,W(e(R),(c,J)=>(r(),q(pt,{key:J,message:c,"message-index":J,"is-last-message":J===e(R).length-1,"is-typing":e(i),"is-animating":e(U),"typing-display-text":e(te),"is-references-visible":e(ne),onOpenDocument:Ce,onSubmitFeedback:_e},null,8,["message","message-index","is-last-message","is-typing","is-animating","typing-display-text","is-references-visible"]))),128))]))],512),n("div",Lt,[n("div",{class:D(["floating-input-bar",{"floating-input-bar--focused":x.value}])},[n("div",Ot,[H(d(e(T),{icon:"pi pi-history",onClick:o[1]||(o[1]=c=>m.value=!e(m)),text:"",rounded:"",size:"small",class:D([{"action-active":e(m)},"action-icon-btn"])},null,8,["class"]),[[V,"会話履歴",void 0,{top:!0}]]),H(d(e(T),{icon:"pi pi-plus-circle",onClick:ce,text:"",rounded:"",size:"small",class:"action-icon-btn"},null,512),[[V,"新規チャット",void 0,{top:!0}]]),b.value?L("",!0):H((r(),q(e(T),{key:0,icon:"pi pi-paperclip",text:"",rounded:"",size:"small",class:"action-icon-btn"},null,512)),[[V,"ファイル添付",void 0,{top:!0}]]),b.value?L("",!0):H((r(),q(e(T),{key:1,icon:"pi pi-image",text:"",rounded:"",size:"small",class:"action-icon-btn"},null,512)),[[V,"画像添付",void 0,{top:!0}]])]),H(n("textarea",{"onUpdate:modelValue":o[2]||(o[2]=c=>le(v)?v.value=c:null),placeholder:"メッセージを入力...",rows:"1",onKeydown:[o[3]||(o[3]=me(ae((...c)=>e(Y)&&e(Y)(...c),["exact","prevent"]),["enter"])),o[4]||(o[4]=me(ae((...c)=>e(K)&&e(K)(...c),["shift","exact"]),["enter"]))],onFocus:o[5]||(o[5]=c=>x.value=!0),onBlur:o[6]||(o[6]=c=>x.value=!1),onInput:he,disabled:e(i)||e(U),ref_key:"textareaRef",ref:I,class:"floating-textarea"},null,40,Rt),[[Ie,e(v)]]),n("div",Et,[d(e(T),{icon:"pi pi-arrow-up",onClick:e(Y),disabled:!e(v).trim()||e(i)||e(U),class:D([e(v).trim()?"send-btn-active":"send-btn-idle","send-btn-floating"]),rounded:"",size:"small"},null,8,["onClick","disabled","class"])])],2)]),d(Ct,{modelValue:e(X),"onUpdate:modelValue":o[7]||(o[7]=c=>le(X)?X.value=c:null),documents:e(se),"selected-index":e(ie)},null,8,["modelValue","documents","selected-index"]),d(e(fe),{visible:N.show,"onUpdate:visible":o[9]||(o[9]=c=>N.show=c),header:"会話を削除",style:{width:"400px"},modal:"",class:"delete-dialog"},{footer:C(()=>[d(e(T),{label:"キャンセル",text:"",onClick:o[8]||(o[8]=c=>N.show=!1)}),d(e(T),{label:"削除",severity:"danger",onClick:ke})]),default:C(()=>[o[12]||(o[12]=n("p",{class:"delete-dialog-text"},"この会話を削除しますか？この操作は取り消せません。",-1))]),_:1},8,["visible"])])}}},Xt=ue(zt,[["__scopeId","data-v-101d8b86"]]);export{Xt as default};
