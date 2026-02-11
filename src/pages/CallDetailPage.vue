<template>
  <div class="call-detail-page">
    <!-- Loading -->
    <div v-if="isLoading" class="loading-wrap">
      <ProgressSpinner style="width: 48px; height: 48px;" />
    </div>

    <!-- Not Found -->
    <Message v-else-if="isNotFound" severity="warn" class="not-found-msg">
      指定された通話データが見つかりません。
      <Button label="一覧に戻る" severity="warn" text size="small" @click="handleBackToList" />
    </Message>

    <!-- Main Content -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading && !isNotFound && callDetail">
        <!-- 1. 通話概要ヘッダー -->
        <Card class="section-card">
          <template #content>
            <div class="header-row">
              <div class="header-left">
                <Button icon="pi pi-arrow-left" text rounded size="small" @click="handleBackToList" />
                <div class="avatar-circle">
                  <span>{{ callDetail.operator.initials }}</span>
                </div>
                <div>
                  <div class="operator-name">{{ callDetail.operator.name }}</div>
                  <div class="operator-datetime">{{ callDetail.datetime }}</div>
                </div>
              </div>
              <div class="header-right">
                <Tag :value="callDetail.customer" icon="pi pi-user" severity="info" />
                <Tag :value="callDetail.duration" icon="pi pi-clock" severity="secondary" />
                <Tag :value="callDetail.result.label" :severity="getResultSeverity(callDetail.result.color)" />
                <Knob
                  :modelValue="callDetail.emotionScore"
                  :size="40"
                  :strokeWidth="4"
                  :valueColor="getEmotionHex(callDetail.emotionScore)"
                  readonly
                  :valueTemplate="`${callDetail.emotionScore}`"
                />
              </div>
            </div>
          </template>
        </Card>

        <!-- 2. AI通話サマリ -->
        <Card class="section-card">
          <template #content>
            <div class="section-title">AI通話サマリ</div>
            <div class="ai-summary-text">{{ callDetail.aiSummary }}</div>
            <Message severity="info" :closable="false" class="ai-note">この分析はAIにより自動生成されています</Message>
          </template>
        </Card>

        <!-- 3. 会話フロー -->
        <Card class="section-card">
          <template #content>
            <div class="section-title">会話フロー</div>
            <Timeline :value="callDetail.conversation" class="conversation-timeline">
              <template #marker="slotProps">
                <span
                  class="conv-marker"
                  :style="{ backgroundColor: slotProps.item.speaker === 'operator' ? '#0F6CBD' : '#06B6D4' }"
                />
              </template>
              <template #content="slotProps">
                <div class="conv-header">
                  <Tag
                    :value="slotProps.item.speaker === 'operator' ? 'OP' : '顧客'"
                    :severity="slotProps.item.speaker === 'operator' ? 'info' : 'secondary'"
                    size="small"
                  />
                  <span class="conv-time">{{ slotProps.item.time }}</span>
                  <Tag :value="slotProps.item.emotion" :severity="emotionToSeverity(slotProps.item.emotionColor)" size="small" />
                </div>
                <div class="conv-text">{{ slotProps.item.text }}</div>
                <Message v-if="slotProps.item.flagText" severity="warn" :closable="false" class="conv-flag">
                  <i class="pi pi-flag" style="margin-right: 4px;" />{{ slotProps.item.flagText }}
                </Message>
              </template>
            </Timeline>
          </template>
        </Card>

        <!-- 4. 感情分析詳細 -->
        <Card class="section-card">
          <template #content>
            <div class="section-title">感情分析詳細</div>
            <div class="emotion-grid">
              <div class="emotion-left">
                <div class="subsection-title">感情推移</div>
                <div class="sentiment-chips">
                  <Tag
                    v-for="(s, i) in callDetail.sentimentTimeline"
                    :key="i"
                    :value="`${s.time} ${s.label}`"
                    :severity="colorToSeverity(s.color)"
                  />
                </div>
                <Message v-if="callDetail.turningPoint" severity="warn" :closable="false" class="turning-point-msg">
                  {{ callDetail.turningPoint.time }} — {{ callDetail.turningPoint.description }}
                </Message>
                <div class="knob-center">
                  <Knob
                    :modelValue="callDetail.emotionScore"
                    :size="64"
                    :strokeWidth="6"
                    :valueColor="getEmotionHex(callDetail.emotionScore)"
                    readonly
                    :valueTemplate="`${callDetail.emotionScore}`"
                  />
                </div>
              </div>
              <div class="emotion-right">
                <div class="subsection-title">顧客感情</div>
                <div v-for="e in callDetail.customerEmotions" :key="e.name" class="emotion-bar-row">
                  <div class="emotion-bar-header">
                    <span>{{ e.name }}</span>
                    <span>{{ e.percentage }}%</span>
                  </div>
                  <ProgressBar :value="e.percentage" :showValue="false" :style="{ height: '6px' }" />
                </div>
                <div class="subsection-title" style="margin-top: 16px;">OP感情</div>
                <div v-for="e in callDetail.operatorEmotions" :key="e.name" class="emotion-bar-row">
                  <div class="emotion-bar-header">
                    <span>{{ e.name }}</span>
                    <span>{{ e.percentage }}%</span>
                  </div>
                  <ProgressBar :value="e.percentage" :showValue="false" :style="{ height: '6px' }" />
                </div>
              </div>
            </div>
          </template>
        </Card>

        <!-- 5. コンプライアンスチェック -->
        <Card class="section-card">
          <template #content>
            <div class="section-title">コンプライアンスチェック</div>
            <div class="compliance-list">
              <div v-for="(ci, i) in callDetail.complianceItems" :key="i" class="compliance-item">
                <i :class="ci.isPassed ? 'pi pi-check-circle' : 'pi pi-times-circle'" :style="{ color: ci.isPassed ? '#10B981' : '#EF4444', fontSize: '1rem' }" />
                <span :class="['compliance-label', { 'compliance-fail': !ci.isPassed }]">{{ ci.label }}</span>
              </div>
            </div>
            <div class="compliance-score-section">
              <div class="compliance-score-header">
                <span>達成率</span>
                <span>{{ callDetail.complianceScore.passed }}/{{ callDetail.complianceScore.total }}</span>
              </div>
              <ProgressBar :value="complianceRate" :showValue="false" :style="{ height: '8px' }" />
            </div>
          </template>
        </Card>

        <!-- 6. キーワード・トピック遷移 -->
        <Card class="section-card">
          <template #content>
            <div class="section-title">キーワード・トピック遷移</div>
            <div class="keyword-topic-grid">
              <div>
                <div class="subsection-title">キーワード</div>
                <div class="keyword-cloud">
                  <Tag
                    v-for="kw in callDetail.keywords"
                    :key="kw.text"
                    :value="kw.text"
                    severity="info"
                    :class="`kw-${kw.size}`"
                  />
                </div>
              </div>
              <div>
                <div class="subsection-title">トピック遷移</div>
                <div class="topic-flow">
                  <template v-for="(topic, i) in callDetail.topicFlow" :key="i">
                    <Tag :value="topic" severity="secondary" />
                    <i v-if="i < callDetail.topicFlow.length - 1" class="pi pi-chevron-right topic-arrow" />
                  </template>
                </div>
              </div>
            </div>
          </template>
        </Card>

        <!-- 7. 対応品質スコア -->
        <Card class="section-card">
          <template #content>
            <div class="section-title">対応品質スコア</div>
            <div class="quality-grid">
              <div class="quality-overall">
                <Knob
                  :modelValue="callDetail.overallQuality"
                  :size="80"
                  :strokeWidth="8"
                  :valueColor="getEmotionHex(callDetail.overallQuality)"
                  readonly
                  :valueTemplate="`${callDetail.overallQuality}`"
                />
                <span class="quality-overall-label">総合スコア</span>
              </div>
              <div v-for="q in callDetail.qualityItems" :key="q.name" class="quality-item">
                <div class="quality-item-name">{{ q.name }}</div>
                <Rating :modelValue="q.score" readonly :cancel="false" />
                <div class="quality-item-score">
                  {{ q.score.toFixed(1) }}
                  <span :class="q.score >= q.average ? 'text-success' : 'text-danger'">
                    {{ q.score >= q.average ? '↑' : '↓' }} (平均{{ q.average.toFixed(1) }})
                  </span>
                </div>
              </div>
            </div>
            <Message v-if="callDetail.qualityAlert" severity="warn" :closable="false" class="quality-alert">
              {{ callDetail.qualityAlert }}
            </Message>
          </template>
        </Card>

        <!-- 8. ネクストアクション提案 -->
        <Card class="section-card section-card-last">
          <template #content>
            <div class="section-title">ネクストアクション提案</div>

            <!-- 顧客対応アクション -->
            <div class="subsection-title">顧客対応アクション</div>
            <div class="next-action-list">
              <div v-for="(action, i) in callDetail.customerActions" :key="i" class="next-action-item">
                <Checkbox v-model="action.isChecked" :binary="true" />
                <span class="next-action-text">{{ action.text }}</span>
                <div class="next-action-meta">
                  <Tag :value="action.priority.label" :severity="priorityToSeverity(action.priority.color)" size="small" />
                  <span class="next-action-deadline">{{ action.deadline }}</span>
                </div>
              </div>
            </div>

            <!-- CMスキルアップ提案 -->
            <div class="subsection-title" style="margin-top: 16px;">CMスキルアップ提案</div>
            <div class="skill-action-list">
              <div v-for="(action, i) in callDetail.skillActions" :key="i" class="skill-action-item">
                <i class="pi pi-graduation-cap" style="color: #0F6CBD;" />
                <div>
                  <div class="skill-action-text">{{ action.text }}</div>
                  <div class="skill-action-reason">{{ action.reason }}</div>
                </div>
              </div>
            </div>

            <!-- マネージャーメモ -->
            <Divider />
            <div class="subsection-title">マネージャーメモ</div>
            <div class="manager-note-display">{{ callDetail.managerNote }}</div>
            <Textarea v-model="managerNote" rows="3" placeholder="メモを追記..." class="w-full" autoResize />
          </template>
        </Card>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Knob from 'primevue/knob'
