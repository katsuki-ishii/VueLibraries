<template>
  <div class="settings-page">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <Skeleton height="2rem" width="160px" borderRadius="4px" class="mb-2" />
      <Skeleton height="1rem" width="280px" borderRadius="4px" class="mb-6" />
      <div class="settings-layout">
        <div class="settings-sidebar-skeleton">
          <Skeleton v-for="n in 4" :key="n" height="40px" borderRadius="4px" class="mb-2" />
        </div>
        <div class="settings-content-skeleton">
          <Skeleton height="300px" borderRadius="8px" />
        </div>
      </div>
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ページヘッダー -->
        <div class="mb-6">
          <h1 class="page-title">設定</h1>
          <p class="page-subtitle">アカウントとアプリの設定を管理</p>
        </div>

        <!-- タブレイアウト -->
        <Tabs v-model:value="activeTab">
          <div class="settings-layout">
            <!-- 垂直タブリスト -->
            <TabList class="settings-tablist">
              <Tab value="profile">
                <i class="pi pi-user" />
                <span>プロフィール</span>
              </Tab>
              <Tab value="notifications">
                <i class="pi pi-bell" />
                <span>通知</span>
              </Tab>
              <Tab value="theme">
                <i class="pi pi-palette" />
                <span>テーマ</span>
              </Tab>
              <Tab value="language">
                <i class="pi pi-globe" />
                <span>言語</span>
              </Tab>
            </TabList>

            <!-- タブコンテンツ -->
            <TabPanels class="settings-panels">
              <!-- プロフィール -->
              <TabPanel value="profile">
                <Card :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
                  <template #content>
                    <h2 class="section-title mb-4">プロフィール</h2>
                    <div class="profile-header mb-6">
                      <Avatar
                        :label="profileInitials"
                        shape="circle"
                        size="xlarge"
                        class="profile-avatar"
                      />
                      <Button
                        label="画像を変更"
                        outlined
                        size="small"
                      />
                    </div>
                    <form @submit.prevent="handleSaveProfile">
                      <div class="form-field mb-3">
                        <label class="form-label">名前</label>
                        <InputText
                          v-model="profile.name"
                          class="w-full"
                        />
                      </div>
                      <div class="form-field mb-3">
                        <label class="form-label">メールアドレス</label>
                        <InputText
                          v-model="profile.email"
                          type="email"
                          class="w-full"
                        />
                      </div>
                      <div class="form-field mb-4">
                        <label class="form-label">所属</label>
                        <InputText
                          v-model="profile.department"
                          class="w-full"
                        />
                      </div>
                      <div class="form-actions">
                        <Button
                          type="submit"
                          label="保存"
                        />
                      </div>
                    </form>
                  </template>
                </Card>
              </TabPanel>

              <!-- 通知 -->
              <TabPanel value="notifications">
                <Card :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
                  <template #content>
                    <h2 class="section-title mb-4">通知設定</h2>
                    <div class="notification-settings">
                      <div class="setting-row">
                        <div class="setting-info">
                          <div class="setting-title">メール通知</div>
                          <div class="setting-desc">重要な更新をメールで受信します</div>
                        </div>
                        <ToggleSwitch v-model="notifications.isEmailEnabled" />
                      </div>
                      <Divider />
                      <div class="setting-row">
                        <div class="setting-info">
                          <div class="setting-title">チャット通知</div>
                          <div class="setting-desc">新着メッセージの通知を受信します</div>
                        </div>
                        <ToggleSwitch v-model="notifications.isChatEnabled" />
                      </div>
                      <Divider />
                      <div class="setting-row">
                        <div class="setting-info">
                          <div class="setting-title">レポート通知</div>
                          <div class="setting-desc">月次レポートの通知を受信します</div>
                        </div>
                        <ToggleSwitch v-model="notifications.isReportEnabled" />
                      </div>
                      <Divider />
                      <div class="setting-row">
                        <div class="setting-info">
                          <div class="setting-title">システム更新通知</div>
                          <div class="setting-desc">システムメンテナンスやアップデート情報を受信します</div>
                        </div>
                        <ToggleSwitch v-model="notifications.isSystemUpdateEnabled" />
                      </div>
                    </div>
                  </template>
                </Card>
              </TabPanel>

              <!-- テーマ -->
              <TabPanel value="theme">
                <Card :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
                  <template #content>
                    <h2 class="section-title mb-4">テーマ設定</h2>
                    <div class="setting-row mb-6">
                      <div class="setting-info">
                        <div class="setting-title">ダークモード</div>
                        <div class="setting-desc">現在: {{ currentThemeLabel }}</div>
                      </div>
                      <ToggleSwitch
                        v-model="isDarkMode"
                        @update:modelValue="handleToggleDarkMode"
                      />
                    </div>
                    <div class="color-section">
                      <div class="color-label">プライマリカラー</div>
                      <div class="color-row">
                        <div class="color-swatch color-primary" />
                        <div class="color-swatch color-secondary" />
                        <div class="color-swatch color-accent" />
                        <span class="color-desc">Indigo × Cyan テーマ</span>
                      </div>
                    </div>
                  </template>
                </Card>
              </TabPanel>

              <!-- 言語 -->
              <TabPanel value="language">
                <Card :pt="{ body: { style: { padding: '24px' } }, content: { style: { padding: 0 } } }">
                  <template #content>
                    <h2 class="section-title mb-4">言語設定</h2>
                    <div class="form-field mb-4" style="max-width: 320px;">
                      <label class="form-label">表示言語</label>
                      <Select
                        v-model="selectedLanguage"
                        :options="languages"
                        optionLabel="title"
                        optionValue="value"
                        class="w-full"
                      />
                    </div>
                    <Message severity="info" :closable="false">
                      現在は日本語のみ対応しています。他の言語は今後追加予定です。
                    </Message>
                  </template>
                </Card>
              </TabPanel>
            </TabPanels>
          </div>
        </Tabs>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import Card from 'primevue/card'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import ToggleSwitch from 'primevue/toggleswitch'
