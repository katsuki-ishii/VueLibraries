<template>
  <v-container fluid class="py-8 px-6" style="max-width: 960px;">
    <!-- スケルトンローダー -->
    <template v-if="isLoading">
      <v-skeleton-loader type="heading" class="mb-6" />
      <v-row>
        <v-col cols="12" md="3">
          <v-skeleton-loader type="list-item@4" />
        </v-col>
        <v-col cols="12" md="9">
          <v-skeleton-loader type="card, actions" />
        </v-col>
      </v-row>
    </template>

    <!-- メインコンテンツ -->
    <Transition name="fade" mode="out-in">
      <div v-if="!isLoading">
        <!-- ページヘッダー -->
        <div class="mb-6">
          <h1 class="text-h5 font-weight-semibold mb-1">設定</h1>
          <p class="text-body-2 text-medium-emphasis">アカウントとアプリの設定を管理</p>
        </div>

        <!-- タブレイアウト -->
        <v-row>
          <!-- 垂直タブ（デスクトップ） -->
          <v-col cols="12" md="3">
            <v-tabs
              v-model="activeTab"
              direction="vertical"
              color="primary"
              class="settings-tabs"
            >
              <v-tab value="profile" prepend-icon="mdi-account">プロフィール</v-tab>
              <v-tab value="notifications" prepend-icon="mdi-bell">通知</v-tab>
              <v-tab value="theme" prepend-icon="mdi-palette">テーマ</v-tab>
              <v-tab value="language" prepend-icon="mdi-translate">言語</v-tab>
            </v-tabs>
          </v-col>

          <!-- タブコンテンツ -->
          <v-col cols="12" md="9">
            <v-tabs-window v-model="activeTab">
              <!-- プロフィール -->
              <v-tabs-window-item value="profile">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-semibold mb-4">プロフィール</h2>
                  <div class="d-flex align-center mb-6">
                    <v-avatar color="primary" size="64" class="mr-4">
                      <span class="text-h6 font-weight-semibold text-white">{{ profileInitials }}</span>
                    </v-avatar>
                    <v-btn variant="outlined" color="primary" size="small" class="text-none">
                      画像を変更
                    </v-btn>
                  </div>
                  <v-form aria-label="プロフィール設定フォーム" @submit.prevent="handleSaveProfile">
                    <v-text-field
                      v-model="profile.name"
                      label="名前"
                      class="mb-3"
                    />
                    <v-text-field
                      v-model="profile.email"
                      label="メールアドレス"
                      type="email"
                      class="mb-3"
                    />
                    <v-text-field
                      v-model="profile.department"
                      label="所属"
                      class="mb-4"
                    />
                    <div class="d-flex justify-end">
                      <v-btn
                        type="submit"
                        color="primary"
                        variant="flat"
                        class="text-none"
                      >
                        保存
                      </v-btn>
                    </div>
                  </v-form>
                </v-card>
              </v-tabs-window-item>

              <!-- 通知 -->
              <v-tabs-window-item value="notifications">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-semibold mb-4">通知設定</h2>
                  <v-list lines="two" class="pa-0">
                    <v-list-item class="px-0">
                      <template #title>メール通知</template>
                      <template #subtitle>重要な更新をメールで受信します</template>
                      <template #append>
                        <v-switch
                          v-model="notifications.isEmailEnabled"
                          color="primary"
                          hide-details
                          inset
                        />
                      </template>
                    </v-list-item>
                    <v-divider />
                    <v-list-item class="px-0">
                      <template #title>チャット通知</template>
                      <template #subtitle>新着メッセージの通知を受信します</template>
                      <template #append>
                        <v-switch
                          v-model="notifications.isChatEnabled"
                          color="primary"
                          hide-details
                          inset
                        />
                      </template>
                    </v-list-item>
                    <v-divider />
                    <v-list-item class="px-0">
                      <template #title>レポート通知</template>
                      <template #subtitle>月次レポートの通知を受信します</template>
                      <template #append>
                        <v-switch
                          v-model="notifications.isReportEnabled"
                          color="primary"
                          hide-details
                          inset
                        />
                      </template>
                    </v-list-item>
                    <v-divider />
                    <v-list-item class="px-0">
                      <template #title>システム更新通知</template>
                      <template #subtitle>システムメンテナンスやアップデート情報を受信します</template>
                      <template #append>
                        <v-switch
                          v-model="notifications.isSystemUpdateEnabled"
                          color="primary"
                          hide-details
                          inset
                        />
                      </template>
                    </v-list-item>
                  </v-list>
                </v-card>
              </v-tabs-window-item>

              <!-- テーマ -->
              <v-tabs-window-item value="theme">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-semibold mb-4">テーマ設定</h2>
                  <v-list lines="two" class="pa-0 mb-6">
                    <v-list-item class="px-0">
                      <template #title>ダークモード</template>
                      <template #subtitle>現在: {{ currentThemeLabel }}</template>
                      <template #append>
                        <v-switch
                          v-model="isDarkMode"
                          color="primary"
                          hide-details
                          inset
                          @update:model-value="handleToggleDarkMode"
                        />
                      </template>
                    </v-list-item>
                  </v-list>
                  <div class="text-body-2 font-weight-medium mb-3">プライマリカラー</div>
                  <div class="d-flex align-center ga-3">
                    <div class="color-preview bg-primary" />
                    <div class="color-preview bg-secondary" />
                    <div class="color-preview bg-accent" />
                    <span class="text-body-2 text-medium-emphasis ml-2">Indigo × Cyan テーマ</span>
                  </div>
                </v-card>
              </v-tabs-window-item>

              <!-- 言語 -->
              <v-tabs-window-item value="language">
                <v-card class="pa-6">
                  <h2 class="text-subtitle-1 font-weight-semibold mb-4">言語設定</h2>
                  <v-select
                    v-model="selectedLanguage"
                    :items="languages"
                    label="表示言語"
                    class="mb-2"
                    style="max-width: 320px;"
                  />
                  <v-alert
                    type="info"
                    variant="tonal"
                    density="compact"
                    class="text-body-2"
                  >
                    現在は日本語のみ対応しています。他の言語は今後追加予定です。
                  </v-alert>
                </v-card>
              </v-tabs-window-item>
            </v-tabs-window>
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
import { useSettings } from '../composables/settings/useSettings'
import { useSnackbar } from '../composables/shared/useSnackbar'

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

const { snackbar, close: closeSnackbar } = useSnackbar()
</script>

<style scoped>
.settings-tabs :deep(.v-tab) {
  justify-content: flex-start;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
}

.color-preview {
  width: 32px;
  height: 32px;
  border-radius: 4px;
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
