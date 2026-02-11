<template>
  <div class="voice-settings-page">
    <div class="page-header">
      <h1 class="page-title">音声分析設定</h1>
      <p class="page-subtitle">評価基準・閾値・コンプライアンスルールを管理</p>
    </div>
    <Message severity="info" :closable="false" class="mb-6">
      この設定はテナント全体の音声分析に適用されます
    </Message>

    <div class="settings-layout">
      <!-- Sidebar Tabs -->
      <div class="settings-sidebar">
        <div
          v-for="tab in tabItems"
          :key="tab.value"
          class="sidebar-tab"
          :class="{ 'sidebar-tab--active': activeTab === tab.value }"
          @click="activeTab = tab.value"
        >
          <i :class="tab.icon"></i>
          <span>{{ tab.label }}</span>
        </div>
      </div>

      <!-- Content Area -->
      <div class="settings-content">
        <!-- Tab 1: Evaluation Criteria -->
        <Card v-if="activeTab === 'criteria'" :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <h2 class="section-title mb-4">評価基準の重み付け</h2>
            <Message v-if="!isWeightValid" severity="warn" :closable="false" class="mb-4">
              重みの合計が100%ではありません（現在: {{ totalWeight }}%）
            </Message>
            <div v-for="(item, idx) in evaluationCriteria" :key="idx" class="criteria-item">
              <div class="criteria-row">
                <InputText v-model="item.name" placeholder="項目名" style="max-width: 200px;" />
                <span class="weight-label">{{ item.weight }}%</span>
                <Button icon="pi pi-times" severity="danger" text rounded size="small" @click="removeCriteria(idx)" />
              </div>
              <Slider v-model="item.weight" :min="0" :max="100" :step="5" class="criteria-slider" />
              <InputText v-model="item.description" placeholder="説明を入力..." class="criteria-desc" />
            </div>
            <div class="criteria-actions">
              <Button label="項目を追加" icon="pi pi-plus" severity="secondary" outlined size="small" @click="addCriteria" />
              <Button label="デフォルトに戻す" icon="pi pi-refresh" severity="secondary" text size="small" @click="resetCriteria" />
            </div>
          </template>
        </Card>

        <!-- Tab 2: Alert Thresholds -->
        <Card v-if="activeTab === 'thresholds'" :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <h2 class="section-title mb-4">アラート閾値の設定</h2>

            <div class="threshold-item">
              <div class="threshold-header">
                <span class="threshold-label">感情スコア閾値: {{ thresholds.sentiment }}</span>
                <Tag :value="previewCounts.sentiment + '件該当'" severity="info" />
              </div>
              <p class="threshold-desc">この値未満の通話を要注意としてフラグ</p>
              <Slider v-model="thresholds.sentiment" :min="0" :max="100" :step="5" />
            </div>

            <div class="threshold-item">
              <div class="threshold-header">
                <span class="threshold-label">品質スコア閾値: {{ thresholds.quality }}</span>
                <Tag :value="previewCounts.quality + '件該当'" severity="info" />
              </div>
              <p class="threshold-desc">この値未満のCMにスキルアップ提案を出す</p>
              <Slider v-model="thresholds.quality" :min="0" :max="5" :step="0.5" />
            </div>

            <div class="threshold-item">
              <div class="threshold-header">
                <span class="threshold-label">通話時間上限: {{ thresholds.duration }}分</span>
                <Tag :value="previewCounts.duration + '件該当'" severity="info" />
              </div>
              <p class="threshold-desc">この時間以上の通話を長時間フラグ</p>
              <Slider v-model="thresholds.duration" :min="1" :max="60" :step="1" />
            </div>

            <div class="switch-row">
              <div class="switch-info">
                <span class="switch-title">要注意通話を日次レポートに含める</span>
              </div>
              <ToggleSwitch v-model="thresholds.isIncludeInReport" />
            </div>
          </template>
        </Card>

        <!-- Tab 3: Compliance Rules -->
        <Card v-if="activeTab === 'compliance'" :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <h2 class="section-title mb-3">必須フレーズ</h2>
            <div class="phrase-list mb-3">
              <div v-for="(phrase, idx) in requiredPhrases" :key="'r'+idx" class="phrase-item">
                <span class="phrase-text">{{ phrase.text }}</span>
                <ToggleSwitch v-model="phrase.isEnabled" />
                <Button icon="pi pi-times" severity="danger" text rounded size="small" @click="removeRequiredPhrase(idx)" />
              </div>
            </div>
            <div class="phrase-add mb-8">
              <InputText v-model="newRequired" placeholder="フレーズを入力..." class="flex-1" @keydown.enter="handleAddRequired" />
              <Button label="追加" severity="secondary" outlined size="small" @click="handleAddRequired" />
            </div>

            <Divider />
            <h2 class="section-title mb-3">禁止フレーズ</h2>
            <div class="phrase-list mb-3">
              <div v-for="(phrase, idx) in prohibitedPhrases" :key="'p'+idx" class="phrase-item">
                <span class="phrase-text">{{ phrase.text }}</span>
                <Select v-model="phrase.action" :options="detectionActions" optionLabel="title" optionValue="value" style="max-width: 160px;" />
                <Button icon="pi pi-times" severity="danger" text rounded size="small" @click="removeProhibitedPhrase(idx)" />
              </div>
            </div>
            <div class="phrase-add">
              <InputText v-model="newProhibited" placeholder="フレーズを入力..." class="flex-1" @keydown.enter="handleAddProhibited" />
              <Button label="追加" severity="secondary" outlined size="small" @click="handleAddProhibited" />
            </div>
          </template>
        </Card>

        <!-- Tab 4: Next Action Templates -->
        <Card v-if="activeTab === 'actions'" :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
          <template #content>
            <h2 class="section-title mb-4">ネクストアクション テンプレート</h2>
            <Accordion multiple class="mb-4">
              <AccordionPanel v-for="(templates, category) in actionTemplates" :key="category" :value="category">
                <AccordionHeader>{{ category }}</AccordionHeader>
                <AccordionContent>
                  <div v-for="(tmpl, idx) in templates" :key="idx" class="template-row">
                    <InputText v-model="tmpl.name" placeholder="アクション名" class="flex-1" />
                    <Select v-model="tmpl.deadline" :options="deadlineOptions" optionLabel="title" optionValue="value" style="max-width: 130px;" />
                    <Select v-model="tmpl.priority" :options="priorityOptions" optionLabel="title" optionValue="value" style="max-width: 90px;" />
                    <Button icon="pi pi-times" severity="danger" text rounded size="small" @click="removeTemplate(category, idx)" />
                  </div>
                  <Button label="追加" icon="pi pi-plus" severity="secondary" text size="small" @click="addTemplate(category)" />
                </AccordionContent>
              </AccordionPanel>
            </Accordion>

            <div class="switch-row">
              <div class="switch-info">
                <span class="switch-title">AIによるアクション自動提案を有効にする</span>
              </div>
              <ToggleSwitch v-model="isAutoSuggestEnabled" />
            </div>
          </template>
        </Card>

        <!-- Footer -->
        <div class="settings-footer">
          <Button label="リセット" icon="pi pi-refresh" severity="secondary" outlined @click="resetSettings" />
          <Button label="保存" icon="pi pi-save" @click="saveSettings" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Slider from 'primevue/slider'
