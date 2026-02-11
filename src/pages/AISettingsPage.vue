<template>
  <v-container fluid class="py-8 px-6" style="max-width: 960px;">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <v-skeleton-loader type="heading" class="mb-6" />
      <v-row>
        <v-col cols="12" md="3"><v-skeleton-loader type="list-item@4" /></v-col>
        <v-col cols="12" md="9"><v-skeleton-loader type="card, card, actions" /></v-col>
      </v-row>
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ヘッダー -->
        <div class="mb-2">
          <h1 class="text-h5 font-weight-bold mb-1">AI機能設定</h1>
          <p class="text-body-2 text-medium-emphasis">AIチャットの動作を設定・管理</p>
        </div>
        <v-alert type="info" variant="tonal" density="compact" class="text-body-2 mb-6">
          この設定は <strong>名古屋支店</strong> の全ユーザーに適用されます
        </v-alert>

        <!-- タブレイアウト -->
        <v-row>
          <v-col cols="12" md="3">
            <v-tabs v-model="activeTab" direction="vertical" color="primary" class="ai-tabs">
              <v-tab value="model" prepend-icon="mdi-brain">モデル選択</v-tab>
              <v-tab value="prompt" prepend-icon="mdi-text-box">プロンプト</v-tab>
              <v-tab value="params" prepend-icon="mdi-tune-variant">回答設定</v-tab>
              <v-tab value="rag" prepend-icon="mdi-database-search">検索設定</v-tab>
            </v-tabs>
          </v-col>

          <v-col cols="12" md="9">
            <v-tabs-window v-model="activeTab">
              <!-- タブ1: モデル選択 -->
              <v-tabs-window-item value="model">
                <v-item-group v-model="selectedModel" mandatory>
                  <v-row>
                    <v-col v-for="model in models" :key="model.id" cols="12" sm="6">
                      <v-item :value="model.id" v-slot="{ isSelected, toggle }">
                        <v-card
                          :class="['model-card pa-4', { 'model-card--selected': isSelected }]"
                          @click="toggle"
                          style="cursor: pointer;"
                        >
                          <div class="d-flex align-center mb-2">
                            <v-avatar :color="isSelected ? 'primary' : undefined" variant="tonal" size="36" class="mr-3">
                              <v-icon size="small">{{ model.icon }}</v-icon>
                            </v-avatar>
                            <div class="flex-grow-1">
                              <div class="text-subtitle-2 font-weight-bold">{{ model.name }}</div>
                              <div class="text-caption text-medium-emphasis">{{ model.provider }}</div>
                            </div>
                            <v-icon v-if="isSelected" color="primary" size="small">mdi-check-circle</v-icon>
                          </div>
                          <div class="text-body-2 text-medium-emphasis mb-3">{{ model.description }}</div>
                          <div class="d-flex ga-4 text-caption">
                            <span>速度 <v-rating :model-value="model.speed" density="compact" size="x-small" readonly color="secondary" active-color="secondary" length="5" /></span>
                            <span>精度 <v-rating :model-value="model.accuracy" density="compact" size="x-small" readonly color="primary" active-color="primary" length="5" /></span>
                            <span>コスト <v-rating :model-value="model.cost" density="compact" size="x-small" readonly color="warning" active-color="warning" length="5" /></span>
                          </div>
                        </v-card>
                      </v-item>
                    </v-col>
                  </v-row>
                </v-item-group>
              </v-tabs-window-item>

              <!-- タブ2: システムプロンプト -->
              <v-tabs-window-item value="prompt">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-bold mb-3">システムプロンプト</h2>
                  <div class="mb-3">
                    <span class="text-body-2 text-medium-emphasis mr-2">プリセット:</span>
                    <v-chip-group>
                      <v-chip
                        v-for="preset in promptPresets"
                        :key="preset.label"
                        size="small"
                        variant="tonal"
                        color="primary"
                        @click="applyPreset(preset.text)"
                      >
                        {{ preset.label }}
                      </v-chip>
                    </v-chip-group>
                  </div>
                  <v-textarea
                    v-model="systemPrompt"
                    rows="10"
                    counter
                    hide-details="auto"
                    placeholder="システムプロンプトを入力..."
                  />
                </v-card>
              </v-tabs-window-item>

              <!-- タブ3: 回答設定 -->
              <v-tabs-window-item value="params">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-bold mb-4">回答の調整</h2>

                  <!-- 回答の創造性 -->
                  <div class="mb-6">
                    <div class="d-flex align-center mb-1">
                      <span class="text-body-2 font-weight-medium">回答の創造性</span>
                      <v-tooltip location="top">
                        <template #activator="{ props }"><v-icon v-bind="props" size="x-small" class="ml-1" style="opacity: 0.5;">mdi-help-circle-outline</v-icon></template>
                        低いほど同じ質問に対して一貫した回答を返します。高いほど多様な表現で回答します。
                      </v-tooltip>
                    </div>
                    <v-slider v-model="params.temperature" :min="0" :max="2" :step="0.1" color="primary" hide-details>
                      <template #prepend><span class="text-caption text-medium-emphasis" style="white-space: nowrap;">正確重視</span></template>
                      <template #append><span class="text-caption text-medium-emphasis" style="white-space: nowrap;">創造的</span></template>
                    </v-slider>
                  </div>

                  <!-- 回答の長さ -->
                  <div class="mb-6">
                    <div class="d-flex align-center mb-2">
                      <span class="text-body-2 font-weight-medium">回答の長さ</span>
                      <v-tooltip location="top">
                        <template #activator="{ props }"><v-icon v-bind="props" size="x-small" class="ml-1" style="opacity: 0.5;">mdi-help-circle-outline</v-icon></template>
                        AIが返す回答の長さを選択します。簡潔は要点のみ、詳細は丁寧な説明を含みます。
                      </v-tooltip>
                    </div>
                    <v-btn-toggle v-model="params.maxTokens" mandatory color="primary" variant="outlined" divided>
                      <v-btn v-for="opt in maxTokensOptions" :key="opt.value" :value="opt.value" class="text-none">{{ opt.label }}</v-btn>
                    </v-btn-toggle>
                  </div>

                  <!-- 詳細設定 -->
                  <v-expand-transition>
                    <div v-show="isAdvancedMode">
                      <v-divider class="mb-4" />
                      <div>
                        <div class="d-flex align-center mb-1">
                          <span class="text-body-2 font-weight-medium">Top-P（多様性制御）</span>
                          <v-tooltip location="top">
                            <template #activator="{ props }"><v-icon v-bind="props" size="x-small" class="ml-1" style="opacity: 0.5;">mdi-help-circle-outline</v-icon></template>
                            回答生成時に考慮する候補の幅を制御します。通常は変更不要です。
                          </v-tooltip>
                        </div>
                        <div class="d-flex align-center ga-3">
                          <v-slider v-model="params.topP" :min="0" :max="1" :step="0.05" color="primary" hide-details class="flex-grow-1" />
                          <v-text-field v-model.number="params.topP" type="number" density="compact" hide-details style="max-width: 80px;" :step="0.05" :min="0" :max="1" />
                        </div>
                      </div>
                    </div>
                  </v-expand-transition>
                </v-card>
              </v-tabs-window-item>

              <!-- タブ4: 検索設定 -->
              <v-tabs-window-item value="rag">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-bold mb-4">ドキュメント検索の調整</h2>

                  <!-- 参照するドキュメント数 -->
                  <div class="mb-5">
                    <div class="d-flex align-center mb-1">
                      <span class="text-body-2 font-weight-medium">参照するドキュメント数: {{ rag.searchCount }}件</span>
                      <v-tooltip location="top">
                        <template #activator="{ props }"><v-icon v-bind="props" size="x-small" class="ml-1" style="opacity: 0.5;">mdi-help-circle-outline</v-icon></template>
                        回答時に参照するドキュメントの数です。多いほど正確ですが、回答に時間がかかります。
                      </v-tooltip>
                    </div>
                    <v-slider v-model="rag.searchCount" :min="1" :max="10" :step="1" color="primary" hide-details thumb-label>
                      <template #prepend><span class="text-caption text-medium-emphasis" style="white-space: nowrap;">少ない（高速）</span></template>
                      <template #append><span class="text-caption text-medium-emphasis" style="white-space: nowrap;">多い（高精度）</span></template>
                    </v-slider>
                  </div>

                  <!-- 回答の確実性 -->
                  <div class="mb-5">
                    <div class="d-flex align-center mb-1">
                      <span class="text-body-2 font-weight-medium">回答の確実性</span>
                      <v-tooltip location="top">
                        <template #activator="{ props }"><v-icon v-bind="props" size="x-small" class="ml-1" style="opacity: 0.5;">mdi-help-circle-outline</v-icon></template>
                        低いと幅広い情報から回答しますが不正確な場合があります。高いと確実な情報のみ使用します。
                      </v-tooltip>
                    </div>
                    <v-slider v-model="rag.minConfidence" :min="0" :max="100" :step="5" color="primary" hide-details thumb-label>
                      <template #prepend><span class="text-caption text-medium-emphasis" style="white-space: nowrap;">あいまいも含める</span></template>
                      <template #append><span class="text-caption text-medium-emphasis" style="white-space: nowrap;">確実な情報のみ</span></template>
                    </v-slider>
                  </div>

                  <!-- 信頼度スコア表示 -->
                  <v-list lines="two" class="pa-0 mb-4">
                    <v-list-item class="px-0">
                      <template #title>参照元の信頼度を表示</template>
                      <template #subtitle>回答に使用したドキュメントの信頼度スコアをユーザーに表示します</template>
                      <template #append>
                        <v-switch v-model="rag.showScoreInAnswer" color="primary" hide-details inset />
                      </template>
                    </v-list-item>
                  </v-list>

                  <!-- 詳細設定 -->
                  <v-expand-transition>
                    <div v-show="isAdvancedMode">
                      <v-divider class="mb-4" />
                      <v-select
                        v-model="rag.chunkStrategy"
                        :items="chunkStrategies"
                        label="ドキュメント分割方式"
                        class="mb-4"
                        style="max-width: 320px;"
                      />
                      <div>
                        <span class="text-body-2 font-weight-medium">分割オーバーラップ率: {{ rag.overlapRate }}%</span>
                        <v-slider v-model="rag.overlapRate" :min="0" :max="50" :step="5" color="primary" hide-details thumb-label />
                      </div>
                    </div>
                  </v-expand-transition>
                </v-card>
              </v-tabs-window-item>
            </v-tabs-window>

            <!-- フッター -->
            <div class="d-flex align-center justify-space-between mt-4">
              <v-switch v-model="isAdvancedMode" color="primary" hide-details density="compact" label="詳細設定を表示" />
              <div class="d-flex ga-3">
                <v-btn variant="tonal" class="text-none" prepend-icon="mdi-restore" @click="resetSettings">おすすめ設定</v-btn>
                <v-btn color="primary" variant="flat" class="text-none" @click="saveSettings">保存</v-btn>
              </div>
            </div>
          </v-col>
        </v-row>
      </div>
    </Transition>

    <!-- トースト通知 -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="snackbar.timeout">
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="closeSnackbar">閉じる</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { useAISettings } from '../composables/ai/useAISettings'
import { useSnackbar } from '../composables/shared/useSnackbar'

// composables
const { snackbar, close: closeSnackbar } = useSnackbar()
const {
  isLoading,
  activeTab,
  isAdvancedMode,
  models,
  promptPresets,
  chunkStrategies,
  maxTokensOptions,
  selectedModel,
  systemPrompt,
  params,
  rag,
  saveSettings,
  resetSettings,
  applyPreset,
} = useAISettings()
</script>

<style scoped>
.ai-tabs :deep(.v-tab) {
  justify-content: flex-start;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
}

.model-card {
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 4px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
  transition: all 0.2s ease;
}

.model-card:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
  filter: brightness(0.97);
}

.model-card--selected {
  border-color: rgb(var(--v-theme-primary));
  background: rgba(var(--v-theme-primary), 0.04);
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
