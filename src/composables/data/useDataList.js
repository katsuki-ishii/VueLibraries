import { ref, computed } from 'vue'
import { fetchData, deleteData } from '../../services/dataService'

const HEADERS = [
  { title: '名前', value: 'name', sortable: true },
  { title: '種別', value: 'type', sortable: true },
  { title: 'サイズ', value: 'size', sortable: false },
  { title: '登録日', value: 'date', sortable: true },
  { title: 'ステータス', value: 'status', sortable: true },
  { title: 'アクション', value: 'actions', sortable: false, align: 'center' }
]

export function useDataList() {
  const dataList = ref([])
  const searchQuery = ref('')
  const selectedItem = ref(null)
  const isDetailDialogOpen = ref(false)

  const filteredData = computed(() => {
    if (!searchQuery.value) return dataList.value

    const query = searchQuery.value.toLowerCase()
    return dataList.value.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query) ||
      item.status.toLowerCase().includes(query)
    )
  })

  async function loadData() {
    dataList.value = await fetchData()
  }

  function addItem(item) {
    dataList.value.unshift(item)
  }

  function removeItem(item) {
    const index = dataList.value.findIndex(d => d.id === item.id)
    if (index !== -1) {
      dataList.value.splice(index, 1)
      deleteData(item.id)
    }
  }

  function showDetail(item) {
    selectedItem.value = item
    isDetailDialogOpen.value = true
  }

  function getStatusColor(status) {
    switch (status) {
      case '完了':
        return 'success'
      case '処理中':
        return 'warning'
      case 'エラー':
        return 'error'
      default:
        return 'grey'
    }
  }

  return {
    dataList,
    searchQuery,
    filteredData,
    headers: HEADERS,
    selectedItem,
    isDetailDialogOpen,
    loadData,
    addItem,
    removeItem,
    showDetail,
    getStatusColor,
  }
}