import ToggleSwitch from 'primevue/toggleswitch'
import Tag from 'primevue/tag'
import Select from 'primevue/select'
import Message from 'primevue/message'
import Divider from 'primevue/divider'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useVoiceSettings, DETECTION_ACTIONS, DEADLINE_OPTIONS, PRIORITY_OPTIONS } from '../composables/voice/useVoiceSettings'

// composables
const toast = useToast()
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

// Snackbar → Toast bridge
watch(() => snackbar.show, (v) => {
  if (v) {
    const sev = { success: 'success', error: 'error', warning: 'warn' }[snackbar.color] || 'info'
    toast.add({ severity: sev, summary: snackbar.message, life: snackbar.timeout })
    closeSnackbar()
  }
})

// constants
const detectionActions = DETECTION_ACTIONS
const deadlineOptions = DEADLINE_OPTIONS
const priorityOptions = PRIORITY_OPTIONS

const tabItems = [
  { value: 'criteria', label: '評価基準', icon: 'pi pi-check-square' },
  { value: 'thresholds', label: 'アラート閾値', icon: 'pi pi-bell' },
  { value: 'compliance', label: 'コンプライアンス', icon: 'pi pi-shield' },
  { value: 'actions', label: 'ネクストアクション', icon: 'pi pi-list' },
]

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
.voice-settings-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px;
}

