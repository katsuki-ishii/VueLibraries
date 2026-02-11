<template>
  <div class="dashboard-page">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <div class="stats-grid mb-6">
        <Skeleton v-for="n in 4" :key="n" height="120px" borderRadius="8px" />
      </div>
      <Skeleton height="300px" borderRadius="8px" class="mb-4" />
      <Skeleton height="250px" borderRadius="8px" />
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ページヘッダー -->
        <div class="mb-6">
          <h1 class="page-title">ダッシュボード</h1>
          <p class="page-subtitle">業務状況の概要</p>
        </div>

        <!-- 統計カード4枚 -->
        <div class="stats-grid mb-6">
          <Card
            v-for="(stat, idx) in stats"
            :key="stat.label"
            class="stat-card"
            :class="'stat-card--' + CARD_THEMES[idx].key"
            :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }"
          >
            <template #content>
              <div class="stat-header">
                <span
                  class="stat-icon"
                  :style="{ backgroundColor: colorBg(stat.color), color: colorFg(stat.color) }"
                >
                  <i :class="stat.icon"></i>
                </span>
                <Tag :value="stat.trend" severity="success" />
              </div>
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </template>
          </Card>
        </div>

        <!-- 最近のアクティビティ -->
        <Card class="mb-4" :pt="{ body: { style: { padding: '20px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <div class="section-title mb-4">最近のアクティビティ</div>
            <Timeline :value="activities" class="activity-timeline">
              <template #marker="{ item }">
                <span
                  class="timeline-dot"
                  :style="{ backgroundColor: colorFg(item.color) }"
                ></span>
              </template>
              <template #content="{ item }">
                <div class="activity-row">
                  <span class="activity-text">{{ item.text }}</span>
                  <span class="activity-time">{{ item.time }}</span>
                </div>
              </template>
            </Timeline>
          </template>
        </Card>

        <!-- AI回答フィードバック -->
        <Card
          class="feedback-card"
          :pt="{
            root: { style: { border: '1px solid var(--p-surface-200)' } },
            body: { style: { padding: '20px' } },
            content: { style: { padding: 0 } },
          }"
        >
          <template #content>
            <div class="section-title mb-4">AI回答フィードバック</div>

            <div class="feedback-layout">
              <!-- 満足度 -->
              <div class="feedback-satisfaction">
                <div class="knob-glow">
                  <Knob
                    :modelValue="feedbackSummary.satisfaction"
                    valueTemplate="{value}%"
                    :size="80"
                    :strokeWidth="8"
                    valueColor="#10B981"
                    readonly
                  />
                </div>
                <div class="thumb-row">
                  <span class="thumb-item">
                    <i class="pi pi-thumbs-up" style="color: #10B981"></i>
                    {{ feedbackSummary.positive }}
                  </span>
                  <span class="thumb-item">
                    <i class="pi pi-thumbs-down" style="color: #EF4444"></i>
                    {{ feedbackSummary.negative }}
                  </span>
                </div>
              </div>

              <!-- カテゴリ別分析 -->
              <div class="feedback-categories">
                <div v-for="cat in feedbackCategories" :key="cat.name" class="category-item">
                  <div class="category-header">
                    <Tag :value="cat.name" severity="info" rounded />
                    <span class="category-pct">{{ cat.percentage }}%</span>
                  </div>
                  <ProgressBar
                    :value="cat.percentage"
                    :showValue="false"
                    class="gradient-bar"
                    style="height: 8px"
                  />
                </div>
              </div>
            </div>

            <!-- 直近フィードバック5件 -->
            <Divider />
            <div class="section-subtitle mb-2">直近のフィードバック</div>
            <div class="recent-list">
              <div v-for="(fb, i) in recentFeedback" :key="i" class="recent-item">
                <i
                  :class="fb.rating === 'positive' ? 'pi pi-thumbs-up' : 'pi pi-thumbs-down'"
                  :style="{ color: fb.rating === 'positive' ? '#10B981' : '#EF4444', fontSize: '0.875rem' }"
                />
                <span class="recent-question">{{ fb.question }}</span>
                <span class="recent-time">{{ fb.timestamp }}</span>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </Transition>

    <Toast />
  </div>
</template>

<script setup>
import { watch } from 'vue'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import Timeline from 'primevue/timeline'
import Knob from 'primevue/knob'
import ProgressBar from 'primevue/progressbar'
import Divider from 'primevue/divider'
import Skeleton from 'primevue/skeleton'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useDashboard } from '../composables/dashboard/useDashboard'

// composables
const toast = useToast()
const { snackbar, close: closeSnackbar } = useSnackbar()
const {
  isLoading, stats, activities,
  feedbackSummary, feedbackCategories, recentFeedback,
} = useDashboard()

// Snackbar → Toast bridge
watch(() => snackbar.show, (v) => {
  if (v) {
    const sev = { success: 'success', error: 'error', warning: 'warn' }[snackbar.color] || 'info'
    toast.add({ severity: sev, summary: snackbar.message, life: snackbar.timeout })
    closeSnackbar()
  }
})

const COLORS = {
  primary: { fg: 'var(--p-primary-color)', bg: 'var(--p-primary-50)' },
  success: { fg: '#10B981', bg: '#ECFDF5' },
  secondary: { fg: '#06B6D4', bg: '#ECFEFF' },
  error: { fg: '#EF4444', bg: '#FEF2F2' },
  warning: { fg: '#F59E0B', bg: '#FFFBEB' },
}

