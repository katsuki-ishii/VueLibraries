<template>
  <v-container fluid class="py-8 px-6" style="max-width: 1400px;">
    <!-- ページヘッダー -->
    <div class="mb-6">
      <h1 class="text-h5 font-weight-bold mb-1">音声分析</h1>
      <p class="text-body-2 text-medium-emphasis">通話データを横断検索し、品質改善対象を特定</p>
    </div>

    <!-- 検索・フィルタパネル -->
    <v-card class="pa-5 mb-6">
      <!-- 1行目: キーワード + 期間 -->
      <v-row dense class="mb-3">
        <v-col cols="12" md="6">
          <v-text-field v-model="keyword" placeholder="通話内容を検索..." prepend-inner-icon="mdi-magnify" clearable variant="outlined" density="compact" hide-details />
        </v-col>
        <v-col cols="6" md="3">
          <v-text-field v-model="dateStart" type="date" label="開始日" variant="outlined" density="compact" hide-details />
        </v-col>
        <v-col cols="6" md="3">
          <v-text-field v-model="dateEnd" type="date" label="終了日" variant="outlined" density="compact" hide-details />
        </v-col>
      </v-row>

      <!-- 2行目: オペレーター + 感情スコア + 通話時間 -->
      <v-row dense class="mb-3" align="center">
        <v-col cols="12" md="4">
          <v-autocomplete v-model="selectedOperators" :items="operators" multiple chips closable-chips label="オペレーター" variant="outlined" density="compact" hide-details />
        </v-col>
        <v-col cols="12" md="5">
          <div class="text-caption text-medium-emphasis mb-1">感情スコア範囲</div>
          <v-range-slider v-model="sentimentRange" :min="0" :max="100" :step="1" color="primary" hide-details class="px-2" />
        </v-col>
        <v-col cols="12" md="3">
          <v-select v-model="selectedDuration" :items="durationOptions" label="通話時間" variant="outlined" density="compact" hide-details />
        </v-col>
      </v-row>

      <!-- 3行目: 対応結果 + カテゴリ + ボタン -->
      <div class="d-flex flex-wrap align-center ga-4">
        <div class="d-flex align-center ga-2 flex-wrap">
          <span class="text-caption font-weight-medium text-medium-emphasis">対応結果:</span>
          <v-chip-group v-model="selectedResults" multiple>
            <v-chip v-for="opt in resultOptions" :key="opt.value" :value="opt.value" :color="opt.color" variant="tonal" size="small" filter>{{ opt.label }}</v-chip>
          </v-chip-group>
        </div>
        <v-divider vertical class="mx-1" style="max-height: 24px;" />
        <div class="d-flex align-center ga-2 flex-wrap">
          <span class="text-caption font-weight-medium text-medium-emphasis">カテゴリ:</span>
          <v-chip-group v-model="selectedCategories" multiple>
            <v-chip v-for="cat in categories" :key="cat" :value="cat" variant="tonal" size="small" filter>{{ cat }}</v-chip>
          </v-chip-group>
        </div>
        <v-spacer />
        <div class="d-flex ga-2">
          <v-btn color="primary" variant="flat" prepend-icon="mdi-magnify" class="text-none" :loading="isSearching" @click="search">検索</v-btn>
          <v-btn variant="text" class="text-none" @click="clearFilters">クリア</v-btn>
        </div>
      </div>
    </v-card>

    <!-- 検索結果サマリ -->
    <v-row class="mb-4" dense align="stretch">
      <v-col cols="6" md="3">
        <v-card flat class="pa-4 text-center border h-100 d-flex flex-column align-center justify-center">
          <div class="text-h5 font-weight-bold">{{ summaryStats.count }}件</div>
          <div class="text-caption text-medium-emphasis">検索結果</div>
        </v-card>
      </v-col>
      <v-col cols="6" md="3">
        <v-card flat class="pa-4 text-center border h-100 d-flex flex-column align-center justify-center">
          <v-progress-circular :model-value="summaryStats.avgSentiment" :color="getSentimentColor(summaryStats.avgSentiment)" :size="48" :width="4">
            <span class="text-body-2 font-weight-bold">{{ summaryStats.avgSentiment }}</span>
          </v-progress-circular>
          <div class="text-caption text-medium-emphasis mt-1">平均感情スコア</div>
        </v-card>
      </v-col>
      <v-col cols="6" md="3">
        <v-card flat class="pa-4 text-center border h-100 d-flex flex-column align-center justify-center">
          <div class="text-h5 font-weight-bold" :class="summaryStats.warningCount > 0 ? 'text-error' : ''">{{ summaryStats.warningCount }}件</div>
          <div class="text-caption text-medium-emphasis">要注意通話</div>
        </v-card>
      </v-col>
      <v-col cols="6" md="3">
        <v-card flat class="pa-4 text-center border h-100 d-flex flex-column align-center justify-center">
          <div class="text-h5 font-weight-bold">{{ formatDuration(summaryStats.avgDuration) }}</div>
          <div class="text-caption text-medium-emphasis">平均通話時間</div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 通話一覧テーブル -->
    <v-card>
      <v-data-table :headers="headers" :items="filteredRecords" :items-per-page="10" :items-per-page-options="[10, 25, 50]" show-expand item-value="id" hover>
        <template #item.duration="{ item }">{{ formatDuration(item.duration) }}</template>
        <template #item.sentimentScore="{ item }">
          <v-chip :color="getSentimentColor(item.sentimentScore)" size="small" variant="tonal">{{ item.sentimentScore }}</v-chip>
        </template>
        <template #item.category="{ item }">
          <v-chip variant="outlined" size="small">{{ item.category }}</v-chip>
        </template>
        <template #item.result="{ item }">
          <v-chip :color="getResultColor(item.result)" size="small">{{ item.result }}</v-chip>
        </template>
        <template #item.summary="{ item }">{{ truncateText(item.summary, 30) }}</template>

        <!-- 展開行 -->
        <template #expanded-row="{ columns, item }">
          <tr>
            <td :colspan="columns.length" class="pa-5" style="background: rgba(var(--v-theme-primary), 0.02);">
              <div class="text-subtitle-2 font-weight-bold mb-2">通話要約</div>
              <p class="text-body-2 mb-4" style="line-height: 1.8;">{{ item.fullSummary }}</p>
              <v-row>
                <!-- 感情推移 -->
                <v-col cols="12" md="4">
                  <div class="text-subtitle-2 font-weight-bold mb-2">感情推移</div>
                  <v-timeline density="compact" side="end">
                    <v-timeline-item v-for="p in item.sentimentTimeline" :key="p.time" :dot-color="p.color" size="x-small">
                      <span class="text-caption">{{ p.time }} {{ p.emotion }}</span>
                    </v-timeline-item>
                  </v-timeline>
                </v-col>
                <!-- キーワード + アクションアイテム -->
                <v-col cols="12" md="4">
                  <div class="text-subtitle-2 font-weight-bold mb-2">キーワード</div>
                  <v-chip-group class="mb-4">
                    <v-chip v-for="kw in item.keywords" :key="kw.text" :size="getKeywordSize(kw.weight)" variant="tonal" color="primary" :class="{ 'font-weight-bold': kw.weight >= 3 }">{{ kw.text }}</v-chip>
                  </v-chip-group>
                  <div class="text-subtitle-2 font-weight-bold mb-2">アクションアイテム</div>
                  <v-list density="compact" class="pa-0" bg-color="transparent">
                    <v-list-item v-for="a in item.actionItems" :key="a.id" class="px-0">
                      <template #prepend><v-checkbox v-model="a.done" hide-details density="compact" color="success" /></template>
                      <v-list-item-title class="text-body-2" :class="{ 'text-decoration-line-through text-medium-emphasis': a.done }">{{ a.text }}</v-list-item-title>
                    </v-list-item>
                  </v-list>
                </v-col>
                <!-- 対応品質スコア -->
                <v-col cols="12" md="4">
                  <div class="text-subtitle-2 font-weight-bold mb-2">対応品質スコア</div>
                  <div v-for="(label, key) in qualityLabels" :key="key" class="d-flex align-center mb-2">
                    <span class="text-body-2" style="min-width: 110px;">{{ label }}</span>
                    <v-rating :model-value="item.qualityScores[key]" density="compact" size="small" readonly color="warning" active-color="warning" />
                  </div>
                </v-col>
              </v-row>
              <!-- 詳細を見るボタン -->
              <div class="d-flex justify-end mt-4">
                <v-btn
                  variant="text"
                  color="primary"
                  append-icon="mdi-open-in-new"
                  @click="router.push(`/voice-analysis/${item.id}`)"
                >
                  詳細を見る
                </v-btn>
              </div>
            </td>
          </tr>
        </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useVoiceAnalysis } from '../composables/voice/useVoiceAnalysis'

const router = useRouter()

const {
  keyword, dateStart, dateEnd, selectedOperators, sentimentRange,
  selectedDuration, selectedResults, selectedCategories, isSearching,
  operators, categories, resultOptions, durationOptions,
  qualityLabels, headers, filteredRecords, summaryStats,
  search, clearFilters, getSentimentColor, getResultColor,
  formatDuration, truncateText, getKeywordSize,
} = useVoiceAnalysis()
</script>

<style scoped>
.v-data-table :deep(.v-data-table__tr--expanded td) {
  border-bottom: none;
}
</style>
