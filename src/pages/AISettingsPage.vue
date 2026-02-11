<template>
  <div class="ai-settings-page">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <Skeleton height="2rem" width="200px" borderRadius="4px" class="mb-2" />
      <Skeleton height="1rem" width="300px" borderRadius="4px" class="mb-4" />
      <Skeleton height="48px" borderRadius="4px" class="mb-6" />
      <div class="model-grid mb-6">
        <Skeleton v-for="n in 4" :key="n" height="160px" borderRadius="8px" />
      </div>
      <Skeleton height="200px" borderRadius="8px" class="mb-4" />
      <Skeleton height="200px" borderRadius="8px" />
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ヘッダー -->
        <div class="mb-2">
          <h1 class="page-title">AI機能設定</h1>
          <p class="page-subtitle">AIチャットの動作を設定・管理</p>
        </div>
        <Message severity="info" :closable="false" class="mb-6">
          この設定は <strong>名古屋支店</strong> の全ユーザーに適用されます
        </Message>

        <!-- モデル選択 -->
        <div class="section-title mb-3">モデル選択</div>
        <div class="model-grid mb-6">
          <Card
            v-for="model in models"
            :key="model.id"
            :class="['model-card', { 'model-card--selected': selectedModel === model.id }]"
            :pt="{ body: { style: { padding: '16px' } }, content: { style: { padding: 0 } } }"
            @click="selectedModel = model.id"
          >
            <template #content>
              <div class="model-header">
                <span
                  class="model-icon"
                  :style="{
                    backgroundColor: selectedModel === model.id ? 'var(--p-primary-50)' : 'var(--p-surface-100)',
                    color: selectedModel === model.id ? 'var(--p-primary-color)' : 'var(--p-surface-600)',
                  }"
                >
                  <i :class="model.icon"></i>
                </span>
                <div class="model-meta">
                  <div class="model-name">{{ model.name }}</div>
                  <div class="model-provider">{{ model.provider }}</div>
                </div>
                <i v-if="selectedModel === model.id" class="pi pi-check-circle" style="color: var(--p-primary-color)"></i>
              </div>
              <div class="model-desc">{{ model.description }}</div>
              <div class="model-ratings">
                <span class="rating-item">
                  <span class="rating-label">速度</span>
                  <Rating :modelValue="model.speed" :cancel="false" readonly />
                </span>
                <span class="rating-item">
                  <span class="rating-label">精度</span>
                  <Rating :modelValue="model.accuracy" :cancel="false" readonly />
                </span>
                <span class="rating-item">
                  <span class="rating-label">コスト</span>
                  <Rating :modelValue="model.cost" :cancel="false" readonly />
                </span>
              </div>
            </template>
          </Card>
        </div>

        <!-- 回答設定タブ -->
        <Card class="mb-6" :pt="{ body: { style: { padding: '20px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <div class="section-title mb-4">回答の調整</div>
            <Tabs v-model:value="settingsTab">
              <TabList>
                <Tab value="creativity">回答の創造性</Tab>
                <Tab value="length">回答の長さ</Tab>
                <Tab value="docs">参照ドキュメント数</Tab>
                <Tab value="confidence">回答の確実性</Tab>
              </TabList>
              <TabPanels>
                <!-- タブ1: 回答の創造性 -->
                <TabPanel value="creativity">
                  <div class="tab-content">
                    <div class="setting-label">
                      回答の創造性
                      <i class="pi pi-question-circle help-icon" v-tooltip.top="'低いほど同じ質問に対して一貫した回答を返します。高いほど多様な表現で回答します。'"></i>
                    </div>
                    <div class="slider-with-input">
                      <span class="slider-hint">正確重視</span>
                      <Slider v-model="params.temperature" :min="0" :max="2" :step="0.1" class="slider-flex" />
                      <span class="slider-hint">創造的</span>
                      <div class="slider-input-wrap">
                        <InputNumber
                          v-model="params.temperature"
                          :min="0"
                          :max="2"
                          :step="0.1"
                          :minFractionDigits="1"
                          :maxFractionDigits="1"
                        />
                      </div>
                    </div>
                  </div>
                </TabPanel>

                <!-- タブ2: 回答の長さ -->
                <TabPanel value="length">
                  <div class="tab-content">
                    <div class="setting-label">
                      回答の長さ
                      <i class="pi pi-question-circle help-icon" v-tooltip.top="'AIが返す回答の長さを選択します。簡潔は要点のみ、詳細は丁寧な説明を含みます。'"></i>
                    </div>
                    <SelectButton
                      v-model="params.maxTokens"
                      :options="maxTokensOptions"
                      optionLabel="label"
                      optionValue="value"
                    />
                  </div>
                </TabPanel>

                <!-- タブ3: 参照ドキュメント数 -->
                <TabPanel value="docs">
                  <div class="tab-content">
                    <div class="setting-label">
                      参照するドキュメント数: {{ rag.searchCount }}件
                      <i class="pi pi-question-circle help-icon" v-tooltip.top="'回答時に参照するドキュメントの数です。多いほど正確ですが、回答に時間がかかります。'"></i>
                    </div>
                    <div class="slider-row">
                      <span class="slider-hint">少ない（高速）</span>
                      <Slider v-model="rag.searchCount" :min="1" :max="10" :step="1" class="flex-1" />
                      <span class="slider-hint">多い（高精度）</span>
                    </div>
                  </div>
                </TabPanel>

                <!-- タブ4: 回答の確実性 -->
                <TabPanel value="confidence">
                  <div class="tab-content">
                    <div class="setting-label">
                      回答の確実性
                      <i class="pi pi-question-circle help-icon" v-tooltip.top="'低いと幅広い情報から回答しますが不正確な場合があります。高いと確実な情報のみ使用します。'"></i>
                    </div>
                    <div class="slider-row">
                      <span class="slider-hint">あいまいも含める</span>
                      <Slider v-model="rag.minConfidence" :min="0" :max="100" :step="5" class="flex-1" />
                      <span class="slider-hint">確実な情報のみ</span>
                    </div>
                  </div>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </template>
        </Card>

        <!-- システムプロンプト -->
        <Card class="mb-6" :pt="{ body: { style: { padding: '20px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <div class="section-title mb-3">システムプロンプト</div>
            <div class="preset-row mb-3">
              <span class="preset-label">プリセット:</span>
              <div class="preset-chips">
                <Tag
                  v-for="preset in promptPresets"
                  :key="preset.label"
                  :value="preset.label"
                  severity="info"
                  rounded
                  class="preset-chip"
                  @click="applyPreset(preset.text)"
                />
              </div>
            </div>
            <Textarea
              v-model="systemPrompt"
              rows="8"
              class="w-full"
              placeholder="システムプロンプトを入力..."
              autoResize
            />
          </template>
        </Card>

        <!-- フッター -->
        <div class="settings-footer">
          <div class="advanced-toggle">
            <ToggleSwitch v-model="isAdvancedMode" />
            <span class="toggle-label">詳細設定を表示</span>
          </div>
          <div class="footer-actions">
            <Button
              label="おすすめ設定"
              icon="pi pi-refresh"
              severity="secondary"
              outlined
              @click="resetSettings"
            />
            <Button label="保存" @click="saveSettings" />
          </div>
        </div>

        <!-- 詳細設定（展開） -->
        <Transition name="slide">
          <Card
            v-if="isAdvancedMode"
            class="mt-4"
            :pt="{ body: { style: { padding: '20px' } }, content: { style: { padding: 0 } } }"
          >
            <template #content>
              <div class="section-title mb-4">詳細設定（技術パラメータ）</div>

              <div class="advanced-grid">
                <div class="advanced-item">
                  <div class="setting-label">
                    Top-P（多様性制御）
                    <i class="pi pi-question-circle help-icon" v-tooltip.top="'回答生成時に考慮する候補の幅を制御します。通常は変更不要です。'"></i>
                  </div>
                  <div class="slider-with-input">
                    <Slider v-model="params.topP" :min="0" :max="1" :step="0.05" class="slider-flex" />
                    <div class="slider-input-wrap">
                      <InputNumber
                        v-model="params.topP"
                        :min="0"
                        :max="1"
                        :step="0.05"
                        :minFractionDigits="2"
                      />
                    </div>
                  </div>
                </div>

                <div class="advanced-item">
                  <div class="setting-label">ドキュメント分割方式</div>
                  <Select
                    v-model="rag.chunkStrategy"
                    :options="chunkStrategies"
                    optionLabel="title"
                    optionValue="value"
                    style="max-width: 320px"
                  />
                </div>

                <div class="advanced-item">
                  <div class="setting-label">分割オーバーラップ率: {{ rag.overlapRate }}%</div>
                  <Slider v-model="rag.overlapRate" :min="0" :max="50" :step="5" />
                </div>

                <div class="advanced-item">
                  <div class="switch-row">
                    <ToggleSwitch v-model="rag.showScoreInAnswer" />
                    <div>
                      <div class="switch-title">参照元の信頼度を表示</div>
                      <div class="switch-desc">回答に使用したドキュメントの信頼度スコアをユーザーに表示します</div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </Card>
        </Transition>
      </div>
    </Transition>

    <Toast />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import Slider from 'primevue/slider'
