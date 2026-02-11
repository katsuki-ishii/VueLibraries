<template>
  <v-container fluid class="py-8 px-6" style="max-width: 960px;">
    <div class="mb-2">
      <h1 class="text-h5 font-weight-bold mb-1">音声分析設定</h1>
      <p class="text-body-2 text-medium-emphasis">評価基準・閾値・コンプライアンスルールを管理</p>
    </div>
    <v-alert type="info" variant="tonal" density="compact" class="text-body-2 mb-6">
      この設定はテナント全体の音声分析に適用されます
    </v-alert>

    <v-row>
      <v-col cols="12" md="3">
        <v-tabs v-model="activeTab" direction="vertical" color="primary" class="settings-tabs">
          <v-tab value="criteria" prepend-icon="mdi-clipboard-check-outline">評価基準</v-tab>
          <v-tab value="thresholds" prepend-icon="mdi-bell-alert-outline">アラート閾値</v-tab>
          <v-tab value="compliance" prepend-icon="mdi-shield-check-outline">コンプライアンス</v-tab>
          <v-tab value="actions" prepend-icon="mdi-clipboard-list-outline">ネクストアクション</v-tab>
        </v-tabs>
      </v-col>

      <v-col cols="12" md="9">
        <v-tabs-window v-model="activeTab">
          <!-- Tab 1: Evaluation Criteria -->
          <v-tabs-window-item value="criteria">
            <v-card class="pa-6">
              <h2 class="text-subtitle-1 font-weight-bold mb-4">評価基準の重み付け</h2>
              <v-alert v-if="!isWeightValid" type="warning" variant="tonal" density="compact" class="text-body-2 mb-4">
                重みの合計が100%ではありません（現在: {{ totalWeight }}%）
              </v-alert>
              <div v-for="(item, idx) in evaluationCriteria" :key="idx" class="mb-4">
                <div class="d-flex align-center ga-3 mb-1">
                  <v-text-field v-model="item.name" density="compact" variant="outlined" hide-details placeholder="項目名" style="max-width: 200px;" />
                  <span class="text-body-2 font-weight-medium" style="min-width: 40px;">{{ item.weight }}%</span>
                  <v-btn icon size="x-small" variant="text" color="error" @click="removeCriteria(idx)"><v-icon size="18">mdi-close</v-icon></v-btn>
                </div>
                <v-slider v-model="item.weight" :min="0" :max="100" :step="5" color="primary" hide-details class="mx-1" />
                <v-text-field v-model="item.description" density="compact" variant="plain" hide-details placeholder="説明を入力..." class="text-caption mt-n1" />
              </div>
              <div class="d-flex ga-3">
                <v-btn variant="outlined" color="primary" size="small" prepend-icon="mdi-plus" @click="addCriteria">項目を追加</v-btn>
                <v-btn variant="text" size="small" prepend-icon="mdi-restore" @click="resetCriteria">デフォルトに戻す</v-btn>
              </div>
            </v-card>
          </v-tabs-window-item>

          <!-- Tab 2: Alert Thresholds -->
          <v-tabs-window-item value="thresholds">
            <v-card class="pa-6">
              <h2 class="text-subtitle-1 font-weight-bold mb-4">アラート閾値の設定</h2>
              <div class="mb-6">
                <div class="d-flex align-center mb-1">
                  <span class="text-body-2 font-weight-medium">感情スコア閾値: {{ thresholds.sentiment }}</span>
                  <v-chip size="x-small" variant="tonal" color="info" class="ml-2">{{ previewCounts.sentiment }}件該当</v-chip>
                </div>
                <p class="text-caption text-medium-emphasis mb-1">この値未満の通話を要注意としてフラグ</p>
                <v-slider v-model="thresholds.sentiment" :min="0" :max="100" :step="5" color="primary" hide-details />
              </div>
              <div class="mb-6">
                <div class="d-flex align-center mb-1">
                  <span class="text-body-2 font-weight-medium">品質スコア閾値: {{ thresholds.quality }}</span>
                  <v-chip size="x-small" variant="tonal" color="info" class="ml-2">{{ previewCounts.quality }}件該当</v-chip>
                </div>
                <p class="text-caption text-medium-emphasis mb-1">この値未満のCMにスキルアップ提案を出す</p>
                <v-slider v-model="thresholds.quality" :min="0" :max="5" :step="0.5" color="primary" hide-details />
              </div>
              <div class="mb-6">
                <div class="d-flex align-center mb-1">
                  <span class="text-body-2 font-weight-medium">通話時間上限: {{ thresholds.duration }}分</span>
                  <v-chip size="x-small" variant="tonal" color="info" class="ml-2">{{ previewCounts.duration }}件該当</v-chip>
                </div>
                <p class="text-caption text-medium-emphasis mb-1">この時間以上の通話を長時間フラグ</p>
                <v-slider v-model="thresholds.duration" :min="1" :max="60" :step="1" color="primary" hide-details />
              </div>
              <v-list lines="two" class="pa-0">
                <v-list-item class="px-0">
                  <template #title>要注意通話を日次レポートに含める</template>
                  <template #append><v-switch v-model="thresholds.isIncludeInReport" color="primary" hide-details inset /></template>
                </v-list-item>
              </v-list>
            </v-card>
          </v-tabs-window-item>

          <!-- Tab 3: Compliance Rules -->
          <v-tabs-window-item value="compliance">
            <v-card class="pa-6">
              <h2 class="text-subtitle-1 font-weight-bold mb-3">必須フレーズ</h2>
              <v-list density="compact" class="pa-0 mb-3">
                <v-list-item v-for="(phrase, idx) in requiredPhrases" :key="'r'+idx" class="px-0">
                  <template #title><span class="text-body-2">{{ phrase.text }}</span></template>
                  <template #append>
                    <v-switch v-model="phrase.isEnabled" color="primary" hide-details density="compact" inset class="mr-2" />
                    <v-btn icon size="x-small" variant="text" color="error" @click="removeRequiredPhrase(idx)"><v-icon size="16">mdi-close</v-icon></v-btn>
                  </template>
                </v-list-item>
              </v-list>
              <div class="d-flex ga-2 mb-8">
                <v-text-field v-model="newRequired" density="compact" variant="outlined" hide-details placeholder="フレーズを入力..." @keydown.enter="handleAddRequired" />
                <v-btn variant="outlined" color="primary" size="small" @click="handleAddRequired">追加</v-btn>
              </div>

              <v-divider class="mb-4" />
              <h2 class="text-subtitle-1 font-weight-bold mb-3">禁止フレーズ</h2>
              <v-list density="compact" class="pa-0 mb-3">
                <v-list-item v-for="(phrase, idx) in prohibitedPhrases" :key="'p'+idx" class="px-0">
                  <template #title><span class="text-body-2">{{ phrase.text }}</span></template>
                  <template #append>
                    <v-select v-model="phrase.action" :items="detectionActions" density="compact" variant="outlined" hide-details style="max-width: 160px;" class="mr-2" />
                    <v-btn icon size="x-small" variant="text" color="error" @click="removeProhibitedPhrase(idx)"><v-icon size="16">mdi-close</v-icon></v-btn>
                  </template>
                </v-list-item>
              </v-list>
              <div class="d-flex ga-2">
                <v-text-field v-model="newProhibited" density="compact" variant="outlined" hide-details placeholder="フレーズを入力..." @keydown.enter="handleAddProhibited" />
                <v-btn variant="outlined" color="primary" size="small" @click="handleAddProhibited">追加</v-btn>
              </div>
            </v-card>
          </v-tabs-window-item>

          <!-- Tab 4: Next Action Templates -->
          <v-tabs-window-item value="actions">
            <v-card class="pa-6">
              <h2 class="text-subtitle-1 font-weight-bold mb-4">ネクストアクション テンプレート</h2>
              <v-expansion-panels variant="accordion" class="mb-4">
                <v-expansion-panel v-for="(templates, category) in actionTemplates" :key="category" :title="category">
                  <v-expansion-panel-text>
                    <div v-for="(tmpl, idx) in templates" :key="idx" class="d-flex align-center ga-2 mb-3">
                      <v-text-field v-model="tmpl.name" density="compact" variant="outlined" hide-details placeholder="アクション名" class="flex-grow-1" />
                      <v-select v-model="tmpl.deadline" :items="deadlineOptions" density="compact" variant="outlined" hide-details style="max-width: 130px;" />
                      <v-select v-model="tmpl.priority" :items="priorityOptions" density="compact" variant="outlined" hide-details style="max-width: 90px;" />
                      <v-btn icon size="x-small" variant="text" color="error" @click="removeTemplate(category, idx)"><v-icon size="16">mdi-close</v-icon></v-btn>
                    </div>
                    <v-btn variant="text" color="primary" size="small" prepend-icon="mdi-plus" @click="addTemplate(category)">追加</v-btn>
                  </v-expansion-panel-text>
                </v-expansion-panel>
              </v-expansion-panels>
              <v-list lines="two" class="pa-0">
                <v-list-item class="px-0">
                  <template #title>AIによるアクション自動提案を有効にする</template>
                  <template #append><v-switch v-model="isAutoSuggestEnabled" color="primary" hide-details inset /></template>
                </v-list-item>
              </v-list>
            </v-card>
          </v-tabs-window-item>
        </v-tabs-window>

        <!-- Footer -->
        <div class="d-flex justify-end ga-3 mt-4">
          <v-btn variant="tonal" class="text-none" prepend-icon="mdi-restore" @click="resetSettings">リセット</v-btn>
          <v-btn color="primary" variant="flat" class="text-none" prepend-icon="mdi-content-save" @click="saveSettings">保存</v-btn>
        </div>
      </v-col>
    </v-row>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="snackbar.timeout">
      {{ snackbar.message }}
      <template v-slot:actions><v-btn color="white" variant="text" @click="closeSnackbar">閉じる</v-btn></template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useVoiceSettings, DETECTION_ACTIONS, DEADLINE_OPTIONS, PRIORITY_OPTIONS } from '../composables/voice/useVoiceSettings'

// composables
const { snackbar, close: closeSnackbar } = useSnackbar()
const {
  activeTab,
  evaluationCriteria,
  thresholds,
  requiredPhrases,
  prohibitedPhrases,
  actionTemplates,
  isAutoSuggestEnabled,
  totalWeight,
  isWeightValid,
  previewCounts,
  addCriteria,
  removeCriteria,
  resetCriteria,
  addRequiredPhrase,
  removeRequiredPhrase,
  addProhibitedPhrase,
  removeProhibitedPhrase,
  addTemplate,
  removeTemplate,
  saveSettings,
  resetSettings,
} = useVoiceSettings()

// constants
const detectionActions = DETECTION_ACTIONS
const deadlineOptions = DEADLINE_OPTIONS
const priorityOptions = PRIORITY_OPTIONS

// local state
const newRequired = ref('')
const newProhibited = ref('')

// methods
function handleAddRequired() {
  addRequiredPhrase(newRequired.value)
  newRequired.value = ''
}

function handleAddProhibited() {
  addProhibitedPhrase(newProhibited.value)
  newProhibited.value = ''
}
</script>

<style scoped>
.settings-tabs :deep(.v-tab) {
  justify-content: flex-start;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
}
</style>
