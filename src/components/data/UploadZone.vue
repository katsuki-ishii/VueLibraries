<script setup>
import { ref } from 'vue'

defineProps({
  isUploading: Boolean,
  uploadProgress: Number,
  uploadingFileName: String,
})

const emit = defineEmits(['files-selected'])

const isDragging = ref(false)
const fileInput = ref(null)

const handleDrop = (event) => {
  isDragging.value = false
  const files = event.dataTransfer.files
  if (files.length > 0) emit('files-selected', files)
}

const handleSelect = (event) => {
  const files = event.target.files
  if (files.length > 0) emit('files-selected', files)
}
</script>

<template>
  <v-card class="mb-6">
    <v-card-title class="d-flex align-center ga-2 pa-4">
      <v-icon color="primary">mdi-cloud-upload</v-icon>
      ファイルアップロード
    </v-card-title>
    <v-divider />
    <v-card-text class="pa-4">
      <v-sheet
        class="upload-zone"
        :class="{ 'upload-zone--active': isDragging }"
        rounded="sm"
        role="button"
        tabindex="0"
        aria-label="ファイルを選択またはドラッグ&ドロップ"
        @dragover.prevent="isDragging = true"
        @dragleave.prevent="isDragging = false"
        @drop.prevent="handleDrop"
        @click="fileInput.click()"
        @keydown.enter="fileInput.click()"
        @keydown.space.prevent="fileInput.click()"
      >
        <v-icon
          size="48"
          :color="isDragging ? 'primary' : 'medium-emphasis'"
        >
          mdi-cloud-upload-outline
        </v-icon>
        <p class="text-body-1 font-weight-medium mt-4 mb-1">
          ファイルをドラッグ&ドロップ、またはクリックして選択
        </p>
        <p class="text-body-2 text-medium-emphasis">
          対応形式: PDF, Excel (.xlsx, .xls), CSV, TXT
        </p>
        <input
          ref="fileInput"
          type="file"
          multiple
          accept=".pdf,.xlsx,.xls,.csv,.txt"
          aria-label="ファイルを選択"
          style="display: none"
          @change="handleSelect"
        />
      </v-sheet>

      <v-expand-transition>
        <div v-if="isUploading" class="mt-4">
          <v-progress-linear
            :model-value="uploadProgress"
            height="6"
            color="primary"
            rounded
          />
          <p class="text-center mt-2 text-body-2 text-medium-emphasis">
            {{ uploadingFileName }} — {{ uploadProgress }}%
          </p>
        </div>
      </v-expand-transition>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.upload-zone {
  border: 2px dashed rgba(var(--v-theme-primary), 0.3);
  background-color: transparent;
  padding: 48px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

@media (max-width: 959px) {
  .upload-zone {
    padding: 24px;
  }
}

.upload-zone:hover {
  border-color: rgb(var(--v-theme-primary));
  background-color: rgba(var(--v-theme-primary), 0.04);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
}

.upload-zone--active {
  border-color: rgb(var(--v-theme-primary));
  background-color: rgba(var(--v-theme-primary), 0.08);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
}
</style>
