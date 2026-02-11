<template>
  <div class="app-layout">
    <!-- Mobile overlay backdrop -->
    <Transition name="fade">
      <div
        v-if="showSidebar && isDrawerOpen"
        class="sidebar-backdrop"
        @click="isDrawerOpen = false"
      />
    </Transition>

    <!-- Sidebar -->
    <aside v-if="showSidebar" class="app-sidebar" :class="{ open: isDrawerOpen }">
      <div class="sidebar-header">
        <i class="pi pi-box" style="font-size: 1.25rem;" />
        <span class="sidebar-title">PrimeVue</span>
      </div>

      <nav class="sidebar-nav">
        <router-link
          :to="dashboardItem.path"
          class="nav-item"
          :class="{ 'nav-item-active': route.path === dashboardItem.path }"
        >
          <i :class="dashboardItem.icon" />
          <span>{{ dashboardItem.title }}</span>
        </router-link>

        <template v-for="group in navGroups" :key="group.title">
          <div class="nav-group-label">{{ group.title }}</div>
          <router-link
            v-for="item in group.items"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            :class="{ 'nav-item-active': route.path === item.path }"
          >
            <i :class="item.icon" />
            <span>{{ item.title }}</span>
          </router-link>
        </template>
      </nav>

      <div class="sidebar-footer">
        <router-link
          to="/settings"
          class="nav-item"
          :class="{ 'nav-item-active': route.path === '/settings' }"
        >
          <i class="pi pi-cog" />
          <span>設定</span>
        </router-link>
      </div>
    </aside>

    <!-- Main area -->
    <div class="app-main" :class="{ 'has-sidebar': showSidebar && isDrawerOpen }">
      <Toolbar class="app-toolbar">
        <template #start>
          <Button
            v-if="showSidebar"
            icon="pi pi-bars"
            @click="isDrawerOpen = !isDrawerOpen"
            text
            rounded
          />
          <span class="toolbar-title">PrimeVue</span>
        </template>
        <template #end>
          <div class="toolbar-actions">
            <span class="notif-wrapper">
              <Button
                icon="pi pi-bell"
                @click="openNotificationDrawer"
                text
                rounded
              />
              <span v-if="unreadCount > 0" class="notif-badge">{{ unreadCount }}</span>
            </span>
            <Button
              :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
              @click="toggleTheme"
              text
              rounded
            />
            <Avatar
              label="山"
              shape="circle"
              class="user-avatar"
            />
          </div>
        </template>
      </Toolbar>

      <main class="app-content">
        <RouterView v-slot="{ Component }">
          <Transition name="fluent" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </div>

    <Toast position="bottom-right" />

    <NotificationDrawer
      v-model="isNotificationDrawerOpen"
      :notifications="notifications"
      :unread-count="unreadCount"
      @mark-read="markAsRead"
      @mark-all-read="markAllAsRead"
    />

    <CommandPalette v-model="isCommandPaletteOpen" @navigate="isCommandPaletteOpen = false" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import Toolbar from 'primevue/toolbar'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'
import CommandPalette from './components/common/CommandPalette.vue'
import NotificationDrawer from './components/common/NotificationDrawer.vue'
import { useNotifications } from './composables/shared/useNotifications'
import { useSnackbar } from './composables/shared/useSnackbar'

const route = useRoute()
const toast = useToast()

// state
const isDrawerOpen = ref(true)
const isCommandPaletteOpen = ref(false)
const isDark = ref(false)

const {
  notifications,
  unreadCount,
  isNotificationDrawerOpen,
  markAsRead,
  markAllAsRead,
  openDrawer: openNotificationDrawer,
} = useNotifications()

// Snackbar → Toast bridge
const { snackbar } = useSnackbar()
watch(() => snackbar.show, (show) => {
  if (show) {
    const severityMap = { success: 'success', error: 'error', warning: 'warn', info: 'info', secondary: 'info' }
    toast.add({
      severity: severityMap[snackbar.color] || 'info',
      summary: snackbar.message,
      life: snackbar.timeout,
    })
    snackbar.show = false
  }
})

const dashboardItem = { path: '/dashboard', title: 'ダッシュボード', icon: 'pi pi-th-large' }

const navGroups = [
  {
    title: 'AI機能',
    items: [
      { path: '/chat', title: 'チャット', icon: 'pi pi-comments' },
      { path: '/data', title: 'データ編集', icon: 'pi pi-database' },
      { path: '/ai-settings', title: 'AI設定', icon: 'pi pi-sliders-h' },
      { path: '/feedback', title: 'フィードバック', icon: 'pi pi-comment' },
    ],
  },
  {
    title: '音声機能',
    items: [
      { path: '/transcription', title: '文字起こし', icon: 'pi pi-microphone' },
      { path: '/voice-analysis', title: '音声分析', icon: 'pi pi-chart-bar' },
      { path: '/voice-settings', title: '分析設定', icon: 'pi pi-cog' },
    ],
  },
  {
    title: '管理',
    items: [
      { path: '/tenants', title: 'テナント管理', icon: 'pi pi-building' },
      { path: '/users', title: 'ユーザー管理', icon: 'pi pi-users' },
    ],
  },
]

// computed
const showSidebar = computed(() => route.path !== '/login')