import Message from 'primevue/message'
import Timeline from 'primevue/timeline'
import ProgressBar from 'primevue/progressbar'
import ProgressSpinner from 'primevue/progressspinner'
import Checkbox from 'primevue/checkbox'
import Rating from 'primevue/rating'
import Divider from 'primevue/divider'
import Textarea from 'primevue/textarea'
import { useCallDetail } from '../composables/voice/useCallDetail'

const {
  isLoading, callDetail, isNotFound,
  managerNote, complianceRate, handleBackToList,
} = useCallDetail()

// Severity helpers
function getResultSeverity(color) {
  const map = { success: 'success', error: 'danger', warning: 'warn', info: 'info' }
  return map[color] || 'secondary'
}

function getEmotionHex(score) {
  if (score >= 70) return '#10B981'
  if (score >= 40) return '#F59E0B'
  return '#EF4444'
}

function emotionToSeverity(emotionColor) {
  const map = { primary: 'info', info: 'info', success: 'success', warning: 'warn', error: 'danger', grey: 'secondary' }
  return map[emotionColor] || 'secondary'
}

function colorToSeverity(color) {
  const map = { success: 'success', warning: 'warn', error: 'danger', info: 'info', grey: 'secondary' }
  return map[color] || 'secondary'
}

function priorityToSeverity(color) {
  const map = { error: 'danger', warning: 'warn', info: 'info' }
  return map[color] || 'secondary'
}
</script>

