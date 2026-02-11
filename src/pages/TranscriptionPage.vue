<template>
  <div class="transcription-page">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">文字起こし</h1>
      <p class="page-subtitle">音声をリアルタイムでテキスト化、または音声ファイルを取り込み</p>
    </div>

    <!-- Tabs -->
    <Card :pt="{ body: { style: { padding: 0 } }, content: { style: { padding: 0 } } }">
      <template #content>
        <Tabs v-model:value="activeTab">
          <TabList>
            <Tab value="realtime">
              <i class="pi pi-microphone tab-icon" />
              リアルタイム
            </Tab>
            <Tab value="import">
              <i class="pi pi-volume-up tab-icon" />
              音声取り込み
            </Tab>
          </TabList>
          <TabPanels>
            <!-- Tab 1: Real-time Transcription -->
            <TabPanel value="realtime">
              <div class="tab-body">
                <!-- Recording Controls -->
                <div class="recording-controls">
                  <Button
                    v-if="!isRecording && !isPaused"
                    label="録音開始"
                    icon="pi pi-microphone"
                    @click="startRecording"
                    size="large"
                  />
                  <template v-else>
                    <Button
                      v-if="isRecording"
                      label="一時停止"
                      icon="pi pi-pause"
                      severity="warn"
                      outlined
                      size="large"
                      @click="pauseRecording"
                    />
                    <Button
                      v-if="isPaused"
                      label="再開"
                      icon="pi pi-microphone"
                      severity="info"
                      outlined
                      size="large"
                      @click="resumeRecording"
                    />
                    <Button
                      label="停止"
                      icon="pi pi-stop"
                      severity="danger"
                      outlined
                      size="large"
                      @click="stopRecording"
                    />
                  </template>

                  <!-- Recording Indicator -->
                  <div v-if="isRecording" class="recording-indicator">
                    <span class="recording-dot"></span>
                    <span class="rec-label">REC</span>
                    <span class="rec-time">{{ formatElapsedTime(elapsedTime) }}</span>
                  </div>
                  <div v-else-if="isPaused" class="recording-indicator">
                    <i class="pi pi-pause" style="color: var(--p-orange-500); font-size: 0.875rem;"></i>
                    <span style="color: var(--p-orange-500); font-size: 0.875rem; font-weight: 500;">一時停止中</span>
                    <span class="rec-time">{{ formatElapsedTime(elapsedTime) }}</span>
                  </div>
                </div>

                <!-- Audio Waveform -->
                <div
                  v-if="isRecording || isPaused"
                  class="waveform-container"
                >
                  <div class="waveform-bars">
                    <span
                      v-for="i in 8"
                      :key="i"
                      class="waveform-bar"
                      :class="{ 'waveform-bar--active': isRecording }"
                      :style="{ animationDelay: `${(i - 1) * 0.12}s` }"
                    ></span>
                  </div>
                </div>

                <!-- Transcript Display -->
                <div v-if="transcriptLines.length" class="transcript-area">
                  <div
                    v-for="(line, idx) in transcriptLines"
                    :key="idx"
                    class="transcript-line"
                    :class="{ 'transcript-line--latest': idx === transcriptLines.length - 1 && isRecording }"
                  >
                    <Tag
                      :value="line.speaker === 'operator' ? 'オペレーター' : '顧客'"
                      :severity="line.speaker === 'operator' ? 'info' : 'secondary'"
                      class="speaker-tag"
                    />
                    <div
                      class="transcript-text"
                      :class="line.speaker === 'operator' ? 'transcript-text--operator' : 'transcript-text--customer'"
                    >
                      {{ line.text }}
                    </div>
                  </div>
                </div>

                <div v-else-if="!isRecording && !isPaused" class="empty-state">
                  <i class="pi pi-microphone" style="font-size: 3rem; color: var(--p-surface-400);"></i>
                  <p class="empty-text">「録音開始」を押して文字起こしを始めましょう</p>
                </div>

                <!-- Analyze Button -->
                <div v-if="isTranscriptionComplete" class="analyze-row">
                  <Button
                    label="分析する"
                    icon="pi pi-chart-bar"
                    size="large"
                    class="analyze-btn"
                    @click="$router.push('/voice-analysis')"
                  />
                </div>
              </div>
            </TabPanel>

            <!-- Tab 2: Audio File Import -->
            <TabPanel value="import">
              <div class="tab-body">
                <!-- Upload Zone -->
                <div
                  class="upload-zone"
                  :class="{ 'upload-zone--active': isDragging }"
                  role="button"
                  tabindex="0"
                  aria-label="音声ファイルを選択またはドラッグ&ドロップ"
                  @dragover.prevent="isDragging = true"
                  @dragleave.prevent="isDragging = false"
                  @drop.prevent="handleDrop"
                  @click="fileInput?.click()"
                  @keydown.enter="fileInput?.click()"
                  @keydown.space.prevent="fileInput?.click()"
                >
                  <i class="pi pi-cloud-upload" :style="{ fontSize: '2.5rem', color: isDragging ? 'var(--p-primary-color)' : 'var(--p-surface-400)' }"></i>
                  <p class="upload-title">音声ファイルをドラッグ&ドロップ、またはクリックして選択</p>
                  <div class="upload-formats">
                    <Tag v-for="fmt in ['mp3', 'wav', 'm4a', 'webm']" :key="fmt" :value="fmt" severity="info" rounded />
                  </div>
                  <input
                    ref="fileInput"
                    type="file"
                    multiple
                    accept=".mp3,.wav,.m4a,.webm"
                    aria-label="音声ファイルを選択"
                    style="display: none"
                    @change="handleFileSelect"
                  />
                </div>

                <!-- File List -->
                <Card v-if="uploadedFiles.length" class="file-list-card" :pt="{ body: { style: { padding: 0 } }, content: { style: { padding: 0 } } }">
                  <template #content>
                    <div class="file-list">
                      <div
                        v-for="file in uploadedFiles"
                        :key="file.id"
                        class="file-item"
                        :class="{
                          'file-item--active': selectedFileId === file.id,
                          'file-item--clickable': file.status === 'completed',
                        }"
                        @click="file.status === 'completed' ? selectFile(file.id) : null"
                      >
                        <i
                          :class="file.status === 'completed' ? 'pi pi-check-circle' : 'pi pi-file'"
                          :style="{ color: file.status === 'completed' ? 'var(--p-green-500)' : 'var(--p-surface-400)' }"
                        ></i>
                        <div class="file-info">
                          <div class="file-name">{{ file.name }}</div>
                          <div class="file-meta">{{ file.size }} &middot; {{ file.date }}</div>
                        </div>
                        <Tag
                          v-if="file.status === 'pending'"
                          value="待機"
                          severity="secondary"
                        />
                        <ProgressBar
                          v-else-if="file.status === 'processing'"
                          mode="indeterminate"
                          :style="{ width: '80px', height: '6px' }"
                        />
                        <Tag
                          v-else
                          value="完了"
                          severity="success"
                        />
                      </div>
                    </div>
                  </template>
                </Card>

                <!-- Selected File Transcript -->
                <Transition name="fluent">
                  <Card v-if="selectedFileTranscript.length" class="transcript-card" :pt="{ body: { style: { padding: 0 } }, content: { style: { padding: 0 } } }">
                    <template #content>
                      <div class="transcript-card-header">
                        <i class="pi pi-file-edit" style="color: var(--p-primary-color);"></i>
                        <span class="transcript-card-title">文字起こし結果</span>
                      </div>
                      <div class="transcript-card-body">
                        <div
                          v-for="(line, idx) in selectedFileTranscript"
                          :key="idx"
                          class="transcript-line"
                        >
                          <Tag
                            :value="line.speaker === 'operator' ? 'オペレーター' : '顧客'"
                            :severity="line.speaker === 'operator' ? 'info' : 'secondary'"
                            class="speaker-tag"
                          />
                          <div
                            class="transcript-text"
                            :class="line.speaker === 'operator' ? 'transcript-text--operator' : 'transcript-text--customer'"
                          >
                            {{ line.text }}
                          </div>
                        </div>
                      </div>
                      <div class="transcript-card-footer">
                        <Button
                          label="分析する"
                          icon="pi pi-chart-bar"
                          class="analyze-btn"
                          @click="$router.push('/voice-analysis')"
                        />
                      </div>
                    </template>
                  </Card>
                </Transition>
              </div>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import ProgressBar from 'primevue/progressbar'
