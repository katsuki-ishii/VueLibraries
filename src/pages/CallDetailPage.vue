<template>
  <v-container fluid class="py-8 px-6" style="max-width: 1200px;">
    <v-skeleton-loader v-if="isLoading" type="article, article, article" />
    <v-alert v-else-if="isNotFound" type="warning" variant="tonal" class="mt-4">
      指定された通話データが見つかりません。
      <template v-slot:append>
        <v-btn variant="text" color="warning" @click="handleBackToList">一覧に戻る</v-btn>
      </template>
    </v-alert>
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading && !isNotFound && callDetail">
        <v-card flat class="mb-4 pa-4">
          <div class="d-flex align-center justify-space-between flex-wrap ga-4">
            <div class="d-flex align-center ga-3">
              <v-btn icon="mdi-arrow-left" variant="text" size="small" @click="handleBackToList" />
              <v-avatar color="primary" variant="tonal" size="36">
                <span class="text-caption font-weight-bold">{{ callDetail.operator.initials }}</span>
              </v-avatar>
              <div>
                <div class="text-body-2 font-weight-bold">{{ callDetail.operator.name }}</div>
                <div class="text-caption text-medium-emphasis">{{ callDetail.datetime }}</div>
              </div>
            </div>
            <div class="d-flex align-center ga-3 flex-wrap">
              <v-chip size="small" variant="tonal" color="primary" prepend-icon="mdi-account">{{ callDetail.customer }}</v-chip>
              <v-chip size="small" variant="tonal" prepend-icon="mdi-clock-outline">{{ callDetail.duration }}</v-chip>
              <v-chip size="small" variant="tonal" :color="callDetail.result.color">{{ callDetail.result.label }}</v-chip>
              <v-progress-circular :model-value="callDetail.emotionScore" :size="40" :width="4" :color="callDetail.emotionScore >= 70 ? 'success' : callDetail.emotionScore >= 40 ? 'warning' : 'error'">
                <span class="text-caption font-weight-bold">{{ callDetail.emotionScore }}</span>
              </v-progress-circular>
            </div>
          </div>
        </v-card>
        <v-card class="mb-4 pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-3">AI通話サマリ</div>
          <div class="text-body-2 mb-3" style="white-space: pre-line;">{{ callDetail.aiSummary }}</div>
          <v-alert type="info" variant="tonal" density="compact" class="text-caption">この分析はAIにより自動生成されています</v-alert>
        </v-card>
        <v-card class="mb-4 pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-3">会話フロー</div>
          <v-timeline density="compact" side="end">
            <v-timeline-item v-for="(msg, i) in callDetail.conversation" :key="i" :dot-color="msg.speaker === 'operator' ? 'primary' : 'secondary'" size="x-small">
              <div class="d-flex align-center ga-2 mb-1">
                <v-chip size="x-small" :color="msg.speaker === 'operator' ? 'primary' : 'secondary'" variant="tonal">{{ msg.speaker === 'operator' ? 'OP' : '顧客' }}</v-chip>
                <span class="text-caption text-medium-emphasis">{{ msg.time }}</span>
                <v-chip size="x-small" :color="msg.emotionColor" variant="tonal">{{ msg.emotion }}</v-chip>
              </div>
              <div class="text-body-2">{{ msg.text }}</div>
              <v-alert v-if="msg.flagText" type="warning" variant="tonal" density="compact" class="mt-1 text-caption">
                <v-icon size="x-small" class="mr-1">mdi-flag</v-icon>{{ msg.flagText }}
              </v-alert>
            </v-timeline-item>
          </v-timeline>
        </v-card>
        <v-card class="mb-4 pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-3">感情分析詳細</div>
          <v-row>
            <v-col cols="12" md="6">
              <div class="text-body-2 font-weight-bold mb-2">感情推移</div>
              <div class="d-flex flex-wrap ga-2 mb-3">
                <v-chip v-for="(s, i) in callDetail.sentimentTimeline" :key="i" :color="s.color" variant="tonal" size="small">{{ s.time }} {{ s.label }}</v-chip>
              </div>
              <v-alert v-if="callDetail.turningPoint" type="warning" variant="tonal" density="compact" class="mb-4 text-caption">
                {{ callDetail.turningPoint.time }} — {{ callDetail.turningPoint.description }}
              </v-alert>
              <div class="d-flex justify-center">
                <v-progress-circular :model-value="callDetail.emotionScore" :size="64" :width="6" :color="callDetail.emotionScore >= 70 ? 'success' : callDetail.emotionScore >= 40 ? 'warning' : 'error'">
                  <span class="text-body-2 font-weight-bold">{{ callDetail.emotionScore }}</span>
                </v-progress-circular>
              </div>
            </v-col>
            <v-col cols="12" md="6">
              <div class="text-body-2 font-weight-bold mb-2">顧客感情</div>
              <div v-for="e in callDetail.customerEmotions" :key="e.name" class="mb-2">
                <div class="d-flex justify-space-between text-caption mb-1"><span>{{ e.name }}</span><span>{{ e.percentage }}%</span></div>
                <v-progress-linear :model-value="e.percentage" height="6" rounded :color="e.color" />
              </div>
              <div class="text-body-2 font-weight-bold mt-4 mb-2">OP感情</div>
              <div v-for="e in callDetail.operatorEmotions" :key="e.name" class="mb-2">
                <div class="d-flex justify-space-between text-caption mb-1"><span>{{ e.name }}</span><span>{{ e.percentage }}%</span></div>
                <v-progress-linear :model-value="e.percentage" height="6" rounded :color="e.color" />
              </div>
            </v-col>
          </v-row>
        </v-card>
        <v-card class="mb-4 pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-3">コンプライアンスチェック</div>
          <v-list density="compact" class="pa-0">
            <v-list-item v-for="(item, i) in callDetail.complianceItems" :key="i" class="px-0">
              <template v-slot:prepend>
                <v-icon :color="item.isPassed ? 'success' : 'error'" size="small" class="mr-2">{{ item.isPassed ? 'mdi-check-circle' : 'mdi-close-circle' }}</v-icon>
              </template>
              <v-list-item-title :class="['text-body-2', { 'text-error font-weight-bold': !item.isPassed }]">{{ item.label }}</v-list-item-title>
            </v-list-item>
          </v-list>
          <div class="mt-3">
            <div class="d-flex justify-space-between text-caption mb-1">
              <span>達成率</span><span>{{ callDetail.complianceScore.passed }}/{{ callDetail.complianceScore.total }}</span>
            </div>
            <v-progress-linear :model-value="complianceRate" height="8" rounded :color="complianceRate >= 80 ? 'success' : 'warning'" />
          </div>
        </v-card>
        <v-card class="mb-4 pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-3">キーワード・トピック遷移</div>
          <v-row>
            <v-col cols="12" md="6">
              <div class="text-body-2 font-weight-bold mb-2">キーワード</div>
              <div class="d-flex flex-wrap ga-2">
                <v-chip v-for="kw in callDetail.keywords" :key="kw.text" :size="kw.size" variant="tonal" color="primary">{{ kw.text }}</v-chip>
              </div>
            </v-col>
            <v-col cols="12" md="6">
              <div class="text-body-2 font-weight-bold mb-2">トピック遷移</div>
              <div class="d-flex flex-wrap align-center ga-1">
                <template v-for="(topic, i) in callDetail.topicFlow" :key="i">
                  <v-chip size="small" variant="tonal" color="secondary">{{ topic }}</v-chip>
                  <v-icon v-if="i < callDetail.topicFlow.length - 1" size="x-small" class="text-medium-emphasis">mdi-chevron-right</v-icon>
                </template>
              </div>
            </v-col>
          </v-row>
        </v-card>
        <v-card class="mb-4 pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-3">対応品質スコア</div>
          <v-row align="center">
            <v-col cols="12" sm="3" class="d-flex flex-column align-center">
              <v-progress-circular :model-value="callDetail.overallQuality" :size="80" :width="8" :color="callDetail.overallQuality >= 80 ? 'success' : callDetail.overallQuality >= 60 ? 'warning' : 'error'">
                <span class="text-h6 font-weight-bold">{{ callDetail.overallQuality }}</span>
              </v-progress-circular>
              <span class="text-caption text-medium-emphasis mt-2">総合スコア</span>
            </v-col>
            <v-col v-for="q in callDetail.qualityItems" :key="q.name" cols="6" sm class="text-center">
              <div class="text-body-2 font-weight-bold mb-1">{{ q.name }}</div>
              <v-rating :model-value="q.score" half-increments readonly density="compact" size="small" color="warning" active-color="warning" />
              <div class="text-caption">
                {{ q.score.toFixed(1) }}
                <span :class="q.score >= q.average ? 'text-success' : 'text-error'">{{ q.score >= q.average ? '↑' : '↓' }} (平均{{ q.average.toFixed(1) }})</span>
              </div>
            </v-col>
          </v-row>
          <v-alert v-if="callDetail.qualityAlert" type="warning" variant="tonal" density="compact" class="mt-3 text-caption">{{ callDetail.qualityAlert }}</v-alert>
        </v-card>
        <v-card class="pa-5">
          <div class="text-subtitle-1 font-weight-bold mb-4">ネクストアクション提案</div>
          <div class="text-body-2 font-weight-bold mb-2">顧客対応アクション</div>
          <v-list density="compact" class="pa-0 mb-4">
            <v-list-item v-for="(action, i) in callDetail.customerActions" :key="i" class="px-0">
              <template v-slot:prepend>
                <v-checkbox v-model="action.isChecked" hide-details density="compact" class="mr-1" />
              </template>
              <v-list-item-title class="text-body-2">{{ action.text }}</v-list-item-title>
              <template v-slot:append>
                <div class="d-flex align-center ga-2">
                  <v-chip size="x-small" :color="action.priority.color" variant="tonal">{{ action.priority.label }}</v-chip>
                  <span class="text-caption text-medium-emphasis" style="white-space: nowrap;">{{ action.deadline }}</span>
                </div>
              </template>
            </v-list-item>
          </v-list>
          <div class="text-body-2 font-weight-bold mb-2">CMスキルアップ提案</div>
          <v-list density="compact" class="pa-0 mb-4">
            <v-list-item v-for="(action, i) in callDetail.skillActions" :key="i" class="px-0">
              <template v-slot:prepend>
                <v-icon size="small" color="primary" class="mr-2">mdi-school</v-icon>
              </template>
              <v-list-item-title class="text-body-2">{{ action.text }}</v-list-item-title>
              <v-list-item-subtitle class="text-caption">{{ action.reason }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
          <v-divider class="mb-4" />
          <div class="text-body-2 font-weight-bold mb-2">マネージャーメモ</div>
          <div class="text-body-2 text-medium-emphasis mb-3" style="white-space: pre-line;">{{ callDetail.managerNote }}</div>
          <v-textarea v-model="managerNote" variant="outlined" rows="3" placeholder="メモを追記..." density="compact" hide-details />
        </v-card>
      </div>
    </Transition>
  </v-container>
</template>

<script setup>
import { useCallDetail } from '../composables/voice/useCallDetail'

const {
  isLoading, callDetail, isNotFound,
  managerNote, complianceRate, handleBackToList,
} = useCallDetail()
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
