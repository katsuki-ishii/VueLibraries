<script setup>
import { ref } from 'vue'
import Card from 'primevue/card'
import ProgressBar from 'primevue/progressbar'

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
  <Card class="upload-card">
    <template #title>
      <div class="card-title">
        <i class="pi pi-cloud-upload" />
        ファイルアップロード
      </div>
    </template>
    <template #content>
      <div
        class="upload-zone"
        :class="{ 'upload-zone--active': isDragging }"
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
        <i
          class="pi pi-cloud-upload upload-icon"
          :class="{ 'upload-icon--active': isDragging }"
        />
        <p class="upload-text">
          ファイルをドラッグ&ドロップ、またはクリックして選択
        </p>
        <p class="upload-hint">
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
      </div>

      <Transition name="fade">
        <div v-if="isUploading" class="upload-progress">
          <ProgressBar :value="uploadProgress" :style="{ height: '6px' }" />
          <p class="upload-progress-text">
            {{ uploadingFileName }} — {{ uploadProgress }}%
          </p>
        </div>
      </Transition>
    </template>
  </Card>
</template>

<style scoped>
.upload-card {
  margin-bottom: 24px;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 600;
}

.card-title i {
  color: var(--p-primary-color);
}

.upload-zone {
  border: 2px dashed var(--p-surface-300);
  border-radius: 8px;
  padding: 48px;
  text-align: center;
  cursor: pointer;
  /* D) Fluent Design — Depth + Motion */
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

@media (max-width: 959px) {
  .upload-zone {
    padding: 24px;
  }
}

.upload-zone:hover {
  border-color: var(--p-primary-color);
  background: var(--p-highlight-background);
  /* D) Fluent Design — hover depth */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.upload-zone--active {
  /* D) Fluent Design — drag-over state */
  border-color: var(--p-primary-color);
  background: rgba(124, 58, 237, 0.04);
}

.upload-icon {
  font-size: 3rem;
  color: var(--p-text-muted-color);
  transition: color 0.2s ease;
}

.upload-icon--active {
  color: var(--p-primary-color);
}

.upload-text {
  font-size: 0.95rem;
  font-weight: 500;
  margin: 16px 0 4px;
}

.upload-hint {
  font-size: 0.85rem;
  color: var(--p-text-muted-color);
  margin: 0;
}

.upload-progress {
  margin-top: 16px;
}

.upload-progress-text {
  text-align: center;
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--p-text-muted-color);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* === Fluent Design Experience === */

/* E) Button press — Motion (applied to clickable zone) */
.upload-zone:active {
  transform: scale(0.98);
}
</style>