<style scoped>
.call-detail-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
}

/* Loading */
.loading-wrap {
  display: flex;
  justify-content: center;
  padding: 48px 0;
}
.not-found-msg {
  margin-top: 16px;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Section card — staggered appearance */
@keyframes cardAppear {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section-card {
  margin-bottom: 16px;
  animation: cardAppear 0.4s ease both;
}
.section-card:nth-child(1) { animation-delay: 0s; }
.section-card:nth-child(2) { animation-delay: 0.05s; }
.section-card:nth-child(3) { animation-delay: 0.1s; }
.section-card:nth-child(4) { animation-delay: 0.15s; }
.section-card:nth-child(5) { animation-delay: 0.2s; }
.section-card:nth-child(6) { animation-delay: 0.25s; }
.section-card:nth-child(7) { animation-delay: 0.3s; }
.section-card:nth-child(8) { animation-delay: 0.35s; }
.section-card-last {
  margin-bottom: 0;
}
.section-title {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 12px;
}
.subsection-title {
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 8px;
}

/* 1. Header */
.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--p-primary-color, #0F6CBD);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
}
.operator-name {
  font-size: 0.875rem;
  font-weight: 700;
}
.operator-datetime {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
}

/* 2. AI Summary */
.ai-summary-text {
  font-size: 0.875rem;
  white-space: pre-line;
  margin-bottom: 12px;
  line-height: 1.6;
}
.ai-note {
  font-size: 0.75rem;
}

/* 3. Conversation — timeline gradient connector */
.conversation-timeline :deep(.p-timeline-event-opposite) {
  display: none;
}
.conversation-timeline :deep(.p-timeline-event-connector) {
  background: linear-gradient(to bottom, var(--p-primary-color, #0F6CBD), transparent) !important;
}
.conv-marker {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.conv-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.conv-time {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
}
.conv-text {
  font-size: 0.875rem;
  line-height: 1.6;
}
.conv-flag {
  margin-top: 4px;
  font-size: 0.75rem;
}

/* 4. Emotion Analysis */
.emotion-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
@media (max-width: 768px) {
  .emotion-grid {
    grid-template-columns: 1fr;
  }
}
.sentiment-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
/* Pulse animation for emotion transition points */
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(247, 99, 12, 0.4); }
  70% { box-shadow: 0 0 0 8px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}
.turning-point-msg {
  margin-bottom: 16px;
  font-size: 0.75rem;
  animation: pulse 2s infinite;
  border-radius: 8px;
}
.knob-center {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}
/* Emotion Knob glow */
.knob-center :deep(.p-knob) {
  filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.25));
  transition: filter 0.3s ease;
}
.knob-center:hover :deep(.p-knob) {
  filter: drop-shadow(0 0 14px rgba(16, 185, 129, 0.4));
}
.emotion-bar-row {
  margin-bottom: 8px;
}
.emotion-bar-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  margin-bottom: 4px;
}

