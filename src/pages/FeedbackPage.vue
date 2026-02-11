<template>
  <v-container fluid class="py-8 px-6" style="max-width: 1200px;">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <v-skeleton-loader type="heading" class="mb-6" />
      <v-row class="mb-6">
        <v-col v-for="n in 4" :key="n" cols="12" sm="6" md="3">
          <v-skeleton-loader type="card" />
        </v-col>
      </v-row>
      <v-skeleton-loader type="table" />
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ヘッダー -->
        <div class="d-flex align-center justify-space-between mb-6">
          <div>
            <h1 class="text-h5 font-weight-bold mb-1">AI回答フィードバック</h1>
            <p class="text-body-2 text-medium-emphasis">ユーザーからのAI回答に対する評価を確認</p>
          </div>
          <v-select
            v-model="period"
            :items="PERIOD_OPTIONS"
            variant="outlined"
            density="compact"
            hide-details
            style="max-width: 160px;"
          />
        </div>

        <!-- サマリカード 4枚 -->
        <v-row class="mb-6">
          <!-- 総フィードバック数 -->
          <v-col cols="12" sm="6" md="3">
            <v-card class="stat-card pa-4">
              <div class="d-flex align-center justify-space-between mb-3">
                <v-avatar color="primary" variant="tonal" size="40">
                  <v-icon color="primary" size="small">mdi-message-reply-text</v-icon>
                </v-avatar>
              </div>
              <div class="text-h4 font-weight-bold mb-1">{{ summaryStats.total }}</div>
              <div class="text-body-2 text-medium-emphasis">総フィードバック数</div>
            </v-card>
          </v-col>

          <!-- 満足度 -->
          <v-col cols="12" sm="6" md="3">
            <v-card class="stat-card pa-4">
              <div class="d-flex align-center justify-space-between mb-3">
                <v-progress-circular
                  :model-value="summaryStats.satisfaction"
                  :size="48"
                  :width="5"
                  color="success"
                >
                  <span class="text-caption font-weight-bold">{{ summaryStats.satisfaction }}%</span>
                </v-progress-circular>
              </div>
              <div class="text-h4 font-weight-bold mb-1">{{ summaryStats.satisfaction }}%</div>
              <div class="text-body-2 text-medium-emphasis">満足度</div>
            </v-card>
          </v-col>

          <!-- 👍数 -->
          <v-col cols="12" sm="6" md="3">
            <v-card class="stat-card pa-4">
              <div class="d-flex align-center justify-space-between mb-3">
                <v-avatar color="primary" variant="tonal" size="40">
                  <v-icon color="primary" size="small">mdi-thumb-up</v-icon>
                </v-avatar>
              </div>
              <div class="text-h4 font-weight-bold mb-1">{{ summaryStats.positive }}</div>
              <div class="text-body-2 text-medium-emphasis">高評価</div>
            </v-card>
          </v-col>

          <!-- 👎数 -->
          <v-col cols="12" sm="6" md="3">
            <v-card class="stat-card pa-4">
              <div class="d-flex align-center justify-space-between mb-3">
                <v-avatar color="error" variant="tonal" size="40">
                  <v-icon color="error" size="small">mdi-thumb-down</v-icon>
                </v-avatar>
              </div>
              <div class="text-h4 font-weight-bold mb-1">{{ summaryStats.negative }}</div>
              <div class="text-body-2 text-medium-emphasis">低評価</div>
            </v-card>
          </v-col>
        </v-row>

        <!-- カテゴリ別分析 -->
        <v-card class="pa-5 mb-6">
          <div class="text-subtitle-1 font-weight-bold mb-4">カテゴリ別分析</div>
          <div
            v-for="cat in categoryStats"
            :key="cat.name"
            class="d-flex align-center mb-3"
          >
            <v-chip
              :color="cat.isPositive ? 'primary' : 'error'"
              variant="tonal"
              size="small"
              class="mr-3"
              style="min-width: 120px; justify-content: center;"
            >
              {{ cat.name }}
            </v-chip>
            <v-progress-linear
              :model-value="cat.percentage"
              :color="cat.isPositive ? 'primary' : 'error'"
              height="8"
              rounded
              class="flex-grow-1 mr-3"
            />
            <span class="text-body-2 text-medium-emphasis" style="min-width: 90px; text-align: right;">
              {{ cat.percentage }}% ({{ cat.count }}件)
            </span>
          </div>
        </v-card>

        <!-- フィードバック一覧テーブル -->
        <v-card class="pa-5">
          <div class="d-flex align-center justify-space-between mb-4 flex-wrap ga-3">
            <div class="text-subtitle-1 font-weight-bold">フィードバック一覧</div>
            <v-select
              v-model="ratingFilter"
              :items="RATING_OPTIONS"
              variant="outlined"
              density="compact"
              hide-details
              label="評価フィルタ"
              style="max-width: 160px;"
            />
          </div>

          <v-data-table
            :headers="tableHeaders"
            :items="filteredItems"
            :items-per-page="10"
            show-expand
            item-value="id"
            class="feedback-table"
          >
            <template v-slot:item.question="{ item }">
              {{ truncate(item.question, 30) }}
            </template>

            <template v-slot:item.rating="{ item }">
              <v-icon
                :color="item.rating === 'positive' ? 'primary' : 'error'"
                size="small"
              >
                {{ item.rating === 'positive' ? 'mdi-thumb-up' : 'mdi-thumb-down' }}
              </v-icon>
            </template>

            <template v-slot:item.categories="{ item }">
              <div class="d-flex ga-1 flex-wrap">
                <v-chip
                  v-for="cat in item.categories"
                  :key="cat"
                  size="x-small"
                  variant="tonal"
                  :color="isPositiveCategory(cat) ? 'primary' : 'error'"
                >
                  {{ cat }}
                </v-chip>
              </div>
            </template>

            <template v-slot:expanded-row="{ columns, item }">
              <tr>
                <td :colspan="columns.length" class="pa-4" style="background: rgba(var(--v-theme-primary), 0.02);">
                  <div class="mb-3">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">AI回答</div>
                    <div class="text-body-2" style="white-space: pre-line;">{{ item.answer }}</div>
                  </div>
                  <div v-if="item.comment">
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-1">ユーザーコメント</div>
                    <div class="text-body-2">{{ item.comment }}</div>
                  </div>
                  <div v-else class="text-caption text-medium-emphasis" style="opacity: 0.5;">コメントなし</div>
                </td>
              </tr>
            </template>
          </v-data-table>
        </v-card>
      </div>
    </Transition>
  </v-container>
</template>

<script setup>
import { useFeedback } from '../composables/feedback/useFeedback'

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

const tableHeaders = [
  { title: '日時', key: 'datetime', sortable: true },
  { title: 'ユーザー', key: 'user', sortable: true },
  { title: '質問', key: 'question', sortable: false },
  { title: '評価', key: 'rating', sortable: true, align: 'center' },
  { title: 'カテゴリ', key: 'categories', sortable: false },
]

function truncate(text, len) {
  return text.length > len ? text.slice(0, len) + '…' : text
}

function isPositiveCategory(cat) {
  return POSITIVE_CATS.includes(cat)
}
</script>

<style scoped>
.stat-card {
  transition: all 0.2s ease;
}

.stat-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.feedback-table :deep(.v-data-table__tr--expanded td) {
  border-bottom: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
