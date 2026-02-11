import { ref, reactive, computed, onMounted } from 'vue'
import { useTheme } from 'vuetify'
import { useSnackbar } from '../shared/useSnackbar'

export function useSettings() {
  const theme = useTheme()
  const { showSuccess } = useSnackbar()

  // state
  const isLoading = ref(true)
  const activeTab = ref('profile')

  const profile = reactive({
    name: '山田 太郎',
    email: 'yamada@example.com',
    department: '技術部',
  })

  const notifications = reactive({
    isEmailEnabled: true,
    isChatEnabled: true,
    isReportEnabled: false,
    isSystemUpdateEnabled: true,
  })

  const isDarkMode = ref(false)

  const selectedLanguage = ref('ja')
  const languages = [
    { title: '日本語', value: 'ja' },
    { title: 'English', value: 'en' },
    { title: '中文', value: 'zh' },
  ]

  // computed
  const profileInitials = computed(() => {
    return profile.name
      .split(/\s+/)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
  })

  const currentThemeLabel = computed(() => {
    return isDarkMode.value ? 'ダークモード' : 'ライトモード'
  })

  // methods
  function handleSaveProfile() {
    showSuccess('プロフィールを保存しました')
  }

  function handleToggleDarkMode() {
    theme.global.name.value = isDarkMode.value ? 'darkTheme' : 'customTheme'
  }

  // lifecycle
  onMounted(() => {
    isDarkMode.value = theme.global.name.value === 'darkTheme'
    setTimeout(() => {
      isLoading.value = false
    }, 800)
  })

  return {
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
  }
}
