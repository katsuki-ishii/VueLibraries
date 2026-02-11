<template>
  <div class="voice-analysis-page">
    <!-- ページヘッダー -->
    <div class="page-header">
      <h1 class="page-title">音声分析</h1>
      <p class="page-subtitle">通話データを横断検索し、品質改善対象を特定</p>
    </div>

    <!-- 検索・フィルタパネル -->
    <Card class="filter-card">
      <template #content>
        <div class="filter-grid">
          <!-- Row 1: キーワード + 期間 + アクション -->
          <div class="fg-keyword">
            <IconField>
              <InputIcon class="pi pi-search" />
              <InputText v-model="keyword" placeholder="通話内容を検索..." class="w-full" />
            </IconField>
          </div>
          <div class="fg-date-start">
            <DatePicker v-model="dateStartObj" dateFormat="yy-mm-dd" placeholder="開始日" showIcon class="w-full" />
          </div>
          <div class="fg-date-end">
            <DatePicker v-model="dateEndObj" dateFormat="yy-mm-dd" placeholder="終了日" showIcon class="w-full" />
          </div>
          <div class="fg-actions">
            <Button label="検索" icon="pi pi-search" :loading="isSearching" @click="search" />
            <Button label="クリア" severity="secondary" text @click="clearFilters" />
          </div>

          <!-- Row 2: オペレーター + 通話時間 + 感情スコア -->
          <div class="fg-operator">
            <span class="filter-label">オペレーター</span>
            <AutoComplete
              v-model="selectedOperators"
              :suggestions="filteredOperators"
              multiple
              placeholder="名前で検索..."
              class="w-full"
              @complete="searchOperators"
            />
          </div>
          <div class="fg-duration">
            <span class="filter-label">通話時間</span>
            <Select
              v-model="selectedDuration"
              :options="durationOptions"
              optionLabel="title"
              optionValue="value"
              placeholder="すべて"
              class="w-full"
            />
          </div>
          <div class="fg-sentiment">
            <div class="sentiment-header">
              <span class="filter-label">感情スコア</span>
              <span class="sentiment-value">{{ sentimentRange[0] }} – {{ sentimentRange[1] }}</span>
            </div>
            <div class="slider-track-wrap">
              <Slider v-model="sentimentRange" :min="0" :max="100" :step="1" range class="w-full" />
            </div>
          </div>

          <!-- Row 3: タグフィルタ -->
          <div class="fg-tags">
            <div class="tag-group">
              <span class="filter-label">対応結果</span>
              <div class="tag-chips">
                <Tag
                  v-for="opt in resultOptions"
                  :key="opt.value"
                  :value="opt.label"
                  :severity="getResultSeverity(opt.value)"
                  :class="['filter-chip', { 'filter-chip-active': selectedResults.includes(opt.value) }]"
                  @click="toggleResult(opt.value)"
                  style="cursor: pointer;"
                />
              </div>
            </div>
            <div class="tag-group">
              <span class="filter-label">カテゴリ</span>
              <div class="tag-chips">
                <Tag
                  v-for="cat in categories"
                  :key="cat"
                  :value="cat"
                  severity="secondary"
                  :class="['filter-chip', { 'filter-chip-active': selectedCategories.includes(cat) }]"
                  @click="toggleCategory(cat)"
                  style="cursor: pointer;"
                />
              </div>
            </div>
          </div>
        </div>
      </template>
    </Card>

    <!-- 検索結果サマリ -->
    <div class="summary-grid">
      <Card class="summary-card">
        <template #content>
          <div class="summary-value">{{ summaryStats.count }}件</div>
          <div class="summary-label">検索結果</div>
        </template>
      </Card>
      <Card class="summary-card">
        <template #content>
          <div :class="['summary-knob-wrap', getKnobGlowClass(summaryStats.avgSentiment)]">
            <Knob
              :modelValue="summaryStats.avgSentiment"
              :size="48"
              :strokeWidth="4"
              :valueColor="getSentimentHex(summaryStats.avgSentiment)"
              readonly
              :valueTemplate="`${summaryStats.avgSentiment}`"
            />
          </div>
          <div class="summary-label">平均感情スコア</div>
        </template>
      </Card>
      <Card class="summary-card">
        <template #content>
          <div class="summary-value" :class="{ 'text-error': summaryStats.warningCount > 0 }">{{ summaryStats.warningCount }}件</div>
          <div class="summary-label">要注意通話</div>
        </template>
      </Card>
      <Card class="summary-card">
        <template #content>
          <div class="summary-value">{{ formatDuration(summaryStats.avgDuration) }}</div>
          <div class="summary-label">平均通話時間</div>
        </template>
      </Card>
    </div>

    <!-- 通話一覧テーブル -->
    <Card>
      <template #content>
        <DataTable
          :value="filteredRecords"
          v-model:expandedRows="expandedRows"
          dataKey="id"
          :paginator="true"
          :rows="10"
          :rowsPerPageOptions="[10, 25, 50]"
          sortMode="single"
          stripedRows
          tableStyle="min-width: 60rem"
        >
          <Column expander style="width: 3rem" />
          <Column field="date" header="日時" sortable />
          <Column field="operator" header="オペレーター" sortable />
          <Column field="customer" header="顧客名" sortable />
          <Column field="duration" header="通話時間" sortable>
            <template #body="{ data }">{{ formatDuration(data.duration) }}</template>
          </Column>
          <Column field="sentimentScore" header="感情" sortable>
            <template #body="{ data }">
              <Tag :value="String(data.sentimentScore)" :severity="getSentimentSeverity(data.sentimentScore)" />
            </template>
          </Column>
          <Column field="category" header="カテゴリ" sortable>
            <template #body="{ data }">
              <Tag :value="data.category" severity="secondary" />
            </template>
          </Column>
          <Column field="result" header="対応結果" sortable>
            <template #body="{ data }">
              <Tag :value="data.result" :severity="getResultSeverity(data.result)" />
            </template>
          </Column>
          <Column field="summary" header="AI要約">
            <template #body="{ data }">{{ truncateText(data.summary, 30) }}</template>
          </Column>

          <!-- 展開行 -->
          <template #expansion="{ data }">
            <div class="expansion-content">
              <div class="expansion-section-title">通話要約</div>
              <p class="expansion-summary">{{ data.fullSummary }}</p>

              <div class="expansion-grid">
                <!-- 感情推移 -->
                <div class="expansion-col">
                  <div class="expansion-section-title">感情推移</div>
                  <Timeline :value="data.sentimentTimeline" class="compact-timeline">
                    <template #content="slotProps">
                      <span class="timeline-text">{{ slotProps.item.time }} {{ slotProps.item.emotion }}</span>
                    </template>
                    <template #marker="slotProps">
                      <span class="timeline-marker" :style="{ backgroundColor: getTimelineColor(slotProps.item.color) }" />
                    </template>
                  </Timeline>
                </div>

                <!-- キーワード + アクションアイテム -->
                <div class="expansion-col">
                  <div class="expansion-section-title">キーワード</div>
                  <div class="keyword-group">
                    <Tag
                      v-for="kw in data.keywords"
                      :key="kw.text"
                      :value="kw.text"
                      severity="info"
                      :class="['keyword-tag', `keyword-${getKeywordSize(kw.weight)}`]"
                    />
                  </div>

                  <div class="expansion-section-title" style="margin-top: 16px;">アクションアイテム</div>
                  <div class="action-list">
                    <div v-for="a in data.actionItems" :key="a.id" class="action-item">
                      <Checkbox v-model="a.done" :binary="true" />
                      <span class="action-text" :class="{ 'action-done': a.done }">{{ a.text }}</span>
                    </div>
                  </div>
                </div>

                <!-- 対応品質スコア -->
                <div class="expansion-col">
                  <div class="expansion-section-title">対応品質スコア</div>
                  <div v-for="(label, key) in qualityLabels" :key="key" class="quality-row">
                    <span class="quality-label">{{ label }}</span>
                    <Rating :modelValue="data.qualityScores[key]" readonly :cancel="false" />
                  </div>
                </div>
              </div>

              <!-- 詳細を見るボタン -->
              <div class="expansion-footer">
                <Button
                  label="詳細を見る"
                  icon="pi pi-external-link"
                  iconPos="right"
                  text
                  @click="router.push(`/voice-analysis/${data.id}`)"
                />
              </div>
            </div>
          </template>
        </DataTable>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import DatePicker from 'primevue/datepicker'
