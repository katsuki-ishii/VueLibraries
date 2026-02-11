import { ref, onMounted } from 'vue'
import { useSnackbar } from '../shared/useSnackbar'
import { fetchUsers as fetchUsersApi, inviteUser as inviteUserApi, deleteUser as deleteUserApi } from '../../services/userService'

const HEADERS = [
  { title: 'ユーザー', key: 'name', align: 'start' },
  { title: 'ロール', key: 'role', align: 'center' },
  { title: '最終ログイン', key: 'lastLogin', align: 'center' },
  { title: '操作', key: 'actions', align: 'center', sortable: false },
]

const ROLE_OPTIONS = ['管理者', '一般']

const EMAIL_RULES = [
  v => !!v || 'メールアドレスを入力してください',
  v => /.+@.+\..+/.test(v) || 'メールアドレスの形式が正しくありません',
]

function formatLastLogin(datetime) {
  if (!datetime) return '未ログイン'
  const date = new Date(datetime)
  const now = new Date()
  const diffHours = Math.floor((now - date) / (1000 * 60 * 60))

  if (diffHours < 1) return '1時間以内'
  if (diffHours < 24) return `${diffHours}時間前`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 7) return `${diffDays}日前`

  return date.toLocaleDateString('ja-JP')
}

export function useUser() {
  const { snackbar, showSuccess, showWarning, close } = useSnackbar()

  // --- state ---
  const users = ref([])
  const isInviteDialogOpen = ref(false)
  const isLoading = ref(true)
  const newUser = ref({
    name: '',
    email: '',
    role: '',
  })

  // --- methods ---
  const openInviteDialog = () => {
    newUser.value = { name: '', email: '', role: '' }
    isInviteDialogOpen.value = true
  }

  const addUser = async () => {
    const created = await inviteUserApi({
      name: newUser.value.name,
      email: newUser.value.email,
      role: newUser.value.role,
    })
    users.value.push(created)
    isInviteDialogOpen.value = false
    showSuccess('招待メールを送信しました')
  }

  const deleteUser = async (item) => {
    await deleteUserApi(item.id)
    const index = users.value.findIndex(u => u.id === item.id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
    showWarning('ユーザーを削除しました')
  }

  // --- lifecycle ---
  onMounted(async () => {
    const data = await fetchUsersApi()
    users.value = data
    setTimeout(() => {
      isLoading.value = false
    }, 800)
  })

  return {
    headers: HEADERS,
    roleOptions: ROLE_OPTIONS,
    emailRules: EMAIL_RULES,
    users,
    isInviteDialogOpen,
    isLoading,
    newUser,
    formatLastLogin,
    openInviteDialog,
    addUser,
    deleteUser,
    snackbar,
    close,
  }
}
