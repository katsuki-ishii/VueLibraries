import{B as tt,a2 as et,a3 as nt,g as ot,a4 as H,a1 as lt,X as _,o as f,c as k,a as l,i as N,M as q,m as T,l as L,t as V,a5 as D,a6 as $,r as bt,J as I,K,j as U,a7 as mt,w as g,F as ft,a0 as X,p as P,P as it,_ as vt,G as yt,H as ht,q as n,h as r,N as S,L as St,y as J,z as W,T as Y,O as kt}from"./index-C0oSGKyL.js";import{s as R}from"./index-RfqZ7qHk.js";import{s as wt}from"./index-BhCLWLSf.js";import{s as Vt,a as xt,b as z,c as _t,d as E}from"./index-BfEc5LfP.js";import{s as A}from"./index-DD76MbCA.js";import{s as Q}from"./index-CRzWUaP7.js";import{s as Pt}from"./index-BHPDUUPi.js";import{s as Tt}from"./index-5HQtZiGM.js";import{s as Z}from"./index-DpKq2Dus.js";import{s as M}from"./index-DC-DTAYJ.js";import{s as Ot}from"./index-BMcQ0xKn.js";import{s as x}from"./index-BMlpZkUj.js";import"./index-Dc9oUvhx.js";import"./index-CSPn3-Bj.js";import"./index-vX0jUsk7.js";import"./index-B5-gETL2.js";var Ct=`
    .p-togglebutton {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        color: dt('togglebutton.color');
        background: dt('togglebutton.background');
        border: 1px solid dt('togglebutton.border.color');
        padding: dt('togglebutton.padding');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
        border-radius: dt('togglebutton.border.radius');
        outline-color: transparent;
        font-weight: dt('togglebutton.font.weight');
    }

    .p-togglebutton-content {
        display: inline-flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        gap: dt('togglebutton.gap');
        padding: dt('togglebutton.content.padding');
        background: transparent;
        border-radius: dt('togglebutton.content.border.radius');
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover {
        background: dt('togglebutton.hover.background');
        color: dt('togglebutton.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked {
        background: dt('togglebutton.checked.background');
        border-color: dt('togglebutton.checked.border.color');
        color: dt('togglebutton.checked.color');
    }

    .p-togglebutton-checked .p-togglebutton-content {
        background: dt('togglebutton.content.checked.background');
        box-shadow: dt('togglebutton.content.checked.shadow');
    }

    .p-togglebutton:focus-visible {
        box-shadow: dt('togglebutton.focus.ring.shadow');
        outline: dt('togglebutton.focus.ring.width') dt('togglebutton.focus.ring.style') dt('togglebutton.focus.ring.color');
        outline-offset: dt('togglebutton.focus.ring.offset');
    }

    .p-togglebutton.p-invalid {
        border-color: dt('togglebutton.invalid.border.color');
    }

    .p-togglebutton:disabled {
        opacity: 1;
        cursor: default;
        background: dt('togglebutton.disabled.background');
        border-color: dt('togglebutton.disabled.border.color');
        color: dt('togglebutton.disabled.color');
    }

    .p-togglebutton-label,
    .p-togglebutton-icon {
        position: relative;
        transition: none;
    }

    .p-togglebutton-icon {
        color: dt('togglebutton.icon.color');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover .p-togglebutton-icon {
        color: dt('togglebutton.icon.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked .p-togglebutton-icon {
        color: dt('togglebutton.icon.checked.color');
    }

    .p-togglebutton:disabled .p-togglebutton-icon {
        color: dt('togglebutton.icon.disabled.color');
    }

    .p-togglebutton-sm {
        padding: dt('togglebutton.sm.padding');
        font-size: dt('togglebutton.sm.font.size');
    }

    .p-togglebutton-sm .p-togglebutton-content {
        padding: dt('togglebutton.content.sm.padding');
    }

    .p-togglebutton-lg {
        padding: dt('togglebutton.lg.padding');
        font-size: dt('togglebutton.lg.font.size');
    }

    .p-togglebutton-lg .p-togglebutton-content {
        padding: dt('togglebutton.content.lg.padding');
    }

    .p-togglebutton-fluid {
        width: 100%;
    }
`,At={root:function(o){var i=o.instance,u=o.props;return["p-togglebutton p-component",{"p-togglebutton-checked":i.active,"p-invalid":i.$invalid,"p-togglebutton-fluid":u.fluid,"p-togglebutton-sm p-inputfield-sm":u.size==="small","p-togglebutton-lg p-inputfield-lg":u.size==="large"}]},content:"p-togglebutton-content",icon:"p-togglebutton-icon",label:"p-togglebutton-label"},Lt=tt.extend({name:"togglebutton",style:Ct,classes:At}),It={name:"BaseToggleButton",extends:nt,props:{onIcon:String,offIcon:String,onLabel:{type:String,default:"Yes"},offLabel:{type:String,default:"No"},readonly:{type:Boolean,default:!1},tabindex:{type:Number,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null},size:{type:String,default:null},fluid:{type:Boolean,default:null}},style:Lt,provide:function(){return{$pcToggleButton:this,$parentInstance:this}}};function B(t){"@babel/helpers - typeof";return B=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(o){return typeof o}:function(o){return o&&typeof Symbol=="function"&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},B(t)}function Bt(t,o,i){return(o=$t(o))in t?Object.defineProperty(t,o,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[o]=i,t}function $t(t){var o=Rt(t,"string");return B(o)=="symbol"?o:o+""}function Rt(t,o){if(B(t)!="object"||!t)return t;var i=t[Symbol.toPrimitive];if(i!==void 0){var u=i.call(t,o);if(B(u)!="object")return u;throw new TypeError("@@toPrimitive must return a primitive value.")}return(o==="string"?String:Number)(t)}var st={name:"ToggleButton",extends:It,inheritAttrs:!1,emits:["change"],methods:{getPTOptions:function(o){var i=o==="root"?this.ptmi:this.ptm;return i(o,{context:{active:this.active,disabled:this.disabled}})},onChange:function(o){!this.disabled&&!this.readonly&&(this.writeValue(!this.d_value,o),this.$emit("change",o))},onBlur:function(o){var i,u;(i=(u=this.formField).onBlur)===null||i===void 0||i.call(u,o)}},computed:{active:function(){return this.d_value===!0},hasLabel:function(){return H(this.onLabel)&&H(this.offLabel)},label:function(){return this.hasLabel?this.d_value?this.onLabel:this.offLabel:" "},dataP:function(){return ot(Bt({checked:this.active,invalid:this.$invalid},this.size,this.size))}},directives:{ripple:et}},zt=["tabindex","disabled","aria-pressed","aria-label","aria-labelledby","data-p-checked","data-p-disabled","data-p"],Et=["data-p"];function Kt(t,o,i,u,b,a){var c=lt("ripple");return _((f(),k("button",T({type:"button",class:t.cx("root"),tabindex:t.tabindex,disabled:t.disabled,"aria-pressed":t.d_value,onClick:o[0]||(o[0]=function(){return a.onChange&&a.onChange.apply(a,arguments)}),onBlur:o[1]||(o[1]=function(){return a.onBlur&&a.onBlur.apply(a,arguments)})},a.getPTOptions("root"),{"aria-label":t.ariaLabel,"aria-labelledby":t.ariaLabelledby,"data-p-checked":a.active,"data-p-disabled":t.disabled,"data-p":a.dataP}),[l("span",T({class:t.cx("content")},a.getPTOptions("content"),{"data-p":a.dataP}),[N(t.$slots,"default",{},function(){return[N(t.$slots,"icon",{value:t.d_value,class:q(t.cx("icon"))},function(){return[t.onIcon||t.offIcon?(f(),k("span",T({key:0,class:[t.cx("icon"),t.d_value?t.onIcon:t.offIcon]},a.getPTOptions("icon")),null,16)):L("",!0)]}),l("span",T({class:t.cx("label")},a.getPTOptions("label")),V(a.label),17)]})],16,Et)],16,zt)),[[c]])}st.render=Kt;var Ut=`
    .p-selectbutton {
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        outline-color: transparent;
        border-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton {
        border-radius: 0;
        border-width: 1px 1px 1px 0;
    }

    .p-selectbutton .p-togglebutton:focus-visible {
        position: relative;
        z-index: 1;
    }

    .p-selectbutton .p-togglebutton:first-child {
        border-inline-start-width: 1px;
        border-start-start-radius: dt('selectbutton.border.radius');
        border-end-start-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton:last-child {
        border-start-end-radius: dt('selectbutton.border.radius');
        border-end-end-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton.p-invalid {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }

    .p-selectbutton-fluid {
        width: 100%;
    }
    
    .p-selectbutton-fluid .p-togglebutton {
        flex: 1 1 0;
    }
`,Dt={root:function(o){var i=o.props,u=o.instance;return["p-selectbutton p-component",{"p-invalid":u.$invalid,"p-selectbutton-fluid":i.fluid}]}},Mt=tt.extend({name:"selectbutton",style:Ut,classes:Dt}),Nt={name:"BaseSelectButton",extends:nt,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,multiple:Boolean,allowEmpty:{type:Boolean,default:!0},dataKey:null,ariaLabelledby:{type:String,default:null},size:{type:String,default:null},fluid:{type:Boolean,default:null}},style:Mt,provide:function(){return{$pcSelectButton:this,$parentInstance:this}}};function qt(t,o){var i=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(!i){if(Array.isArray(t)||(i=at(t))||o){i&&(t=i);var u=0,b=function(){};return{s:b,n:function(){return u>=t.length?{done:!0}:{done:!1,value:t[u++]}},e:function(h){throw h},f:b}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a,c=!0,d=!1;return{s:function(){i=i.call(t)},n:function(){var h=i.next();return c=h.done,h},e:function(h){d=!0,a=h},f:function(){try{c||i.return==null||i.return()}finally{if(d)throw a}}}}function Ft(t){return Ht(t)||Gt(t)||at(t)||jt()}function jt(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function at(t,o){if(t){if(typeof t=="string")return F(t,o);var i={}.toString.call(t).slice(8,-1);return i==="Object"&&t.constructor&&(i=t.constructor.name),i==="Map"||i==="Set"?Array.from(t):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?F(t,o):void 0}}function Gt(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function Ht(t){if(Array.isArray(t))return F(t)}function F(t,o){(o==null||o>t.length)&&(o=t.length);for(var i=0,u=Array(o);i<o;i++)u[i]=t[i];return u}var rt={name:"SelectButton",extends:Nt,inheritAttrs:!1,emits:["change"],methods:{getOptionLabel:function(o){return this.optionLabel?$(o,this.optionLabel):o},getOptionValue:function(o){return this.optionValue?$(o,this.optionValue):o},getOptionRenderKey:function(o){return this.dataKey?$(o,this.dataKey):this.getOptionLabel(o)},isOptionDisabled:function(o){return this.optionDisabled?$(o,this.optionDisabled):!1},isOptionReadonly:function(o){if(this.allowEmpty)return!1;var i=this.isSelected(o);return this.multiple?i&&this.d_value.length===1:i},onOptionSelect:function(o,i,u){var b=this;if(!(this.disabled||this.isOptionDisabled(i)||this.isOptionReadonly(i))){var a=this.isSelected(i),c=this.getOptionValue(i),d;if(this.multiple)if(a){if(d=this.d_value.filter(function(m){return!D(m,c,b.equalityKey)}),!this.allowEmpty&&d.length===0)return}else d=this.d_value?[].concat(Ft(this.d_value),[c]):[c];else{if(a&&!this.allowEmpty)return;d=a?null:c}this.writeValue(d,o),this.$emit("change",{originalEvent:o,value:d})}},isSelected:function(o){var i=!1,u=this.getOptionValue(o);if(this.multiple){if(this.d_value){var b=qt(this.d_value),a;try{for(b.s();!(a=b.n()).done;){var c=a.value;if(D(c,u,this.equalityKey)){i=!0;break}}}catch(d){b.e(d)}finally{b.f()}}}else i=D(this.d_value,u,this.equalityKey);return i}},computed:{equalityKey:function(){return this.optionValue?null:this.dataKey},dataP:function(){return ot({invalid:this.$invalid})}},directives:{ripple:et},components:{ToggleButton:st}},Xt=["aria-labelledby","data-p"];function Jt(t,o,i,u,b,a){var c=bt("ToggleButton");return f(),k("div",T({class:t.cx("root"),role:"group","aria-labelledby":t.ariaLabelledby},t.ptmi("root"),{"data-p":a.dataP}),[(f(!0),k(I,null,K(t.options,function(d,m){return f(),U(c,{key:a.getOptionRenderKey(d),modelValue:a.isSelected(d),onLabel:a.getOptionLabel(d),offLabel:a.getOptionLabel(d),disabled:t.disabled||a.isOptionDisabled(d),unstyled:t.unstyled,size:t.size,readonly:a.isOptionReadonly(d),onChange:function(w){return a.onOptionSelect(w,d,m)},pt:t.ptm("pcToggleButton")},mt({_:2},[t.$slots.option?{name:"default",fn:g(function(){return[N(t.$slots,"option",{option:d,index:m},function(){return[l("span",T({ref_for:!0},t.ptm("pcToggleButton").label),V(a.getOptionLabel(d)),17)]})]}),key:"0"}:void 0]),1032,["modelValue","onLabel","offLabel","disabled","unstyled","size","readonly","onChange","pt"])}),128))],16,Xt)}rt.render=Jt;const Wt=[{id:"gpt-4o",name:"GPT-4o",provider:"OpenAI",icon:"pi pi-star-fill",description:"最高精度の汎用モデル。複雑な推論・分析に最適。",speed:3,accuracy:5,cost:5},{id:"claude-3.5-sonnet",name:"Claude 3.5 Sonnet",provider:"Anthropic",icon:"pi pi-bolt",description:"精度・速度・コストのバランスに優れたモデル。",speed:4,accuracy:4,cost:3},{id:"gemini-1.5-pro",name:"Gemini 1.5 Pro",provider:"Google",icon:"pi pi-globe",description:"高速応答と100万トークンの大コンテキストが強み。",speed:5,accuracy:4,cost:3},{id:"llama-3.1-70b",name:"Llama 3.1 70B",provider:"ローカル",icon:"pi pi-server",description:"自社サーバー稼働。低コストでプライバシーを確保。",speed:3,accuracy:3,cost:1}],dt=[{label:"一般業務アシスタント",text:"あなたは社内業務を支援するAIアシスタントです。丁寧で正確な回答を心がけ、社内ドキュメントに基づいた情報を提供してください。不明な点は素直に「分かりません」と回答してください。"},{label:"技術文書専門",text:"あなたは技術文書の専門家です。仕様書・設計書・マニュアルの内容を正確に解釈し、技術的な質問に対して具体的かつ詳細な回答を提供してください。数値や規格は正確に引用してください。"},{label:"カスタマーサポート",text:"あなたはカスタマーサポート担当です。お客様の質問に対して、分かりやすく親切な言葉遣いで回答してください。専門用語は避け、具体的な手順を示してください。"},{label:"コード生成特化",text:"あなたはプログラミングの専門家です。コードの生成・レビュー・デバッグを行います。言語やフレームワークのベストプラクティスに従い、可読性が高く保守しやすいコードを提案してください。"}],Yt=[{title:"固定長分割",value:"fixed"},{title:"意味単位で分割",value:"semantic"},{title:"ハイブリッド",value:"hybrid"}],Qt=[{label:"簡潔",value:512},{label:"標準",value:2048},{label:"詳細",value:4096}],p={selectedModel:"claude-3.5-sonnet",systemPrompt:dt[0].text,temperature:.7,maxTokens:2048,topP:.9,searchCount:3,minConfidence:60,chunkStrategy:"semantic",overlapRate:10,showScoreInAnswer:!0};function Zt(){const{showSuccess:t}=it(),o=P(!0),i=P("model"),u=P(!1),b=P(p.selectedModel),a=P(p.systemPrompt),c=X({temperature:p.temperature,maxTokens:p.maxTokens,topP:p.topP}),d=X({searchCount:p.searchCount,minConfidence:p.minConfidence,chunkStrategy:p.chunkStrategy,overlapRate:p.overlapRate,showScoreInAnswer:p.showScoreInAnswer});function m(){o.value=!0,setTimeout(()=>{o.value=!1},800)}function h(){t("AI設定を保存しました")}function w(){b.value=p.selectedModel,a.value=p.systemPrompt,c.temperature=p.temperature,c.maxTokens=p.maxTokens,c.topP=p.topP,d.searchCount=p.searchCount,d.minConfidence=p.minConfidence,d.chunkStrategy=p.chunkStrategy,d.overlapRate=p.overlapRate,d.showScoreInAnswer=p.showScoreInAnswer,u.value=!1,t("おすすめ設定に戻しました")}function O(v){a.value=v}return ft(()=>m()),{isLoading:o,activeTab:i,isAdvancedMode:u,models:Wt,promptPresets:dt,chunkStrategies:Yt,maxTokensOptions:Qt,selectedModel:b,systemPrompt:a,params:c,rag:d,fetchSettings:m,saveSettings:h,resetSettings:w,applyPreset:O}}const te={class:"ai-settings-page"},ee={class:"model-grid mb-6"},ne={key:0},oe={class:"model-grid mb-6"},le={class:"model-header"},ie={class:"model-meta"},se={class:"model-name"},ae={class:"model-provider"},re={key:0,class:"pi pi-check-circle",style:{color:"var(--p-primary-color)"}},de={class:"model-desc"},ue={class:"model-ratings"},ce={class:"rating-item"},pe={class:"rating-item"},ge={class:"rating-item"},be={class:"tab-content"},me={class:"setting-label"},fe={class:"pi pi-question-circle help-icon"},ve={class:"slider-with-input"},ye={class:"tab-content"},he={class:"setting-label"},Se={class:"pi pi-question-circle help-icon"},ke={class:"tab-content"},we={class:"setting-label"},Ve={class:"pi pi-question-circle help-icon"},xe={class:"slider-row"},_e={class:"tab-content"},Pe={class:"setting-label"},Te={class:"pi pi-question-circle help-icon"},Oe={class:"slider-row"},Ce={class:"preset-row mb-3"},Ae={class:"preset-chips"},Le={class:"settings-footer"},Ie={class:"advanced-toggle"},Be={class:"footer-actions"},$e={class:"advanced-grid"},Re={class:"advanced-item"},ze={class:"setting-label"},Ee={class:"pi pi-question-circle help-icon"},Ke={class:"slider-with-input"},Ue={class:"advanced-item"},De={class:"advanced-item"},Me={class:"setting-label"},Ne={class:"advanced-item"},qe={class:"switch-row"},Fe={__name:"AISettingsPage",setup(t){const o=yt(),{snackbar:i,close:u}=it(),{isLoading:b,isAdvancedMode:a,models:c,promptPresets:d,chunkStrategies:m,maxTokensOptions:h,selectedModel:w,systemPrompt:O,params:v,rag:y,saveSettings:ut,resetSettings:ct,applyPreset:pt}=Zt(),j=P("creativity");return ht(()=>i.show,G=>{if(G){const e={success:"success",error:"error",warning:"warn"}[i.color]||"info";o.add({severity:e,summary:i.message,life:i.timeout}),u()}}),(G,e)=>{const C=lt("tooltip");return f(),k("div",te,[n(b)?(f(),k(I,{key:0},[r(n(x),{height:"2rem",width:"200px",borderRadius:"4px",class:"mb-2"}),r(n(x),{height:"1rem",width:"300px",borderRadius:"4px",class:"mb-4"}),r(n(x),{height:"48px",borderRadius:"4px",class:"mb-6"}),l("div",ee,[(f(),k(I,null,K(4,s=>r(n(x),{key:s,height:"160px",borderRadius:"8px"})),64))]),r(n(x),{height:"200px",borderRadius:"8px",class:"mb-4"}),r(n(x),{height:"200px",borderRadius:"8px"})],64)):L("",!0),r(Y,{name:"fade",mode:"out-in"},{default:g(()=>[n(b)?L("",!0):(f(),k("div",ne,[e[38]||(e[38]=l("div",{class:"mb-2"},[l("h1",{class:"page-title"},"AI機能設定"),l("p",{class:"page-subtitle"},"AIチャットの動作を設定・管理")],-1)),r(n(Ot),{severity:"info",closable:!1,class:"mb-6"},{default:g(()=>[...e[13]||(e[13]=[S(" この設定は ",-1),l("strong",null,"名古屋支店",-1),S(" の全ユーザーに適用されます ",-1)])]),_:1}),e[39]||(e[39]=l("div",{class:"section-title mb-3"},"モデル選択",-1)),l("div",oe,[(f(!0),k(I,null,K(n(c),s=>(f(),U(n(R),{key:s.id,class:q(["model-card",{"model-card--selected":n(w)===s.id}]),pt:{body:{style:{padding:"16px"}},content:{style:{padding:0}}},onClick:gt=>w.value=s.id},{content:g(()=>[l("div",le,[l("span",{class:"model-icon",style:St({backgroundColor:n(w)===s.id?"var(--p-primary-50)":"var(--p-surface-100)",color:n(w)===s.id?"var(--p-primary-color)":"var(--p-surface-600)"})},[l("i",{class:q(s.icon)},null,2)],4),l("div",ie,[l("div",se,V(s.name),1),l("div",ae,V(s.provider),1)]),n(w)===s.id?(f(),k("i",re)):L("",!0)]),l("div",de,V(s.description),1),l("div",ue,[l("span",ce,[e[14]||(e[14]=l("span",{class:"rating-label"},"速度",-1)),r(n(M),{modelValue:s.speed,cancel:!1,readonly:""},null,8,["modelValue"])]),l("span",pe,[e[15]||(e[15]=l("span",{class:"rating-label"},"精度",-1)),r(n(M),{modelValue:s.accuracy,cancel:!1,readonly:""},null,8,["modelValue"])]),l("span",ge,[e[16]||(e[16]=l("span",{class:"rating-label"},"コスト",-1)),r(n(M),{modelValue:s.cost,cancel:!1,readonly:""},null,8,["modelValue"])])])]),_:2},1032,["class","onClick"]))),128))]),r(n(R),{class:"mb-6",pt:{body:{style:{padding:"20px"}},content:{style:{padding:0}}}},{content:g(()=>[e[30]||(e[30]=l("div",{class:"section-title mb-4"},"回答の調整",-1)),r(n(Vt),{value:j.value,"onUpdate:value":e[5]||(e[5]=s=>j.value=s)},{default:g(()=>[r(n(xt),null,{default:g(()=>[r(n(z),{value:"creativity"},{default:g(()=>[...e[17]||(e[17]=[S("回答の創造性",-1)])]),_:1}),r(n(z),{value:"length"},{default:g(()=>[...e[18]||(e[18]=[S("回答の長さ",-1)])]),_:1}),r(n(z),{value:"docs"},{default:g(()=>[...e[19]||(e[19]=[S("参照ドキュメント数",-1)])]),_:1}),r(n(z),{value:"confidence"},{default:g(()=>[...e[20]||(e[20]=[S("回答の確実性",-1)])]),_:1})]),_:1}),r(n(_t),null,{default:g(()=>[r(n(E),{value:"creativity"},{default:g(()=>[l("div",be,[l("div",me,[e[21]||(e[21]=S(" 回答の創造性 ",-1)),_(l("i",fe,null,512),[[C,"低いほど同じ質問に対して一貫した回答を返します。高いほど多様な表現で回答します。",void 0,{top:!0}]])]),l("div",ve,[e[22]||(e[22]=l("span",{class:"slider-hint"},"正確重視",-1)),r(n(A),{modelValue:n(v).temperature,"onUpdate:modelValue":e[0]||(e[0]=s=>n(v).temperature=s),min:0,max:2,step:.1,class:"flex-1"},null,8,["modelValue"]),e[23]||(e[23]=l("span",{class:"slider-hint"},"創造的",-1)),r(n(Q),{modelValue:n(v).temperature,"onUpdate:modelValue":e[1]||(e[1]=s=>n(v).temperature=s),min:0,max:2,step:.1,minFractionDigits:1,maxFractionDigits:1,style:{width:"80px"}},null,8,["modelValue"])])])]),_:1}),r(n(E),{value:"length"},{default:g(()=>[l("div",ye,[l("div",he,[e[24]||(e[24]=S(" 回答の長さ ",-1)),_(l("i",Se,null,512),[[C,"AIが返す回答の長さを選択します。簡潔は要点のみ、詳細は丁寧な説明を含みます。",void 0,{top:!0}]])]),r(n(rt),{modelValue:n(v).maxTokens,"onUpdate:modelValue":e[2]||(e[2]=s=>n(v).maxTokens=s),options:n(h),optionLabel:"label",optionValue:"value"},null,8,["modelValue","options"])])]),_:1}),r(n(E),{value:"docs"},{default:g(()=>[l("div",ke,[l("div",we,[S(" 参照するドキュメント数: "+V(n(y).searchCount)+"件 ",1),_(l("i",Ve,null,512),[[C,"回答時に参照するドキュメントの数です。多いほど正確ですが、回答に時間がかかります。",void 0,{top:!0}]])]),l("div",xe,[e[25]||(e[25]=l("span",{class:"slider-hint"},"少ない（高速）",-1)),r(n(A),{modelValue:n(y).searchCount,"onUpdate:modelValue":e[3]||(e[3]=s=>n(y).searchCount=s),min:1,max:10,step:1,class:"flex-1"},null,8,["modelValue"]),e[26]||(e[26]=l("span",{class:"slider-hint"},"多い（高精度）",-1))])])]),_:1}),r(n(E),{value:"confidence"},{default:g(()=>[l("div",_e,[l("div",Pe,[e[27]||(e[27]=S(" 回答の確実性 ",-1)),_(l("i",Te,null,512),[[C,"低いと幅広い情報から回答しますが不正確な場合があります。高いと確実な情報のみ使用します。",void 0,{top:!0}]])]),l("div",Oe,[e[28]||(e[28]=l("span",{class:"slider-hint"},"あいまいも含める",-1)),r(n(A),{modelValue:n(y).minConfidence,"onUpdate:modelValue":e[4]||(e[4]=s=>n(y).minConfidence=s),min:0,max:100,step:5,class:"flex-1"},null,8,["modelValue"]),e[29]||(e[29]=l("span",{class:"slider-hint"},"確実な情報のみ",-1))])])]),_:1})]),_:1})]),_:1},8,["value"])]),_:1}),r(n(R),{class:"mb-6",pt:{body:{style:{padding:"20px"}},content:{style:{padding:0}}}},{content:g(()=>[e[32]||(e[32]=l("div",{class:"section-title mb-3"},"システムプロンプト",-1)),l("div",Ce,[e[31]||(e[31]=l("span",{class:"preset-label"},"プリセット:",-1)),l("div",Ae,[(f(!0),k(I,null,K(n(d),s=>(f(),U(n(wt),{key:s.label,value:s.label,severity:"info",rounded:"",class:"preset-chip",onClick:gt=>n(pt)(s.text)},null,8,["value","onClick"]))),128))])]),r(n(Pt),{modelValue:n(O),"onUpdate:modelValue":e[6]||(e[6]=s=>J(O)?O.value=s:null),rows:"8",class:"w-full",placeholder:"システムプロンプトを入力...",autoResize:""},null,8,["modelValue"])]),_:1}),l("div",Le,[l("div",Ie,[r(n(Z),{modelValue:n(a),"onUpdate:modelValue":e[7]||(e[7]=s=>J(a)?a.value=s:null)},null,8,["modelValue"]),e[33]||(e[33]=l("span",{class:"toggle-label"},"詳細設定を表示",-1))]),l("div",Be,[r(n(W),{label:"おすすめ設定",icon:"pi pi-refresh",severity:"secondary",outlined:"",onClick:n(ct)},null,8,["onClick"]),r(n(W),{label:"保存",onClick:n(ut)},null,8,["onClick"])])]),r(Y,{name:"slide"},{default:g(()=>[n(a)?(f(),U(n(R),{key:0,class:"mt-4",pt:{body:{style:{padding:"20px"}},content:{style:{padding:0}}}},{content:g(()=>[e[37]||(e[37]=l("div",{class:"section-title mb-4"},"詳細設定（技術パラメータ）",-1)),l("div",$e,[l("div",Re,[l("div",ze,[e[34]||(e[34]=S(" Top-P（多様性制御） ",-1)),_(l("i",Ee,null,512),[[C,"回答生成時に考慮する候補の幅を制御します。通常は変更不要です。",void 0,{top:!0}]])]),l("div",Ke,[r(n(A),{modelValue:n(v).topP,"onUpdate:modelValue":e[8]||(e[8]=s=>n(v).topP=s),min:0,max:1,step:.05,class:"flex-1"},null,8,["modelValue"]),r(n(Q),{modelValue:n(v).topP,"onUpdate:modelValue":e[9]||(e[9]=s=>n(v).topP=s),min:0,max:1,step:.05,minFractionDigits:2,style:{width:"80px"}},null,8,["modelValue"])])]),l("div",Ue,[e[35]||(e[35]=l("div",{class:"setting-label"},"ドキュメント分割方式",-1)),r(n(Tt),{modelValue:n(y).chunkStrategy,"onUpdate:modelValue":e[10]||(e[10]=s=>n(y).chunkStrategy=s),options:n(m),optionLabel:"title",optionValue:"value",style:{"max-width":"320px"}},null,8,["modelValue","options"])]),l("div",De,[l("div",Me,"分割オーバーラップ率: "+V(n(y).overlapRate)+"%",1),r(n(A),{modelValue:n(y).overlapRate,"onUpdate:modelValue":e[11]||(e[11]=s=>n(y).overlapRate=s),min:0,max:50,step:5},null,8,["modelValue"])]),l("div",Ne,[l("div",qe,[r(n(Z),{modelValue:n(y).showScoreInAnswer,"onUpdate:modelValue":e[12]||(e[12]=s=>n(y).showScoreInAnswer=s)},null,8,["modelValue"]),e[36]||(e[36]=l("div",null,[l("div",{class:"switch-title"},"参照元の信頼度を表示"),l("div",{class:"switch-desc"},"回答に使用したドキュメントの信頼度スコアをユーザーに表示します")],-1))])])])]),_:1})):L("",!0)]),_:1})]))]),_:1}),r(n(kt))])}}},rn=vt(Fe,[["__scopeId","data-v-8719514f"]]);export{rn as default};