import { useTranscription } from '../composables/voice/useTranscription'

// composables
const {
  isRecording,
  isPaused,
  elapsedTime,
  transcriptLines,
  uploadedFiles,
  selectedFileId,
  selectedFileTranscript,
  isTranscriptionComplete,
  startRecording,
  stopRecording,
  pauseRecording,
  resumeRecording,
  selectFile,
  formatElapsedTime,
  cleanup,
} = useTranscription()

// local state
const activeTab = ref('realtime')
const isDragging = ref(false)
const fileInput = ref(null)

// methods
function handleDrop(event) {
  isDragging.value = false
  // Mock: no actual upload processing
}

function handleFileSelect(event) {
  // Mock: no actual upload processing
}

// lifecycle
onBeforeUnmount(() => cleanup())
</script>

<style scoped>
.transcription-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px;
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
  color: var(--p-surface-500);
  margin: 0;
}

/* Tab crossfade motion (Fluent Design) */
:deep(.p-tabpanels) {
  position: relative;
}

.tab-content-enter-active {
  transition: 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.tab-content-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

/* Tab icon */
.tab-icon {
  margin-right: 6px;
  font-size: 0.875rem;
}

/* Tab body */
.tab-body {
  padding: 24px;
}

/* Input focus glow (Fluent Design) */
:deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
  border-color: #0F6CBD;
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Recording controls */
.recording-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.recording-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
}

.recording-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #EF4444;
  animation: blink 1s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Recording button pulse (Fluent Design) */
