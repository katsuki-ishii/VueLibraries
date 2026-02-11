<template>
  <Drawer
    :visible="modelValue"
    @update:visible="$emit('update:modelValue', $event)"
    position="right"
    :style="{ width: '400px' }"
    class="notification-drawer"
  >
    <template #header>
      <div class="drawer-header">
        <h3>通知</h3>
        <span v-if="unreadCount > 0" class="unread-chip">{{ unreadCount }}件未読</span>
      </div>
    </template>

    <div class="drawer-actions" v-if="unreadCount > 0">
      <Button
        label="すべて既読"
        text
        size="small"
        @click="$emit('mark-all-read')"
      />
    </div>

    <div v-if="notifications.length > 0" class="notification-list">
      <div
        v-for="item in notifications"
        :key="item.id"
        class="notification-item"
        :class="{ 'notification-unread': !item.read }"
        @click="$emit('mark-read', item.id)"
      >
        <div class="notification-icon" :class="'type-' + item.type">
          <i :class="typeIcon(item.type)" />
        </div>
        <div class="notification-body">
          <div class="notification-title">
            <span v-if="!item.read" class="unread-dot" />
            {{ item.title }}
          </div>
          <div class="notification-message">{{ item.message }}</div>
        </div>
        <span class="notification-time">{{ item.time }}</span>
      </div>
    </div>

    <div v-else class="notification-empty">
      <i class="pi pi-check-circle" style="font-size: 2.5rem; opacity: 0.3;" />
      <p>通知はありません</p>
      <small>新しい通知があればここに表示されます</small>
    </div>
  </Drawer>
</template>

<script setup>
import Drawer from 'primevue/drawer'
import Button from 'primevue/button'

defineProps({
  modelValue: { type: Boolean, default: false },
  notifications: { type: Array, default: () => [] },
  unreadCount: { type: Number, default: 0 },
})

defineEmits(['update:modelValue', 'mark-read', 'mark-all-read'])

function typeIcon(type) {
  const icons = {
    info: 'pi pi-info-circle',
    success: 'pi pi-check-circle',
    warning: 'pi pi-exclamation-triangle',
    error: 'pi pi-times-circle',
  }
  return icons[type] || icons.info
}
</script>

<style scoped>
.drawer-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.drawer-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}

.unread-chip {
  background: var(--p-primary-color, #0F6CBD);
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 10px;
}

.drawer-actions {
  margin-bottom: 8px;
}

.notification-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
  border-left: 3px solid transparent;
}

/* Reveal hover */
.notification-item:hover {
  background: rgba(0, 0, 0, 0.02);
}

.notification-unread {
  background: var(--p-highlight-background, rgba(15, 108, 189, 0.06));
  border-left-color: var(--p-primary-color, #0F6CBD);
}

.notification-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 0.9rem;
}

.notification-icon.type-info {
  background: rgba(71, 158, 245, 0.12);
  color: #479EF5;
}

.notification-icon.type-success {
  background: rgba(14, 122, 13, 0.12);
  color: #0E7A0D;
}

.notification-icon.type-warning {
  background: rgba(247, 99, 12, 0.12);
  color: #F7630C;
}

.notification-icon.type-error {
  background: rgba(188, 47, 50, 0.12);
  color: #BC2F32;
}

.notification-body {
  flex: 1;
  min-width: 0;
}

.notification-title {
  font-size: 0.875rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.notification-message {
  font-size: 0.8rem;
  opacity: 0.65;
  line-height: 1.4;
}

.notification-time {
  font-size: 0.7rem;
  opacity: 0.45;
  white-space: nowrap;
  flex-shrink: 0;
}

.unread-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--p-primary-color, #0F6CBD);
  flex-shrink: 0;
}

.notification-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
  opacity: 0.6;
}

.notification-empty p {
  margin: 12px 0 4px;
  font-weight: 500;
}

.notification-empty small {
  opacity: 0.6;
}

/* Fluent Design — Acrylic drawer background */
:deep(.p-drawer) {
  backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.85);
  border-left: 1px solid rgba(0, 0, 0, 0.08);
}

.dark-mode :deep(.p-drawer) {
  background: rgba(40, 40, 40, 0.85);
  border-left-color: rgba(255, 255, 255, 0.08);
}

/* Slide-in motion */
:deep(.p-drawer-enter-active),
:deep(.p-drawer-leave-active) {
  transition: transform 0.35s cubic-bezier(0.1, 0.9, 0.2, 1);
}

:deep(.p-drawer-enter-from) {
  transform: translateX(100%);
}

:deep(.p-drawer-leave-to) {
  transform: translateX(100%);
}
</style>
