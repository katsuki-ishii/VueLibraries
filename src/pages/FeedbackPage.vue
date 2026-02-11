<template>
  <div class="feedback-page">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <div class="page-header-row mb-6">
        <Skeleton height="2rem" width="250px" borderRadius="4px" />
        <Skeleton height="2.5rem" width="160px" borderRadius="4px" />
      </div>
      <div class="stats-grid mb-6">
        <Skeleton v-for="n in 4" :key="n" height="120px" borderRadius="8px" />
      </div>
      <Skeleton height="200px" borderRadius="8px" class="mb-4" />
      <Skeleton height="300px" borderRadius="8px" />
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ヘッダー -->
        <div class="page-header-row mb-6">
          <div>
            <h1 class="page-title">AI回答フィードバック</h1>
            <p class="page-subtitle">ユーザーからのAI回答に対する評価を確認</p>
          </div>
          <Select v-model="period" :options="PERIOD_OPTIONS" class="filter-select" style="width: 160px" />
        </div>

        <!-- サマリカード4枚 -->
        <div class="stats-grid mb-6">
          <!-- 総フィードバック数 -->
          <Card class="stat-card stat-card--blue" :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }">
            <template #content>
              <div class="stat-header mb-3">
                <span class="stat-icon stat-icon--primary">
                  <i class="pi pi-comments"></i>
                </span>
              </div>
              <div class="stat-value">{{ summaryStats.total }}</div>
              <div class="stat-label">総フィードバック数</div>
            </template>
          </Card>

          <!-- 満足度 -->
          <Card class="stat-card stat-card--green" :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }">
            <template #content>
              <div class="stat-header mb-3">
                <div class="knob-glow">
                  <Knob
                    :modelValue="summaryStats.satisfaction"
                    valueTemplate="{value}%"
                    :size="48"
                    :strokeWidth="5"
                    valueColor="#10B981"
                    readonly
                  />
                </div>
              </div>
              <div class="stat-value">{{ summaryStats.satisfaction }}%</div>
              <div class="stat-label">満足度</div>
            </template>
          </Card>

          <!-- 高評価 -->
          <Card class="stat-card stat-card--orange" :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }">
            <template #content>
              <div class="stat-header mb-3">
                <span class="stat-icon stat-icon--primary">
                  <i class="pi pi-thumbs-up"></i>
                </span>
              </div>
              <div class="stat-value">{{ summaryStats.positive }}</div>
              <div class="stat-label">高評価</div>
            </template>
          </Card>

          <!-- 低評価 -->
          <Card class="stat-card stat-card--red" :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }">
            <template #content>
              <div class="stat-header mb-3">
                <span class="stat-icon stat-icon--error">
                  <i class="pi pi-thumbs-down"></i>
                </span>
              </div>
              <div class="stat-value">{{ summaryStats.negative }}</div>
              <div class="stat-label">低評価</div>
            </template>
          </Card>
        </div>

        <!-- カテゴリ別分析 -->
        <Card class="mb-6" :pt="{ body: { style: { padding: '20px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <div class="section-title mb-4">カテゴリ別分析</div>
            <div v-for="cat in categoryStats" :key="cat.name" class="category-row">
              <Tag
                :value="cat.name"
                :severity="cat.isPositive ? 'info' : 'danger'"
                class="category-tag"
              />
              <ProgressBar
                :value="cat.percentage"
                :showValue="false"
                :pt="{ value: { style: { background: cat.isPositive ? 'var(--p-primary-color)' : '#EF4444' } } }"
                style="height: 8px"
                class="flex-1"
              />
              <span class="category-pct-detail">{{ cat.percentage }}% ({{ cat.count }}件)</span>
            </div>
          </template>
        </Card>

        <!-- フィードバック一覧テーブル -->
        <Card :pt="{ body: { style: { padding: '20px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <div class="table-header-row mb-4">
              <div class="section-title">フィードバック一覧</div>
              <Select
                v-model="ratingFilter"
                :options="RATING_OPTIONS"
                placeholder="評価フィルタ"
                class="filter-select"
                style="width: 160px"
              />
            </div>

            <DataTable
              v-model:expandedRows="expandedRows"
              :value="filteredItems"
              :paginator="true"
              :rows="10"
              dataKey="id"
              stripedRows
              class="fluent-table"
            >
              <Column expander style="width: 3rem" />
              <Column field="datetime" header="日時" sortable />
              <Column field="user" header="ユーザー" sortable />
              <Column field="question" header="質問">
                <template #body="{ data }">
                  {{ truncate(data.question, 30) }}
                </template>
              </Column>
              <Column header="評価" sortable sortField="rating" style="width: 80px; text-align: center">
                <template #body="{ data }">
                  <i
                    :class="data.rating === 'positive' ? 'pi pi-thumbs-up' : 'pi pi-thumbs-down'"
                    :style="{ color: data.rating === 'positive' ? 'var(--p-primary-color)' : '#EF4444' }"
                  ></i>
                </template>
              </Column>
              <Column header="カテゴリ">
                <template #body="{ data }">
                  <div class="category-chips">
                    <Tag
                      v-for="cat in data.categories"
                      :key="cat"
                      :value="cat"
                      :severity="isPositiveCategory(cat) ? 'info' : 'danger'"
                      rounded
                    />
                  </div>
                </template>
              </Column>
              <template #expansion="{ data }">
                <div class="expanded-content">
                  <div class="expanded-section">
                    <div class="expanded-label">AI回答</div>
                    <div class="expanded-text" style="white-space: pre-line">{{ data.answer }}</div>
                  </div>
                  <div v-if="data.comment" class="expanded-section">
                    <div class="expanded-label">ユーザーコメント</div>
                    <div class="expanded-text">{{ data.comment }}</div>
                  </div>
                  <div v-else class="expanded-no-comment">コメントなし</div>
                </div>
              </template>
            </DataTable>
          </template>
        </Card>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import Knob from 'primevue/knob'
