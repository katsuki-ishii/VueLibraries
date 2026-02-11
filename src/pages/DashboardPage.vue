<template>
  <v-container fluid class="py-8 px-6" style="max-width: 1200px;">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <v-row class="mb-6">
        <v-col v-for="n in 4" :key="n" cols="12" sm="6" md="3">
          <v-skeleton-loader type="card" />
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" md="8">
          <v-skeleton-loader type="article, article" />
        </v-col>
        <v-col cols="12" md="4">
          <v-skeleton-loader type="actions" />
        </v-col>
      </v-row>
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ページヘッダー -->
        <div class="mb-6">
          <h1 class="text-h5 font-weight-bold mb-1">ダッシュボード</h1>
          <p class="text-body-2 text-medium-emphasis">業務状況の概要</p>
        </div>

        <!-- 統計カード4枚 -->
        <v-row class="mb-6">
          <v-col
            v-for="stat in stats"
            :key="stat.label"
            cols="12"
            sm="6"
            md="3"
          >
            <v-card class="stat-card pa-4">
              <div class="d-flex align-center justify-space-between mb-3">
                <v-avatar :color="stat.color" variant="tonal" size="40">
                  <v-icon :color="stat.color" size="small">{{ stat.icon }}</v-icon>
                </v-avatar>
                <v-chip
                  size="x-small"
                  color="success"
                  variant="tonal"
                >
                  {{ stat.trend }}
                </v-chip>
              </div>
              <div class="text-h4 font-weight-bold mb-1">{{ stat.value }}</div>
              <div class="text-body-2 text-medium-emphasis">{{ stat.label }}</div>
            </v-card>
          </v-col>
        </v-row>

        <!-- 最近のアクティビティ -->
        <v-row>
          <v-col cols="12">
            <v-card class="pa-5">
              <div class="text-subtitle-1 font-weight-bold mb-4">最近のアクティビティ</div>
              <v-timeline density="compact" side="end">
                <v-timeline-item
                  v-for="activity in activities"
                  :key="activity.id"
                  :dot-color="activity.color"
                  size="x-small"
                >
                  <div class="d-flex align-center justify-space-between">
                    <div>
                      <span class="text-body-2">{{ activity.text }}</span>
                    </div>
                    <span class="text-caption text-medium-emphasis ml-4" style="white-space: nowrap;">{{ activity.time }}</span>
                  </div>
                </v-timeline-item>
              </v-timeline>
            </v-card>
          </v-col>
        </v-row>

        <!-- AI回答フィードバック -->
        <v-row class="mt-2">
          <v-col cols="12">
            <v-card elevation="0" border rounded="sm" class="pa-5">
              <div class="text-subtitle-1 font-weight-bold mb-4">AI回答フィードバック</div>

              <v-row>
                <!-- 満足度 -->
                <v-col cols="12" sm="4" class="d-flex flex-column align-center">
                  <v-progress-circular
                    :model-value="feedbackSummary.satisfaction"
                    :size="80"
                    :width="8"
                    color="success"
                  >
                    <span class="text-body-1 font-weight-bold">{{ feedbackSummary.satisfaction }}%</span>
                  </v-progress-circular>
                  <div class="d-flex align-center ga-4 mt-3">
                    <div class="d-flex align-center ga-1">
                      <v-icon size="small" color="success">mdi-thumb-up</v-icon>
                      <span class="text-body-2">{{ feedbackSummary.positive }}</span>
                    </div>
                    <div class="d-flex align-center ga-1">
                      <v-icon size="small" color="error">mdi-thumb-down</v-icon>
                      <span class="text-body-2">{{ feedbackSummary.negative }}</span>
                    </div>
                  </div>
                </v-col>

                <!-- カテゴリ別分析 -->
                <v-col cols="12" sm="8">
                  <div v-for="cat in feedbackCategories" :key="cat.name" class="mb-3">
                    <div class="d-flex align-center justify-space-between mb-1">
                      <v-chip size="small" variant="tonal" color="primary">{{ cat.name }}</v-chip>
                      <span class="text-body-2 text-medium-emphasis">{{ cat.percentage }}%</span>
                    </div>
                    <v-progress-linear
                      :model-value="cat.percentage"
                      height="8"
                      rounded
                      color="primary"
                    />
                  </div>
                </v-col>
              </v-row>

              <!-- 直近フィードバック5件 -->
              <v-divider class="my-4" />
              <div class="text-body-2 font-weight-bold mb-2">直近のフィードバック</div>
              <v-list density="compact" class="pa-0">
                <v-list-item
                  v-for="(fb, i) in recentFeedback"
                  :key="i"
                  class="px-0"
                >
                  <template v-slot:prepend>
                    <v-icon
                      :color="fb.rating === 'positive' ? 'success' : 'error'"
                      size="small"
                    >
                      {{ fb.rating === 'positive' ? 'mdi-thumb-up' : 'mdi-thumb-down' }}
                    </v-icon>
                  </template>
                  <v-list-item-title class="text-body-2">{{ fb.question }}</v-list-item-title>
                  <template v-slot:append>
                    <span class="text-caption text-medium-emphasis" style="white-space: nowrap;">{{ fb.timestamp }}</span>
                  </template>
                </v-list-item>
              </v-list>
            </v-card>
          </v-col>
        </v-row>
      </div>
    </Transition>

    <!-- トースト通知 -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="closeSnackbar">閉じる</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useDashboard } from '../composables/dashboard/useDashboard'

// composables
const { snackbar, close: closeSnackbar } = useSnackbar()
const {
  isLoading, stats, activities,
  feedbackSummary, feedbackCategories, recentFeedback,
} = useDashboard()
</script>

<style scoped>
.stat-card {
  transition: all 0.2s ease;
}

.stat-card:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
}
</style>