@keyframes recording-pulse {
  0% { box-shadow: 0 0 0 0 rgba(188, 47, 50, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(188, 47, 50, 0); }
  100% { box-shadow: 0 0 0 0 rgba(188, 47, 50, 0); }
}

.rec-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #EF4444;
}

.rec-time {
  font-size: 0.875rem;
  color: var(--p-surface-500);
}

/* Apply pulse to recording stop button (Fluent Design) */
.recording-controls :deep(.p-button-danger) {
  animation: recording-pulse 1.5s infinite;
}

/* Waveform */
.waveform-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80px;
  padding: 24px;
  margin-bottom: 24px;
  background: var(--p-surface-100);
  border-radius: 8px;
}

.waveform-bars {
  display: flex;
  align-items: center;
  gap: 4px;
}

.waveform-bar {
  width: 4px;
  height: 48px;
  border-radius: 2px;
  background-color: var(--p-primary-color);
  opacity: 0.4;
  transform: scaleY(0.33);
  transform-origin: bottom;
}

.waveform-bar--active {
  animation: wave 1.2s ease-in-out infinite;
  opacity: 0.8;
}

@keyframes wave {
  0%, 100% { transform: scaleY(0.33); }
  50% { transform: scaleY(1); }
}

/* Transcript */
.transcript-area {
  margin-bottom: 24px;
}

.transcript-line {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.transcript-line--latest {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.speaker-tag {
  flex-shrink: 0;
  min-width: 100px;
  justify-content: center;
  margin-top: 4px;
}

.transcript-text {
  font-size: 0.875rem;
  padding: 12px;
  border-radius: 8px;
  flex: 1;
}

.transcript-text--operator {
  border-left: 3px solid var(--p-primary-color);
  background: color-mix(in srgb, var(--p-primary-color) 6%, transparent);
}

.transcript-text--customer {
  border-left: 3px solid var(--p-surface-400);
  background: var(--p-surface-50);
}

/* Empty state */
.empty-state {
  text-align: center;
  padding: 48px 0;
}

.empty-text {
  font-size: 0.9375rem;
  color: var(--p-surface-500);
  margin-top: 16px;
}

/* Analyze button row */
.analyze-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.analyze-btn {
  transition: all 0.2s ease;
}

.analyze-btn:hover {
  transform: translateY(-1px);
  box-shadow: var(--fluent-shadow8, 0 4px 8px rgba(0,0,0,0.14));
}

/* Upload zone */
.upload-zone {
  border: 2px dashed var(--p-surface-300);
  background: transparent;
  padding: 48px;
  text-align: center;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s ease;
  margin-bottom: 16px;
}

.upload-zone:hover {
  border-color: var(--p-primary-color);
  background: color-mix(in srgb, var(--p-primary-color) 4%, transparent);
  box-shadow: var(--fluent-shadow4, 0 2px 4px rgba(0,0,0,0.14));
}

.upload-zone--active {
  border-color: var(--p-primary-color);
  background: color-mix(in srgb, var(--p-primary-color) 8%, transparent);
  box-shadow: var(--fluent-shadow4, 0 2px 4px rgba(0,0,0,0.14));
}

.upload-title {
  font-size: 0.9375rem;
  font-weight: 500;
  margin: 16px 0 8px;
}

.upload-formats {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* File list */
.file-list-card {
  margin-bottom: 16px;
  border: 1px solid var(--p-surface-200);
}

.file-list {
  display: flex;
  flex-direction: column;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--p-surface-100);
  border: 1px solid transparent;
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.file-item:last-child {
  border-bottom: none;
}

.file-item--clickable {
  cursor: pointer;
}

.file-item--clickable:hover {
  background: rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(15, 108, 189, 0.1);
}

.file-item--active {
  background: color-mix(in srgb, var(--p-primary-color) 6%, transparent);
}

.file-info {
  flex: 1;
  min-width: 0;
}

.file-name {
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-meta {
  font-size: 0.75rem;
  color: var(--p-surface-500);
  margin-top: 2px;
}

/* Transcript card (file import result) */
.transcript-card {
  border: 1px solid var(--p-surface-200);
}

.transcript-card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  font-size: 0.9375rem;
  font-weight: 700;
  border-bottom: 1px solid var(--p-surface-100);
}

.transcript-card-title {
  font-weight: 700;
}

.transcript-card-body {
  padding: 16px;
}

.transcript-card-footer {
  display: flex;
  justify-content: flex-end;
  padding: 0 16px 16px;
}

/* Fluent transition */
.fluent-enter-active {
  transition: opacity 0.25s cubic-bezier(0.1, 0.9, 0.2, 1),
    transform 0.25s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.fluent-leave-active {
  transition: opacity 0.15s ease-out;
}

.fluent-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fluent-leave-to {
  opacity: 0;
}

/* Button press (Fluent Design) */
:deep(.p-button:active) {
  transform: scale(0.98);
}

/* Mobile */
@media (max-width: 600px) {
  .transcription-page {
    padding: 16px;
  }

  .tab-body {
    padding: 16px;
  }

  .upload-zone {
    padding: 24px;
  }
}
</style>