import ProgressBar from 'primevue/progressbar'
import Select from 'primevue/select'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Skeleton from 'primevue/skeleton'
import { useFeedback } from '../composables/feedback/useFeedback'

// composables
const POSITIVE_CATS = ['回答が正確', '参照元が適切', 'わかりやすい']

const {
  isLoading,
  period,
  ratingFilter,
  summaryStats,
  categoryStats,
  filteredItems,
  PERIOD_OPTIONS,
  RATING_OPTIONS,
} = useFeedback()

const expandedRows = ref([])

function truncate(text, len) {
  return text.length > len ? text.slice(0, len) + '…' : text
}

function isPositiveCategory(cat) {
  return POSITIVE_CATS.includes(cat)
}
</script>

<style scoped>
/* Fluent motion tokens */
.feedback-page {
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

/* Header row */
.page-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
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

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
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

/* Reveal hover glow */
.stat-card--blue:hover  { border-color: rgba(15, 108, 189, 0.3); }
.stat-card--green:hover { border-color: rgba(14, 122, 13, 0.3); }
.stat-card--orange:hover { border-color: rgba(247, 99, 12, 0.3); }
.stat-card--red:hover   { border-color: rgba(188, 47, 50, 0.3); }

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.stat-icon--primary {
  background-color: var(--p-primary-50);
  color: var(--p-primary-color);
}

.stat-icon--error {
  background-color: #FEF2F2;
  color: #EF4444;
}

/* Knob glow */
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

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--p-surface-500);
}

/* Category analysis */
.category-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.category-tag {
  min-width: 120px;
  justify-content: center;
}

.flex-1 {
  flex: 1;
}

.category-pct-detail {
  font-size: 0.875rem;
  color: var(--p-surface-500);
  min-width: 90px;
  text-align: right;
}

/* ======================================
   D) Filter Select — focus glow
   ====================================== */
.filter-select :deep(.p-select:focus-within) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
}

/* Table header */
.table-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

/* ======================================
   B) DataTable rows — hover Reveal
   ====================================== */
.fluent-table :deep(.p-datatable-tbody > tr) {
  transition: var(--fluent-fast);
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.fluent-table :deep(.p-datatable-tbody > tr:hover) {
  background: rgba(0, 0, 0, 0.02) !important;
  border-bottom-color: rgba(15, 108, 189, 0.15);
}

/* ======================================
   C) Expanded row — Motion
   ====================================== */
.fluent-table :deep(.p-datatable-row-expansion > td) {
  padding: 0;
}

/* Category chips in table */
.category-chips {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

/* Expanded row */
.expanded-content {
  padding: 16px;
  background: var(--p-surface-50);
  animation: expandIn 0.25s cubic-bezier(0.1, 0.9, 0.2, 1) both;
}

@keyframes expandIn {
  from {
    opacity: 0;
    max-height: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    max-height: 300px;
    transform: translateY(0);
  }
}

.expanded-section {
  margin-bottom: 12px;
}

.expanded-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--p-surface-500);
  margin-bottom: 4px;
}

.expanded-text {
  font-size: 0.875rem;
}

.expanded-no-comment {
  font-size: 0.75rem;
  color: var(--p-surface-400);
}

/* Utilities */
.mb-3 { margin-bottom: 12px; }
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