import InputNumber from 'primevue/inputnumber'
import SelectButton from 'primevue/selectbutton'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import ToggleSwitch from 'primevue/toggleswitch'
import Rating from 'primevue/rating'
import Message from 'primevue/message'
import Skeleton from 'primevue/skeleton'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import { useAISettings } from '../composables/ai/useAISettings'
import { useSnackbar } from '../composables/shared/useSnackbar'

// composables
const toast = useToast()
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

// Local tab state for the 4 settings tabs
const settingsTab = ref('creativity')

// Snackbar → Toast bridge
watch(() => snackbar.show, (v) => {
  if (v) {
    const sev = { success: 'success', error: 'error', warning: 'warn' }[snackbar.color] || 'info'
    toast.add({ severity: sev, summary: snackbar.message, life: snackbar.timeout })
    closeSnackbar()
  }
})
</script>

<style scoped>
.ai-settings-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px;
}

/* moved to App.vue global */

/* Model grid */
.model-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

@media (max-width: 600px) {
  .model-grid { grid-template-columns: 1fr; }
}

.model-card {
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.model-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.model-card--selected {
  border: 2px solid var(--p-primary-color);
  background: rgba(124, 58, 237, 0.04);
}

.model-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.model-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 0.875rem;
  flex-shrink: 0;
}