import AutoComplete from 'primevue/autocomplete'
import Slider from 'primevue/slider'
import Select from 'primevue/select'
import Tag from 'primevue/tag'
// Divider removed — filter layout uses border-top separators
import Button from 'primevue/button'
import Knob from 'primevue/knob'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Timeline from 'primevue/timeline'
import Checkbox from 'primevue/checkbox'
import Rating from 'primevue/rating'
import { useVoiceAnalysis } from '../composables/voice/useVoiceAnalysis'

const router = useRouter()

const {
  keyword, dateStart, dateEnd, selectedOperators, sentimentRange,
  selectedDuration, selectedResults, selectedCategories, isSearching,
  operators, categories, resultOptions, durationOptions,
  qualityLabels, filteredRecords, summaryStats,
  search, clearFilters, getSentimentColor, getResultColor,
  formatDuration, truncateText, getKeywordSize,
} = useVoiceAnalysis()

// DataTable expansion
const expandedRows = ref({})

// AutoComplete
const filteredOperators = ref([])
function searchOperators(event) {
  const query = event.query.toLowerCase()
  filteredOperators.value = operators.filter(op => op.toLowerCase().includes(query))
}

// DatePicker bridge (composable uses string dates, DatePicker uses Date objects)
const dateStartObj = computed({
  get: () => dateStart.value ? new Date(dateStart.value) : null,
  set: (val) => { dateStart.value = val ? formatDateStr(val) : '' },
})
const dateEndObj = computed({
  get: () => dateEnd.value ? new Date(dateEnd.value) : null,
  set: (val) => { dateEnd.value = val ? formatDateStr(val) : '' },
})
function formatDateStr(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

// Chip toggle helpers
function toggleResult(value) {
  const idx = selectedResults.value.indexOf(value)
  if (idx >= 0) selectedResults.value.splice(idx, 1)
  else selectedResults.value.push(value)
}
function toggleCategory(value) {
  const idx = selectedCategories.value.indexOf(value)
  if (idx >= 0) selectedCategories.value.splice(idx, 1)
  else selectedCategories.value.push(value)
}

// Severity mappers for PrimeVue Tag
function getSentimentSeverity(score) {
  if (score >= 70) return 'success'
  if (score >= 40) return 'warn'
  return 'danger'
}
function getResultSeverity(result) {
  const map = { '解決': 'success', '未解決': 'danger', 'エスカレーション': 'warn', 'フォロー中': 'info' }
  return map[result] || 'secondary'
}

// Sentiment hex for Knob
function getSentimentHex(score) {
  if (score >= 70) return '#10B981'
  if (score >= 40) return '#F59E0B'
  return '#EF4444'
}

// Knob glow class
function getKnobGlowClass(score) {
  if (score >= 70) return 'knob-glow-high'
  if (score >= 40) return 'knob-glow-mid'
  return 'knob-glow-low'
}

// Timeline color helper
function getTimelineColor(color) {
  const map = {
    success: '#10B981', warning: '#F59E0B', error: '#EF4444',
    info: '#06B6D4', grey: '#9E9E9E', primary: '#7C3AED',
  }
  return map[color] || '#9E9E9E'
}
</script>

<style scoped>
.voice-analysis-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 24px;
}

