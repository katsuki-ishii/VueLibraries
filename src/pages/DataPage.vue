<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">データ編集</h1>
      <p class="page-subtitle">ファイルのアップロード</p>
    </div>

    <!-- Skeleton / Content -->
    <Transition name="fluent" mode="out-in">
      <div v-if="isLoading" key="skeleton">
        <Card class="skeleton-card">
          <template #content>
            <Skeleton width="100%" height="120px" />
          </template>
        </Card>
        <div class="skeleton-grid">
          <Card>
            <template #content>
              <Skeleton width="100%" height="100px" />
            </template>
          </Card>
          <Card>
            <template #content>
              <Skeleton width="100%" height="200px" />
            </template>
          </Card>
        </div>
      </div>
      <div v-else key="content">
        <!-- File Upload Area -->
        <UploadZone
          :is-uploading="isUploading"
          :upload-progress="uploadProgress"
          :uploading-file-name="uploadingFileName"
          @files-selected="handleFilesSelected"
        />

        <!-- Data List -->
        <DataListTable
          v-model:search="searchQuery"
          :items="filteredData"
          :headers="headers"
          @show-detail="showDetail"
          @delete-item="handleDeleteItem"
        />
      </div>
    </Transition>

    <!-- Detail Dialog -->
    <Dialog
      v-model:visible="isDetailDialogOpen"
      :modal="true"
      :style="{ width: '600px' }"
      :breakpoints="{ '640px': '95vw' }"
    >
      <template #header>
        <div class="dialog-header">
          <i class="pi pi-file" />
          <span>{{ selectedItem?.name }}</span>
        </div>
      </template>
      <div v-if="selectedItem" class="detail-list">
        <div class="detail-item">
          <i class="pi pi-tag detail-icon" />
          <div>
            <div class="detail-label">種別</div>
            <div class="detail-value">{{ selectedItem.type }}</div>
          </div>
        </div>
        <div class="detail-item">
          <i class="pi pi-server detail-icon" />
          <div>
            <div class="detail-label">サイズ</div>
            <div class="detail-value">{{ selectedItem.size }}</div>
          </div>
        </div>
        <div class="detail-item">
          <i class="pi pi-calendar detail-icon" />
          <div>
            <div class="detail-label">登録日</div>
            <div class="detail-value">{{ selectedItem.date }}</div>
          </div>
        </div>
        <div class="detail-item">
          <i class="pi pi-info-circle detail-icon" />
          <div>
            <div class="detail-label">ステータス</div>
            <div class="detail-value">
              <Tag :value="selectedItem.status" :severity="getStatusSeverity(selectedItem.status)" />
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <Button label="閉じる" @click="isDetailDialogOpen = false" outlined />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useFileUpload } from '../composables/data/useFileUpload'
import { useDataList } from '../composables/data/useDataList'
import UploadZone from '../components/data/UploadZone.vue'
import DataListTable from '../components/data/DataListTable.vue'

// composables
const { showSuccess, showWarning } = useSnackbar()
const { isUploading, uploadProgress, uploadingFileName, uploadFiles } = useFileUpload()
const {
  searchQuery, filteredData, headers,
  selectedItem, isDetailDialogOpen,
  loadData, addItem, removeItem, showDetail,
} = useDataList()

// state
const isLoading = ref(true)

// methods
function getStatusSeverity(status) {
  switch (status) {
    case '完了': return 'success'
    case '処理中': return 'warn'
    case 'エラー': return 'danger'
    default: return 'secondary'
  }
}

function handleFilesSelected(files) {
  uploadFiles(files, (newItem, fileName) => {
    addItem(newItem)
    showSuccess(`${fileName} をアップロードしました`)
  })
}

function handleDeleteItem(item) {
  removeItem(item)
  showWarning(`${item.name} を削除しました`)
}

// lifecycle
onMounted(async () => {
  await loadData()
  setTimeout(() => {
    isLoading.value = false
  }, 800)
})
</script>

<style scoped>
.page-container {
  padding: 24px;
  max-width: 1200px;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 0.875rem;
  color: var(--p-text-muted-color);
  margin: 0;
}

.skeleton-card {
  margin-bottom: 24px;
}

.skeleton-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

@media (max-width: 768px) {
  .skeleton-grid {
    grid-template-columns: 1fr;
  }
}

.dialog-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 1.1rem;
}

.dialog-header i {
  color: var(--p-primary-color);
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.detail-icon {
  color: var(--p-primary-color);
  margin-top: 2px;
  font-size: 1rem;
}

.detail-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--p-text-color);
}

.detail-value {
  font-size: 0.875rem;
  color: var(--p-text-muted-color);
  margin-top: 2px;
}

/* === Fluent Design Experience === */

/* C) Input focus glow */
:deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
  border-color: #0F6CBD;
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* F) Card hover — subtle float */
:deep(.p-card):hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* E) Button press — Motion */
:deep(button:active),
:deep(.p-button:active) {
  transform: scale(0.98);
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* G) Dark mode support */
@media (prefers-color-scheme: dark) {
  :deep(.p-card):hover {
    background: rgba(255, 255, 255, 0.04);
  }
}
</style>