const CARD_THEMES = [
  { key: 'blue' },
  { key: 'green' },
  { key: 'orange' },
  { key: 'red' },
]

function colorFg(c) { return COLORS[c]?.fg || COLORS.primary.fg }
function colorBg(c) { return COLORS[c]?.bg || COLORS.primary.bg }
</script>

<style scoped>
/* Fluent motion tokens */
.dashboard-page {
  --fluent-fast: all 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
  --fluent-normal: all 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);

  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
}

.page-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 0.875rem;
  color: var(--p-surface-500);
  margin: 0;
}

.section-title {
  font-size: 0.9375rem;
  font-weight: 700;
}

.section-subtitle {
  font-size: 0.875rem;
  font-weight: 700;
}

/* ======================================
   A) Stats grid — Gradient backgrounds
   ====================================== */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 960px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .stats-grid { grid-template-columns: 1fr; }
}

.stat-card {
  transition: var(--fluent-normal);
  border: 1px solid transparent;
}

/* B) Card hover — Float + Reveal */
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.stat-card:active {
  transform: translateY(0) scale(0.98);
  transition: var(--fluent-fast);
}

/* Per-card gradient backgrounds */
.stat-card--blue {
  background: linear-gradient(135deg, rgba(15, 108, 189, 0.08) 0%, rgba(71, 158, 245, 0.15) 100%);
  border-color: rgba(15, 108, 189, 0.15);
}

.stat-card--green {
  background: linear-gradient(135deg, rgba(14, 122, 13, 0.08) 0%, rgba(14, 122, 13, 0.15) 100%);
  border-color: rgba(14, 122, 13, 0.15);
}

.stat-card--orange {
  background: linear-gradient(135deg, rgba(247, 99, 12, 0.08) 0%, rgba(247, 99, 12, 0.15) 100%);
  border-color: rgba(247, 99, 12, 0.15);
}

.stat-card--red {
  background: linear-gradient(135deg, rgba(188, 47, 50, 0.08) 0%, rgba(188, 47, 50, 0.15) 100%);
  border-color: rgba(188, 47, 50, 0.15);
}

/* Reveal glow on hover — enhanced border */
.stat-card--blue:hover  { border-color: rgba(15, 108, 189, 0.3); }
.stat-card--green:hover { border-color: rgba(14, 122, 13, 0.3); }
.stat-card--orange:hover { border-color: rgba(247, 99, 12, 0.3); }
.stat-card--red:hover   { border-color: rgba(188, 47, 50, 0.3); }

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 1rem;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--p-surface-500);
}

/* ======================================
   C) Activity timeline — Depth & stagger
   ====================================== */
.activity-timeline :deep(.p-timeline-event-content) {
  flex: 1;
}

/* Gradient connector line: primary → transparent */
.activity-timeline :deep(.p-timeline-event-connector) {
  background: linear-gradient(to bottom, var(--p-primary-color), transparent) !important;
}

.timeline-dot {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

/* Staggered fade-in for timeline items */
.activity-timeline :deep(.p-timeline-event) {
  animation: staggerFadeIn 0.4s ease both;
}

.activity-timeline :deep(.p-timeline-event:nth-child(1)) { animation-delay: 0s; }
.activity-timeline :deep(.p-timeline-event:nth-child(2)) { animation-delay: 0.06s; }
.activity-timeline :deep(.p-timeline-event:nth-child(3)) { animation-delay: 0.12s; }
.activity-timeline :deep(.p-timeline-event:nth-child(4)) { animation-delay: 0.18s; }
.activity-timeline :deep(.p-timeline-event:nth-child(5)) { animation-delay: 0.24s; }
.activity-timeline :deep(.p-timeline-event:nth-child(6)) { animation-delay: 0.30s; }

@keyframes staggerFadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.activity-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.activity-text {
  font-size: 0.875rem;
}

.activity-time {
  font-size: 0.75rem;
  color: var(--p-surface-500);
  white-space: nowrap;
}

/* ======================================
   E) Feedback — Knob glow + ProgressBar gradient
   ====================================== */
.feedback-layout {
  display: flex;
  gap: 32px;
}

@media (max-width: 600px) {
  .feedback-layout { flex-direction: column; }
}

.feedback-satisfaction {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;
}

/* Subtle glow around Knob */
.knob-glow {
  position: relative;
  display: inline-flex;
}

.knob-glow::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%);
  pointer-events: none;
}

.thumb-row {
  display: flex;
  gap: 16px;
  margin-top: 12px;
}

.thumb-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.875rem;
}

.feedback-categories {
  flex: 1;
}

.category-item {
  margin-bottom: 12px;
}

.category-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.category-pct {
  font-size: 0.875rem;
  color: var(--p-surface-500);
}

/* ProgressBar gradient fill */
.gradient-bar :deep(.p-progressbar-value) {
  background: linear-gradient(90deg, var(--p-primary-color), #06B6D4) !important;
}

/* Recent feedback list */
.recent-list {
  display: flex;
  flex-direction: column;
}

.recent-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  transition: var(--fluent-fast);
}

.recent-item:hover {
  background: rgba(0, 0, 0, 0.02);
  padding-left: 4px;
}

.recent-item + .recent-item {
  border-top: 1px solid var(--p-surface-100);
}

.recent-question {
  flex: 1;
  font-size: 0.875rem;
}

.recent-time {
  font-size: 0.75rem;
  color: var(--p-surface-500);
  white-space: nowrap;
}

/* Utilities */
.mb-2 { margin-bottom: 8px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
