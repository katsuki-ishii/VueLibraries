<template>
  <v-container fluid class="pa-6">
    <!-- Page Header -->
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 font-weight-semibold mb-1">データ編集</h1>
        <p class="text-body-2 text-medium-emphasis mb-6">
          ファイルのアップロード
        </p>
      </v-col>
    </v-row>

    <!-- Skeleton / Content -->
    <v-fade-transition mode="out-in">
      <div v-if="isLoading" key="skeleton">
        <v-row>
          <v-col cols="12">
            <v-card class="mb-6">
              <v-skeleton-loader type="card" />
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" md="6">
            <v-card>
              <v-skeleton-loader type="card" />
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <v-card>
              <v-skeleton-loader type="table" />
            </v-card>
          </v-col>
        </v-row>
      </div>
      <div v-else key="content">
        <!-- File Upload Area -->
        <v-row>
          <v-col cols="12">
            <UploadZone
              :is-uploading="isUploading"
              :upload-progress="uploadProgress"
              :uploading-file-name="uploadingFileName"
              @files-selected="handleFilesSelected"
            />
          </v-col>
        </v-row>

        <!-- Data List -->
        <v-row>
          <v-col cols="12">
            <DataListTable
              v-model:search="searchQuery"
              :items="filteredData"
              :headers="headers"
              @show-detail="showDetail"
              @delete-item="handleDeleteItem"
            />
          </v-col>
        </v-row>
      </div>
    </v-fade-transition>

    <!-- Detail Dialog -->
    <v-dialog v-model="isDetailDialogOpen" max-width="600" :fullscreen="$vuetify.display.smAndDown">
      <v-card v-if="selectedItem" aria-labelledby="data-detail-title">
        <v-card-title id="data-detail-title" class="d-flex align-center ga-2 pa-4">
          <v-icon color="primary">mdi-file-document</v-icon>
          {{ selectedItem.name }}
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-list>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-label</v-icon>
              </template>
              <v-list-item-title>種別</v-list-item-title>
              <v-list-item-subtitle>{{ selectedItem.type }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-harddisk</v-icon>
              </template>
              <v-list-item-title>サイズ</v-list-item-title>
              <v-list-item-subtitle>{{ selectedItem.size }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-calendar</v-icon>
              </template>
              <v-list-item-title>登録日</v-list-item-title>
              <v-list-item-subtitle>{{ selectedItem.date }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary">mdi-information</v-icon>
              </template>
              <v-list-item-title>ステータス</v-list-item-title>
              <v-list-item-subtitle>
                <v-chip
                  :color="getStatusColor(selectedItem.status)"
                  size="small"
                  variant="tonal"
                >
                  {{ selectedItem.status }}
                </v-chip>
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="tonal" color="primary" @click="isDetailDialogOpen = false">
            閉じる
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
      location="bottom end"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="close">閉じる</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useFileUpload } from '../composables/data/useFileUpload'
import { useDataList } from '../composables/data/useDataList'
import UploadZone from '../components/data/UploadZone.vue'
import DataListTable from '../components/data/DataListTable.vue'

// composables
const { snackbar, showSuccess, showWarning, close } = useSnackbar()
const { isUploading, uploadProgress, uploadingFileName, uploadFiles } = useFileUpload()
const {
  searchQuery, filteredData, headers,
  selectedItem, isDetailDialogOpen,
  loadData, addItem, removeItem, showDetail, getStatusColor,
} = useDataList()

// state
const isLoading = ref(true)

// methods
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
.submit-btn {
  transition: all 0.2s ease;
}

.submit-btn:hover {
  filter: brightness(0.9);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12) !important;
}
</style>