import Select from 'primevue/select'
import Divider from 'primevue/divider'
import Message from 'primevue/message'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import Skeleton from 'primevue/skeleton'
import { useSettings } from '../composables/settings/useSettings'

const {
  isLoading,
  activeTab,
  profile,
  notifications,
  isDarkMode,
  selectedLanguage,
  languages,
  profileInitials,
  currentThemeLabel,
  handleSaveProfile,
  handleToggleDarkMode,
} = useSettings()
</script>

<style scoped>
.settings-page {
  max-width: 960px;
  padding: 32px 24px;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 0.875rem;
  color: var(--p-surface-500);
  margin: 0;
}

/* Skeleton layout */
.settings-sidebar-skeleton {
  width: 200px;
  flex-shrink: 0;
}

.settings-content-skeleton {
  flex: 1;
}

/* Tabs vertical layout */
.settings-layout {
  display: flex;
  gap: 24px;
}

.settings-tablist {
  flex-direction: column;
  width: 200px;
  flex-shrink: 0;
  border-bottom: none !important;
  border-right: 1px solid var(--p-surface-200) !important;
  padding-right: 0;
}

.settings-tablist :deep(.p-tab) {
  justify-content: flex-start;
  text-align: left;
  gap: 10px;
  padding: 10px 16px;
  border-radius: 4px 0 0 4px;
  font-weight: 500;
  font-size: 0.875rem;
  border: none !important;
  border-right: 3px solid transparent !important;
  margin: 0 -1px 2px 0;
  white-space: nowrap;
}

.settings-tablist :deep(.p-tab[data-p-active="true"]) {
  border-right-color: var(--p-primary-color) !important;
  background: var(--p-highlight-background);
  color: var(--p-primary-color);
}

.settings-tablist :deep(.p-tab:hover:not([data-p-active="true"])) {
  background: var(--p-surface-100);
}

.settings-tablist :deep(.p-tablist-active-bar) {
  display: none;
}

.settings-panels {
  flex: 1;
  min-width: 0;
}

/* Section title */
.section-title {
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
}

/* Profile */
.profile-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.profile-avatar {
  background: var(--p-primary-color) !important;
  color: white !important;
  font-weight: 700;
  font-size: 1.25rem;
}

/* Form fields */
.form-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--p-surface-600);
}

.w-full {
  width: 100%;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

/* Notification settings */
.notification-settings {
  display: flex;
  flex-direction: column;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 0;
}

.setting-info {
  flex: 1;
}

.setting-title {
  font-size: 0.875rem;
  font-weight: 600;
}

.setting-desc {
  font-size: 0.8rem;
  color: var(--p-surface-500);
  margin-top: 2px;
}

/* Color preview */
.color-section {
  margin-top: 0;
}

.color-label {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.color-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-swatch {
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.color-primary {
  background: #0F6CBD;
}

.color-secondary {
  background: #479EF5;
}

.color-accent {
  background: #77B7F7;
}

.color-desc {
  font-size: 0.875rem;
  color: var(--p-surface-500);
  margin-left: 4px;
}

/* Spacing utilities */
.mb-2 { margin-bottom: 8px; }
.mb-3 { margin-bottom: 12px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Fluent Design enhancements */

/* Tab content crossfade Motion */
.settings-panels :deep(.p-tabpanel) {
  animation: tabFadeIn 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

@keyframes tabFadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Input focus glow */
:deep(.p-inputtext:focus),
:deep(.p-textarea:focus) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
  border-color: #0F6CBD;
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Slider track gradient */
:deep(.p-slider-range) {
  background: linear-gradient(90deg, #0F6CBD, #479EF5);
}

/* ToggleSwitch motion */
:deep(.p-toggleswitch-slider) {
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Button press */
:deep(.p-button:active) {
  transform: scale(0.98);
}

/* Responsive: stack tabs on mobile */
@media (max-width: 768px) {
  .settings-layout {
    flex-direction: column;
    gap: 16px;
  }

  .settings-tablist {
    width: 100%;
    flex-direction: row !important;
    border-right: none !important;
    border-bottom: 1px solid var(--p-surface-200) !important;
    overflow-x: auto;
  }

  .settings-tablist :deep(.p-tab) {
    border-radius: 4px 4px 0 0;
    border-right: none !important;
    border-bottom: 3px solid transparent !important;
    margin: 0 2px -1px 0;
  }

  .settings-tablist :deep(.p-tab[data-p-active="true"]) {
    border-bottom-color: var(--p-primary-color) !important;
    border-right-color: transparent !important;
  }

  .settings-sidebar-skeleton {
    width: 100%;
    display: flex;
    gap: 8px;
  }
}
</style>