.model-meta {
  flex: 1;
  min-width: 0;
}

.model-name {
  font-size: 0.875rem;
  font-weight: 700;
}

.model-provider {
  font-size: 0.75rem;
  color: var(--p-surface-500);
}

.model-desc {
  font-size: 0.875rem;
  color: var(--p-surface-500);
  margin-bottom: 12px;
}

.model-ratings {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.rating-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.rating-label {
  font-size: 0.75rem;
  color: var(--p-surface-500);
}

.model-ratings :deep(.p-rating) {
  gap: 2px;
}

.model-ratings :deep(.p-rating .p-rating-icon) {
  width: 0.75rem;
  height: 0.75rem;
}

/* Tab content — crossfade Motion */
.tab-content {
  padding: 16px 0;
  min-width: 0;
}

.tab-content-enter-active {
  transition: opacity 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.tab-content-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.setting-label {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.help-icon {
  font-size: 0.75rem;
  opacity: 0.5;
  cursor: help;
}

.slider-with-input {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.slider-flex {
  flex: 1 1 0%;
  min-width: 0;
}

.slider-input-wrap {
  flex-shrink: 0;
  width: 88px;
  min-width: 88px;
}

.slider-input-wrap :deep(.p-inputnumber),
.slider-input-wrap :deep(.p-inputnumber input) {
  max-width: 100%;
  box-sizing: border-box;
}

.slider-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.slider-hint {
  font-size: 0.75rem;
  color: var(--p-surface-500);
  white-space: nowrap;
  flex-shrink: 0;
}

.flex-1 {
  flex: 1;
}

/* Slider track gradient */
:deep(.p-slider-range) {
  background: linear-gradient(90deg, var(--p-primary-color), var(--p-primary-400));
}

/* ToggleSwitch motion */
:deep(.p-toggleswitch-slider) {
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Button press */
:deep(.p-button:active) {
  transform: scale(0.98);
}

/* System prompt */
.preset-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.preset-label {
  font-size: 0.875rem;
  color: var(--p-surface-500);
}

.preset-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.preset-chip {
  cursor: pointer;
  transition: opacity 0.15s;
}

.preset-chip:hover {
  opacity: 0.8;
}

.w-full {
  width: 100%;
}

/* Input/Textarea focus glow */
:deep(.p-inputtext:focus),
:deep(.p-textarea:focus) {
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.3);
  border-color: var(--p-primary-color);
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Footer */
.settings-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.advanced-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toggle-label {
  font-size: 0.875rem;
}

.footer-actions {
  display: flex;
  gap: 12px;
}

/* Advanced settings */
.advanced-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.switch-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.switch-title {
  font-size: 0.875rem;
  font-weight: 500;
}

.switch-desc {
  font-size: 0.8125rem;
  color: var(--p-surface-500);
}

/* moved to App.vue global */
.mt-4 { margin-top: 16px; }

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-8px);
}

.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  max-height: 500px;
}
</style>
