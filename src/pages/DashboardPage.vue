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
            v-for="stat in stats"
            :key="stat.label"
            class="stat-card"
            :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }"
          >
            <template #content>
              <div class="stat-header">
                <span
                  class="stat-icon"
                  :style="{ backgroundColor: colorBg(stat.color), color: colorFg(stat.color) }"
                >
                  <i :class="mapIcon(stat.icon)"></i>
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
                <Knob
                  :modelValue="feedbackSummary.satisfaction"
                  valueTemplate="{value}%"
                  :size="80"
                  :strokeWidth="8"
                  valueColor="#10B981"
                  readonly
                />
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

// mdi → PrimeIcons mapping
const ICON_MAP = {
  'mdi-chat-processing': 'pi pi-comments',
  'mdi-check-circle': 'pi pi-check-circle',
  'mdi-database': 'pi pi-database',
  'mdi-account-group': 'pi pi-users',
}

const COLORS = {
  primary: { fg: 'var(--p-primary-color)', bg: 'var(--p-primary-50)' },
  success: { fg: '#10B981', bg: '#ECFDF5' },
  secondary: { fg: '#06B6D4', bg: '#ECFEFF' },
  error: { fg: '#EF4444', bg: '#FEF2F2' },
  warning: { fg: '#F59E0B', bg: '#FFFBEB' },
}

function mapIcon(mdi) { return ICON_MAP[mdi] || 'pi pi-circle' }
function colorFg(c) { return COLORS[c]?.fg || COLORS.primary.fg }
function colorBg(c) { return COLORS[c]?.bg || COLORS.primary.bg }
</script>

<style scoped>
.dashboard-page {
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

/* Stats grid */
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
  transition: box-shadow 0.2s ease;
}

.stat-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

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

/* Activity timeline */
.activity-timeline :deep(.p-timeline-event-content) {
  flex: 1;
}

.timeline-dot {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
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

/* Feedback layout */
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