// methods
function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark-mode', isDark.value)
}

function handleCommandPaletteShortcut(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    isCommandPaletteOpen.value = true
  }
}

// lifecycle
onMounted(() => {
  document.addEventListener('keydown', handleCommandPaletteShortcut)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleCommandPaletteShortcut)
})
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
  --sidebar-width: 250px;
  --toolbar-height: 48px;
  --sidebar-bg: #111111;
  --sidebar-bg-dark: #0a0a0a;
  --accent-color: #06B6D4;
  --accent-color-light: #22D3EE;
  --fluent-shadow2: 0 1px 2px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
  --fluent-shadow4: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
  --fluent-shadow8: 0 4px 8px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
  --fluent-shadow16: 0 8px 16px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
  /* Fluent motion tokens */
  --fluent-fast: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
  --fluent-normal: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
  --fluent-slow: 0.35s cubic-bezier(0.1, 0.9, 0.2, 1);
}

html,
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI Variable', 'Segoe UI', Inter, system-ui, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  background: #FAFAFA;
}

h1, h2, h3, h4 {
  font-weight: 600;
  letter-spacing: -0.01em;
}

.dark-mode body {
  background: #1F1F1F;
}

/* ====== Common page styles ====== */
.page-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 0.875rem;
  color: var(--p-text-muted-color, var(--p-surface-500));
  margin: 0;
}

.section-title {
  font-size: 0.9375rem;
  font-weight: 700;
}

.section-subtitle {
  font-size: 0.875rem;
  font-weight: 700;
}

/* Utilities */
.mb-2 { margin-bottom: 8px; }
.mb-3 { margin-bottom: 12px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }
.mb-8 { margin-bottom: 32px; }

/* ====== Global dark mode overrides ====== */

/* Table row hover — visible on dark */
.dark-mode .p-datatable .p-datatable-tbody > tr:hover {
  background-color: rgba(255, 255, 255, 0.06) !important;
}

/* Table header tint — visible on dark */
.dark-mode .p-datatable-thead > tr > th {
  background: rgba(255, 255, 255, 0.03);
}

/* Depth effect — dialog/drawer active */
.content-depth-active {
  transform: scale(0.98);
  filter: blur(2px);
  transition: var(--fluent-slow);
}

/* Fluent motion transition */
.fluent-enter-active {
  transition: opacity 0.25s cubic-bezier(0.1, 0.9, 0.2, 1),
    transform 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.fluent-leave-active {
  transition: opacity 0.15s ease-out;
}

.fluent-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fluent-leave-to {
  opacity: 0;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

/* Sidebar */
.app-sidebar {
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  color: rgba(255, 255, 255, 0.9);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  transition: transform var(--fluent-normal), width var(--fluent-normal);
  transform: translateX(-100%);
}

.app-sidebar.open {
  transform: translateX(0);
}

.dark-mode .app-sidebar {
  background: var(--sidebar-bg-dark);
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  font-weight: 600;
  font-size: 1.1rem;
}

.sidebar-title {
  letter-spacing: -0.01em;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 4px 8px;
}

.sidebar-footer {
  padding: 4px 8px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

/* Nav items */
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  border-left: 3px solid transparent;
  transition: all 0.15s ease;
  margin: 1px 0;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.06);
  border-left-color: rgba(255, 255, 255, 0.15);
  color: rgba(255, 255, 255, 0.95);
}

.nav-item-active {
  background: rgba(124, 58, 237, 0.20);
  color: #fff;
  border-left-color: var(--p-primary-color);
}

.nav-item i {
  font-size: 1rem;
  width: 20px;
  text-align: center;
}

.nav-group-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(255, 255, 255, 0.4);
  padding: 16px 12px 4px;
}

/* Mobile sidebar overlay backdrop */
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 99;
  display: none;
}

/* Main area */
.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  transition: margin-left var(--fluent-normal);
}

.app-main.has-sidebar {
  margin-left: var(--sidebar-width);
}

.app-toolbar {
  border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
  box-shadow: none !important;
  background: rgba(255, 255, 255, 0.72) !important;
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
  padding: 0 12px !important;
  min-height: var(--toolbar-height);
  border-radius: 0 !important;
}

.dark-mode .app-toolbar {
  background: rgba(32, 32, 32, 0.72) !important;
  border-bottom-color: rgba(255, 255, 255, 0.08) !important;
}

.toolbar-title {
  font-weight: 600;
  font-size: 1rem;
  margin-left: 4px;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.app-content {
  flex: 1;
  padding: 24px;
  background: var(--p-surface-50, #FAFAFA);
}

.dark-mode .app-content {
  background: var(--p-surface-100, #1F1F1F);
}

/* Notification badge */
.notif-wrapper {
  position: relative;
  display: inline-flex;
}

.notif-badge {
  position: absolute;
  top: 2px;
  right: 2px;
  background: #BC2F32;
  color: white;
  font-size: 0.6rem;
  font-weight: 700;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  pointer-events: none;
}

.user-avatar {
  margin-left: 4px;
  background: var(--p-primary-color) !important;
  color: white !important;
}

/* Responsive — mobile: show backdrop overlay */
@media (max-width: 959px) {
  .sidebar-backdrop {
    display: block;
  }
}
</style>
