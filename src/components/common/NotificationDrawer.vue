<template>
  <v-navigation-drawer
    :model-value="modelValue"
    location="right"
    temporary
    :width="400"
    class="notification-drawer"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <!-- ヘッダー -->
    <div class="d-flex align-center justify-space-between pa-4 drawer-header">
      <div class="d-flex align-center ga-2">
        <h3 class="text-h6 font-weight-semibold" style="color: rgb(var(--v-theme-on-surface));">
          通知
        </h3>
        <v-chip
          v-if="unreadCount > 0"
          color="secondary"
          size="x-small"
          variant="tonal"
        >
          {{ unreadCount }}件未読
        </v-chip>
      </div>
      <div class="d-flex align-center ga-1">
        <v-btn
          v-if="unreadCount > 0"
          variant="text"
          size="small"
          color="primary"
          @click="$emit('mark-all-read')"
        >
          すべて既読
        </v-btn>
        <v-btn
          icon
          variant="text"
          size="small"
          @click="$emit('update:modelValue', false)"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>
    </div>

    <v-divider />

    <!-- 通知リスト -->
    <v-list
      v-if="notifications.length > 0"
      lines="three"
      class="notification-list pa-2"
    >
      <v-list-item
        v-for="item in notifications"
        :key="item.id"
        :class="['notification-item', { 'notification-unread': !item.read }]"
        rounded="sm"
        @click="$emit('mark-read', item.id)"
      >
        <template v-slot:prepend>
          <v-avatar
            :color="typeColor(item.type)"
            size="36"
            variant="tonal"
          >
            <v-icon size="18">{{ typeIcon(item.type) }}</v-icon>
          </v-avatar>
        </template>

        <v-list-item-title class="text-body-2 font-weight-semibold mb-1">
          <span class="d-flex align-center ga-2">
            <span
              v-if="!item.read"
              class="unread-dot"
            />
            {{ item.title }}
          </span>
        </v-list-item-title>

        <v-list-item-subtitle class="text-caption" style="opacity: 0.7; white-space: normal;">
          {{ item.message }}
        </v-list-item-subtitle>

        <template v-slot:append>
          <span class="text-caption notification-time" style="opacity: 0.5;">
            {{ item.time }}
          </span>
        </template>
      </v-list-item>
    </v-list>

    <!-- 空状態 -->
    <div
      v-else
      class="d-flex flex-column align-center justify-center pa-8"
      style="height: 300px; opacity: 0.5;"
    >
      <v-icon size="48" class="mb-4">mdi-bell-check-outline</v-icon>
      <p class="text-body-2 font-weight-medium">通知はありません</p>
      <p class="text-caption">新しい通知があればここに表示されます</p>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  notifications: { type: Array, default: () => [] },
  unreadCount: { type: Number, default: 0 },
})

defineEmits(['update:modelValue', 'mark-read', 'mark-all-read'])

function typeIcon(type) {
  const icons = {
    info: 'mdi-information-outline',
    success: 'mdi-check-circle-outline',
    warning: 'mdi-alert-outline',
    error: 'mdi-alert-circle-outline',
  }
  return icons[type] || icons.info
}

function typeColor(type) {
  const colors = {
    info: 'info',
    success: 'success',
    warning: 'warning',
    error: 'error',
  }
  return colors[type] || colors.info
}
</script>

<style scoped>
.notification-drawer {
  z-index: 2100;
}

.drawer-header {
  min-height: 56px;
}

.notification-list {
  overflow-y: auto;
  max-height: calc(100vh - 72px);
}

.notification-item {
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  margin-bottom: 2px;
}

.notification-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.04) !important;
}

.notification-unread {
  background-color: rgba(var(--v-theme-primary), 0.06) !important;
  border-left-color: rgb(var(--v-theme-primary));
}

.unread-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgb(var(--v-theme-secondary));
  flex-shrink: 0;
}

.notification-time {
  white-space: nowrap;
  font-size: 0.7rem;
}

/* ダークモード対応 */
.v-theme--dark .notification-unread {
  background-color: rgba(var(--v-theme-primary), 0.12) !important;
}

.v-theme--dark .notification-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.08) !important;
}
</style>
