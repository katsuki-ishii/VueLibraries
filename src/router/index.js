import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/LoginPage.vue'),
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../pages/DashboardPage.vue'),
  },
  {
    path: '/chat',
    name: 'Chat',
    component: () => import('../pages/ChatPage.vue'),
  },
  {
    path: '/tenants',
    name: 'Tenants',
    component: () => import('../pages/TenantPage.vue'),
  },
  {
    path: '/data',
    name: 'Data',
    component: () => import('../pages/DataPage.vue'),
  },
  {
    path: '/users',
    name: 'Users',
    component: () => import('../pages/UserPage.vue'),
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../pages/SettingsPage.vue'),
  },
  {
    path: '/ai-settings',
    name: 'AISettings',
    component: () => import('../pages/AISettingsPage.vue'),
  },
  {
    path: '/transcription',
    name: 'Transcription',
    component: () => import('../pages/TranscriptionPage.vue'),
  },
  {
    path: '/voice-analysis',
    name: 'VoiceAnalysis',
    component: () => import('../pages/VoiceAnalysisPage.vue'),
  },
  {
    path: '/voice-settings',
    name: 'VoiceSettings',
    component: () => import('../pages/VoiceSettingsPage.vue'),
  },
  {
    path: '/voice-analysis/:id',
    name: 'CallDetail',
    component: () => import('../pages/CallDetailPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../pages/NotFoundPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn')

  // ログイン済みで /login にアクセスした場合は /dashboard にリダイレクト
  if (isLoggedIn && to.path === '/login') {
    next('/dashboard')
  }
  // 未ログインで /login 以外にアクセスした場合は /login にリダイレクト
  else if (!isLoggedIn && to.path !== '/login') {
    next('/login')
  }
  // それ以外は通常通り進む
  else {
    next()
  }
})

export default router