/* 5. Compliance */
.compliance-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}
/* Compliance icon animations */
@keyframes greenPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
.compliance-item {
  display: flex;
  align-items: center;
  gap: 8px;
}
.compliance-item .pi-check-circle {
  animation: greenPulse 3s ease-in-out infinite;
}
.compliance-item .pi-times-circle {
  filter: drop-shadow(0 0 3px rgba(239, 68, 68, 0.4));
}
.compliance-label {
  font-size: 0.875rem;
}
.compliance-fail {
  color: #EF4444;
  font-weight: 700;
}
.compliance-score-section {
  margin-top: 12px;
}
.compliance-score-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  margin-bottom: 4px;
}

/* 6. Keyword + Topic */
.keyword-topic-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
@media (max-width: 768px) {
  .keyword-topic-grid {
    grid-template-columns: 1fr;
  }
}
/* Keyword Tag — stagger + hover motion */
@keyframes tagAppear {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
.keyword-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.keyword-cloud :deep(.p-tag) {
  animation: tagAppear 0.3s ease both;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.keyword-cloud :deep(.p-tag:nth-child(1)) { animation-delay: 0s; }
.keyword-cloud :deep(.p-tag:nth-child(2)) { animation-delay: 0.03s; }
.keyword-cloud :deep(.p-tag:nth-child(3)) { animation-delay: 0.06s; }
.keyword-cloud :deep(.p-tag:nth-child(4)) { animation-delay: 0.09s; }
.keyword-cloud :deep(.p-tag:nth-child(5)) { animation-delay: 0.12s; }
.keyword-cloud :deep(.p-tag:nth-child(6)) { animation-delay: 0.15s; }
.keyword-cloud :deep(.p-tag:nth-child(7)) { animation-delay: 0.18s; }
.keyword-cloud :deep(.p-tag:nth-child(8)) { animation-delay: 0.21s; }
.keyword-cloud :deep(.p-tag:hover) {
  transform: scale(1.05);
  box-shadow: var(--fluent-shadow2, 0 1px 2px rgba(0,0,0,0.14));
}
.kw-large {
  font-size: 0.875rem;
  font-weight: 700;
}
.kw-default {
  font-size: 0.8125rem;
}
.kw-small {
  font-size: 0.75rem;
}
.topic-flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}
.topic-arrow {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
}

/* 7. Quality */
.quality-grid {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.quality-overall {
  display: flex;
  flex-direction: column;
  align-items: center;
}
/* Quality Knob glow */
.quality-overall :deep(.p-knob) {
  filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.3));
  transition: filter 0.3s ease;
}
.quality-overall:hover :deep(.p-knob) {
  filter: drop-shadow(0 0 16px rgba(16, 185, 129, 0.5));
}
.quality-overall-label {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
  margin-top: 8px;
}
.quality-item {
  text-align: center;
  flex: 1;
  min-width: 100px;
}
.quality-item-name {
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 4px;
}
.quality-item-score {
  font-size: 0.75rem;
  margin-top: 4px;
}
.quality-alert {
  margin-top: 12px;
  font-size: 0.75rem;
}
.text-success {
  color: #10B981;
}
.text-danger {
  color: #EF4444;
}

/* 8. Next Actions */
.next-action-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 8px;
}
.next-action-item {
  display: flex;
  align-items: center;
  gap: 8px;
}
.next-action-text {
  font-size: 0.875rem;
  flex: 1;
}
.next-action-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}
.next-action-deadline {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
  white-space: nowrap;
}
.skill-action-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 8px;
}
.skill-action-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.skill-action-text {
  font-size: 0.875rem;
}
.skill-action-reason {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
}
.manager-note-display {
  font-size: 0.875rem;
  color: var(--p-text-muted-color, #6b7280);
  white-space: pre-line;
  margin-bottom: 12px;
}
</style>