.page-header {
  margin-bottom: 8px;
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

/* Tab/Content crossfade motion (Fluent Design) */
.settings-content > * {
  animation: content-fade-in 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

@keyframes content-fade-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Layout */
.settings-layout {
  display: flex;
  gap: 24px;
}

/* Sidebar tabs */
.settings-sidebar {
  width: 200px;
  flex-shrink: 0;
}

.sidebar-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--p-surface-600);
  cursor: pointer;
  border-left: 3px solid transparent;
  transition: all 0.15s ease;
  margin-bottom: 2px;
}

.sidebar-tab:hover {
  background: var(--p-surface-100);
  color: var(--p-surface-900);
}

.sidebar-tab--active {
  background: color-mix(in srgb, var(--p-primary-color) 8%, transparent);
  color: var(--p-primary-color);
  border-left-color: var(--p-primary-color);
  font-weight: 600;
}

.sidebar-tab i {
  font-size: 1rem;
  width: 20px;
  text-align: center;
}

/* Content area */
.settings-content {
  flex: 1;
  min-width: 0;
}

/* Input focus glow (Fluent Design) */
:deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
  border-color: #0F6CBD;
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Slider track gradient (Fluent Design) */
:deep(.p-slider-range) {
  background: linear-gradient(90deg, #0F6CBD, #479EF5);
}

/* ToggleSwitch Motion (Fluent Design) */
:deep(.p-toggleswitch-slider) {
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Accordion expand Motion (Fluent Design) */
:deep(.p-accordioncontent-content) {
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.section-title {
  font-size: 0.9375rem;
  font-weight: 700;
  margin: 0;
}

/* Criteria */
.criteria-item {
  margin-bottom: 16px;
}

.criteria-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
}

.weight-label {
  font-size: 0.875rem;
  font-weight: 500;
  min-width: 40px;
}

.criteria-slider {
  margin: 4px 0;
}

.criteria-desc {
  width: 100%;
  font-size: 0.8125rem;
  margin-top: 2px;
}

.criteria-actions {
  display: flex;
  gap: 12px;
}

/* Threshold */
.threshold-item {
  margin-bottom: 24px;
}

.threshold-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.threshold-label {
  font-size: 0.875rem;
  font-weight: 500;
}

.threshold-desc {
  font-size: 0.75rem;
  color: var(--p-surface-500);
  margin: 0 0 4px;
}

/* Switch row */
.switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
}

.switch-title {
  font-size: 0.875rem;
  font-weight: 500;
}

/* Phrase list */
.phrase-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.phrase-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.phrase-text {
  font-size: 0.875rem;
  flex: 1;
}

.phrase-add {
  display: flex;
  gap: 8px;
}

.flex-1 {
  flex: 1;
}

/* Template row */
.template-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

/* Footer */
.settings-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
}

/* Save button success flash (Fluent Design) */
@keyframes save-flash {
  0% { box-shadow: 0 0 0 0 rgba(14, 122, 13, 0.4); }
  50% { box-shadow: 0 0 0 4px rgba(14, 122, 13, 0); }
  100% { box-shadow: 0 0 0 0 rgba(14, 122, 13, 0); }
}

.settings-footer :deep(.p-button:not(.p-button-outlined)):active {
  animation: save-flash 0.6s ease-out;
}

/* Button press (Fluent Design) */
:deep(.p-button:active) {
  transform: scale(0.98);
}

/* Dark mode hover support (Fluent Design) */
@media (prefers-color-scheme: dark) {
  .sidebar-tab:hover {
    background: rgba(255, 255, 255, 0.04);
  }

  .file-item--clickable:hover {
    background: rgba(255, 255, 255, 0.04);
  }
}

/* Utilities */
.mb-3 { margin-bottom: 12px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }
.mb-8 { margin-bottom: 32px; }

/* Responsive */
@media (max-width: 768px) {
  .settings-layout {
    flex-direction: column;
  }

  .settings-sidebar {
    width: 100%;
    display: flex;
    gap: 4px;
    overflow-x: auto;
  }

  .sidebar-tab {
    white-space: nowrap;
    border-left: none;
    border-bottom: 3px solid transparent;
  }

  .sidebar-tab--active {
    border-left-color: transparent;
    border-bottom-color: var(--p-primary-color);
  }
}
</style>
