<template>
  <v-app>
    <v-navigation-drawer
      v-if="showSidebar"
      v-model="isDrawerOpen"
      color="sidebar"
      theme="dark"
      width="280"
      mobile-breakpoint="md"
    >
      <v-list class="pa-2">
        <!-- Dashboard (standalone, top) -->
        <v-list-item
          :to="dashboardItem.path"
          :prepend-icon="dashboardItem.icon"
          :title="dashboardItem.title"
          :class="{ 'nav-item-active': route.path === dashboardItem.path }"
          class="nav-item"
          rounded="sm"
        />

        <!-- Grouped navigation -->
        <template v-for="group in navGroups" :key="group.title">
          <v-list-subheader class="nav-subheader mt-4 mb-1">
            {{ group.title }}
          </v-list-subheader>
          <v-list-item
            v-for="item in group.items"
            :key="item.path"
            :to="item.path"
            :prepend-icon="item.icon"
            :title="item.title"
            :class="{ 'nav-item-active': route.path === item.path }"
            class="nav-item"
            rounded="sm"
          />
        </template>
      </v-list>

      <template v-slot:append>
        <v-list density="compact" class="pa-2">
          <v-list-item
            to="/settings"
            prepend-icon="mdi-cog"
            title="設定"
            :class="{ 'nav-item-active': route.path === '/settings' }"
            class="nav-item"
            rounded="sm"
          />
        </v-list>
      </template>
    </v-navigation-drawer>

    <v-app-bar color="surface" :elevation="0" class="app-bar">
      <v-btn
        v-if="showSidebar"
        icon
        variant="text"
        @click="isDrawerOpen = !isDrawerOpen"
      >
        <v-icon>mdi-menu</v-icon>
      </v-btn>
      <v-app-bar-title class="font-weight-semibold">Vuetify</v-app-bar-title>
      <v-spacer />
      <v-btn
        icon
        variant="text"
        @click="openNotificationDrawer"
      >
        <v-badge
          v-if="unreadCount > 0"
          :content="unreadCount"
          color="error"
          floating
        >
          <v-icon>mdi-bell-outline</v-icon>
        </v-badge>
        <v-icon v-else>mdi-bell-outline</v-icon>
      </v-btn>
      <v-btn
        icon
        variant="text"
        @click="toggleTheme"
      >
        <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
      </v-btn>
    </v-app-bar>

    <v-main>
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </v-main>

    <NotificationDrawer
      v-model="isNotificationDrawerOpen"
      :notifications="notifications"
      :unread-count="unreadCount"
      @mark-read="markAsRead"
      @mark-all-read="markAllAsRead"
    />

    <CommandPalette v-model="isCommandPaletteOpen" @navigate="isCommandPaletteOpen = false" />
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from 'vuetify'
import CommandPalette from './components/common/CommandPalette.vue'
import NotificationDrawer from './components/common/NotificationDrawer.vue'
import { useNotifications } from './composables/shared/useNotifications'

const route = useRoute()
const theme = useTheme()

// state
const isDrawerOpen = ref(true)
const isCommandPaletteOpen = ref(false)
const {
  notifications,
  unreadCount,
  isNotificationDrawerOpen,
  markAsRead,
  markAllAsRead,
  openDrawer: openNotificationDrawer,
} = useNotifications()

const dashboardItem = { path: '/dashboard', title: 'ダッシュボード', icon: 'mdi-view-dashboard' }

const navGroups = [
  {
    title: 'AI機能',
    items: [
      { path: '/chat', title: 'チャット', icon: 'mdi-chat' },
      { path: '/data', title: 'データ編集', icon: 'mdi-database-edit' },
      { path: '/ai-settings', title: 'AI設定', icon: 'mdi-tune' },
    ]
  },
  {
    title: '音声機能',
    items: [
      { path: '/transcription', title: '文字起こし', icon: 'mdi-microphone' },
      { path: '/voice-analysis', title: '音声分析', icon: 'mdi-chart-bar' },
      { path: '/voice-settings', title: '分析設定', icon: 'mdi-cog-outline' },
    ]
  },
  {
    title: '管理',
    items: [
      { path: '/tenants', title: 'テナント管理', icon: 'mdi-domain' },
      { path: '/users', title: 'ユーザー管理', icon: 'mdi-account-multiple' },
    ]
  },
]

// computed
const isDark = computed(() => theme.global.current.value.dark)

const showSidebar = computed(() => {
  return route.path !== '/login'
})

// methods
function toggleTheme() {
  theme.global.name.value = isDark.value ? 'fluentLight' : 'darkTheme'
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

html,
body {
  font-family: 'Segoe UI Variable', 'Segoe UI', 'Inter', -apple-system, sans-serif;
}
</style>

<style>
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
.nav-item {
  border-left: 3px solid transparent;
  transition: all 0.2s ease;
}

.nav-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.12) !important;
}

.nav-item-active {
  border-left-color: rgb(var(--v-theme-primary));
  background-color: rgba(var(--v-theme-primary), 0.08) !important;
}

.nav-subheader {
  font-size: 0.7rem !important;
  font-weight: 600;
  letter-spacing: 0.04em;
  opacity: 0.5;
}

.v-navigation-drawer :deep(.v-navigation-drawer__content) {
  position: relative;
  background: rgba(255, 255, 255, 0.03);
}

.app-bar {
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}
</style>