.page-header {
  margin-bottom: 24px;
}
/* page-title, page-subtitle → App.vue global */

/* Filter Card */
.filter-card {
  margin-bottom: 24px;
  box-shadow: var(--fluent-shadow2);
}
.filter-card :deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.3);
}
.filter-card :deep(.p-select:focus),
.filter-card :deep(.p-autocomplete-input:focus),
.filter-card :deep(.p-datepicker-input:focus) {
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.3);
}

/* Unified 12-column grid */
.filter-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 12px 16px;
  align-items: start;
}

/* Row 1: keyword(5) + date-start(2) + date-end(2) + actions(3) */
.fg-keyword    { grid-column: 1 / 6; }
.fg-date-start { grid-column: 6 / 8; }
.fg-date-end   { grid-column: 8 / 10; }
.fg-actions    { grid-column: 10 / 13; display: flex; gap: 6px; justify-content: flex-end; }

/* Row 2: operator(3) + duration(3) + sentiment(6) — with top border, controls aligned at top */
.fg-operator {
  grid-column: 1 / 4;
  display: flex; flex-direction: column; gap: 4px; min-width: 0;
  padding-top: 14px;
  border-top: 1px solid var(--p-surface-200, #e5e7eb);
}
.fg-operator > .filter-label {
  min-height: 1.25rem;
  display: flex;
  align-items: center;
}
.fg-duration {
  grid-column: 4 / 7;
  display: flex; flex-direction: column; gap: 4px; min-width: 0;
  padding-top: 14px;
  border-top: 1px solid var(--p-surface-200, #e5e7eb);
}
.fg-duration > .filter-label {
  min-height: 1.25rem;
  display: flex;
  align-items: center;
}
.fg-sentiment {
  grid-column: 7 / 13;
  display: flex; flex-direction: column; gap: 4px; min-width: 0;
  padding-top: 14px;
  border-top: 1px solid var(--p-surface-200, #e5e7eb);
}
.sentiment-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 1.25rem;
}
.sentiment-value {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--p-primary-color);
  font-variant-numeric: tabular-nums;
}

/* スライダーを入力・セレクトと同じ高さで縦中央に */
.slider-track-wrap {
  min-height: 2.5rem;
  display: flex;
  align-items: center;
  width: 100%;
}
.slider-track-wrap :deep(.p-slider) {
  flex: 1;
}

/* Row 3: tags span full width — with top border */
.fg-tags {
  grid-column: 1 / 13;
  display: flex;
  gap: 32px;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid var(--p-surface-200, #e5e7eb);
}

.filter-label {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--p-text-muted-color, #6b7280);
  white-space: nowrap;
}
.tag-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tag-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.filter-chip {
  opacity: 0.45;
  transition: opacity 0.15s ease;
}
.filter-chip:hover {
  opacity: 0.7;
}
.filter-chip-active {
  opacity: 1;
}

/* Summary Grid */
.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}
@media (max-width: 959px) {
  .filter-grid {
    grid-template-columns: 1fr;
  }
  .fg-keyword, .fg-date-start, .fg-date-end, .fg-actions,
  .fg-operator, .fg-duration, .fg-sentiment, .fg-tags {
    grid-column: 1 / -1;
  }
  .fg-date-start, .fg-duration, .fg-sentiment {
    border-top: none;
    padding-top: 0;
  }
  .fg-tags {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
@media (max-width: 768px) {
  .summary-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
.summary-card {
  text-align: center;
  box-shadow: var(--fluent-shadow4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.summary-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--fluent-shadow8);
}
/* Card backgrounds — uniform, dark-mode safe。コンテンツを縦中央に */
.summary-card :deep(.p-card-body) {
  padding: 16px;
  display: flex;
  flex-direction: column;
  min-height: 7rem;
}
.summary-card :deep(.p-card-content) {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex: 1;
  min-height: 0;
}
.summary-value {
  font-size: 1.5rem;
  font-weight: 700;
}
.summary-knob-wrap {
  margin-bottom: 4px;
  border-radius: 50%;
  transition: box-shadow 0.3s ease;
}
.summary-knob-wrap.knob-glow-high {
  box-shadow: 0 0 12px rgba(16, 185, 129, 0.3);
}
.summary-knob-wrap.knob-glow-mid {
  box-shadow: 0 0 12px rgba(124, 58, 237, 0.3);
}
.summary-knob-wrap.knob-glow-low {
  box-shadow: 0 0 12px rgba(239, 68, 68, 0.3);
}
.summary-label {
  font-size: 0.75rem;
  color: var(--p-text-muted-color, #6b7280);
  margin-top: 4px;
}
.text-error {
  color: #EF4444;
}

/* DataTable — depth: shadow2, row hover reveal */
.voice-analysis-page :deep(.p-datatable .p-datatable-tbody > tr) {
  transition: background-color 0.1s ease;
}
.voice-analysis-page :deep(.p-datatable .p-datatable-tbody > tr:hover) {
  background-color: rgba(0, 0, 0, 0.02) !important;
}

/* Expansion rows — depth: shadow4 inner */
.expansion-content {
  padding: 20px;
  background: var(--p-surface-50, #fafafa);
  border-radius: 8px;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);
}
.expansion-section-title {
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 8px;
}
.expansion-summary {
  font-size: 0.875rem;
  line-height: 1.8;
  margin-bottom: 16px;
}
.expansion-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
@media (max-width: 768px) {
  .expansion-grid {
    grid-template-columns: 1fr;
  }
}
.expansion-col {
  min-width: 0;
}

/* Timeline compact */
.compact-timeline :deep(.p-timeline-event-content) {
  font-size: 0.75rem;
}
.timeline-text {
  font-size: 0.75rem;
}
.timeline-marker {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

/* Keywords */
.keyword-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.keyword-tag.keyword-large {
  font-size: 0.875rem;
  font-weight: 700;
}
.keyword-tag.keyword-default {
  font-size: 0.8125rem;
}
.keyword-tag.keyword-small {
  font-size: 0.75rem;
}

/* Action items */
.action-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.action-item {
  display: flex;
  align-items: center;
  gap: 8px;
}
.action-text {
  font-size: 0.875rem;
}
.action-done {
  text-decoration: line-through;
  opacity: 0.5;
}

/* Quality */
.quality-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.quality-label {
  font-size: 0.875rem;
  min-width: 110px;
}

/* Expansion footer */
.expansion-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
