import { ref, watch, onMounted } from 'vue'
import { useSnackbar } from '../shared/useSnackbar'
import { fetchTenants as fetchTenantsApi, createTenant as createTenantApi } from '../../services/tenantService'

const HEADERS = [
  { title: 'テナント名', key: 'tenantName', align: 'start' },
  { title: '現場名', key: 'siteName', align: 'start' },
  { title: 'ユーザー数', key: 'userCount', align: 'center' },
  { title: '作成日', key: 'createdAt', align: 'center' },
  { title: 'ステータス', key: 'status', align: 'center' },
  { title: '操作', key: 'actions', align: 'center', sortable: false },
]

export function useTenant() {
  const { snackbar, showSuccess, showInfo, close } = useSnackbar()

  // --- state ---
  const tenants = ref([])
  const selectedTenant = ref(1)
  const isCreateDialogOpen = ref(false)
  const isLoading = ref(true)
  const newTenant = ref({
    tenantName: '',
    siteName: '',
    description: '',
  })

  // --- methods ---
  const openCreateDialog = () => {
    newTenant.value = { tenantName: '', siteName: '', description: '' }
    isCreateDialogOpen.value = true
  }

  const addTenant = async () => {
    const created = await createTenantApi({
      tenantName: newTenant.value.tenantName,
      siteName: newTenant.value.siteName,
    })
    tenants.value.push(created)
    isCreateDialogOpen.value = false
    showSuccess('テナントを作成しました')
  }

  const editTenant = (item) => {
    // TODO: Implement edit functionality
  }

  // --- watch ---
  watch(selectedTenant, () => {
    showInfo('テナントを切り替えました')
  })

  // --- lifecycle ---
  onMounted(async () => {
    const data = await fetchTenantsApi()
    tenants.value = data
    setTimeout(() => {
      isLoading.value = false
    }, 800)
  })

  return {
    headers: HEADERS,
    tenants,
    selectedTenant,
    isCreateDialogOpen,
    isLoading,
    newTenant,
    openCreateDialog,
    addTenant,
    editTenant,
    snackbar,
    close,
  }
}
