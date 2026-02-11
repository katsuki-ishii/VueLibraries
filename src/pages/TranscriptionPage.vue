<template>
  <v-container fluid class="pa-6">
    <!-- Page Header -->
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold mb-1">文字起こし</h1>
        <p class="text-body-2 text-medium-emphasis mb-6">
          音声をリアルタイムでテキスト化、または音声ファイルを取り込み
        </p>
      </v-col>
    </v-row>

    <!-- Tabs -->
    <v-card rounded="sm">
      <v-tabs v-model="activeTab" color="primary" class="border-b">
        <v-tab value="realtime" prepend-icon="mdi-microphone">リアルタイム</v-tab>
        <v-tab value="import" prepend-icon="mdi-file-music">音声取り込み</v-tab>
      </v-tabs>

      <v-tabs-window v-model="activeTab">
        <!-- Tab 1: Real-time Transcription -->
        <v-tabs-window-item value="realtime">
          <v-card-text class="pa-6">
            <!-- Recording Controls -->
            <div class="d-flex align-center ga-3 mb-6">
              <v-btn
                v-if="!isRecording && !isPaused"
                color="primary"
                variant="flat"
                size="large"
                prepend-icon="mdi-microphone"
                @click="startRecording"
              >
                録音開始
              </v-btn>
              <template v-else>
                <v-btn
                  v-if="isRecording"
                  color="warning"
                  variant="tonal"
                  size="large"
                  prepend-icon="mdi-pause"
                  @click="pauseRecording"
                >
                  一時停止
                </v-btn>
                <v-btn
                  v-if="isPaused"
                  color="primary"
                  variant="tonal"
                  size="large"
                  prepend-icon="mdi-microphone"
                  @click="resumeRecording"
                >
                  再開
                </v-btn>
                <v-btn
                  color="error"
                  variant="tonal"
                  size="large"
                  prepend-icon="mdi-stop"
                  @click="stopRecording"
                >
                  停止
                </v-btn>
              </template>

              <!-- Recording Indicator -->
              <div v-if="isRecording" class="d-flex align-center ga-2 ml-4">
                <span class="recording-dot"></span>
                <span class="text-body-2 font-weight-medium text-error">REC</span>
                <span class="text-body-2 text-medium-emphasis">{{ formatElapsedTime(elapsedTime) }}</span>
              </div>
              <div v-else-if="isPaused" class="d-flex align-center ga-2 ml-4">
                <v-icon size="small" color="warning">mdi-pause-circle</v-icon>
                <span class="text-body-2 text-warning">一時停止中</span>
                <span class="text-body-2 text-medium-emphasis">{{ formatElapsedTime(elapsedTime) }}</span>
              </div>
            </div>

            <!-- Audio Waveform -->
            <v-sheet
              v-if="isRecording || isPaused"
              rounded="sm"
              class="waveform-container d-flex align-center justify-center mb-6 pa-6"
              color="surface-variant"
            >
              <div class="waveform-bars d-flex align-center ga-1">
                <span
                  v-for="i in 8"
                  :key="i"
                  class="waveform-bar"
                  :class="{ 'waveform-bar--active': isRecording }"
                  :style="{ animationDelay: `${(i - 1) * 0.12}s` }"
                ></span>
              </div>
            </v-sheet>

            <!-- Transcript Display -->
            <div v-if="transcriptLines.length" class="transcript-area mb-6">
              <div
                v-for="(line, idx) in transcriptLines"
                :key="idx"
                class="d-flex align-start ga-3 mb-3"
                :class="{ 'transcript-line--latest': idx === transcriptLines.length - 1 && isRecording }"
              >
                <v-chip
                  :color="line.speaker === 'operator' ? 'primary' : 'secondary'"
                  size="small"
                  variant="tonal"
                  class="mt-1 flex-shrink-0"
                  style="min-width: 100px; justify-content: center;"
                >
                  {{ line.speaker === 'operator' ? 'オペレーター' : '顧客' }}
                </v-chip>
                <div
                  class="text-body-2 pa-3 rounded-sm flex-grow-1"
                  :style="{
                    borderLeft: '3px solid rgb(var(--v-theme-' + (line.speaker === 'operator' ? 'primary' : 'secondary') + '))',
                    background: 'rgba(var(--v-theme-' + (line.speaker === 'operator' ? 'primary' : 'secondary') + '), 0.04)',
                  }"
                >
                  {{ line.text }}
                </div>
              </div>
            </div>

            <div v-else-if="!isRecording && !isPaused" class="text-center py-12">
              <v-icon size="64" color="medium-emphasis" class="mb-4">mdi-microphone-outline</v-icon>
              <p class="text-body-1 text-medium-emphasis">「録音開始」を押して文字起こしを始めましょう</p>
            </div>

            <!-- Analyze Button -->
            <div v-if="isTranscriptionComplete" class="d-flex justify-end mt-4">
              <v-btn
                color="primary"
                variant="flat"
                size="large"
                prepend-icon="mdi-chart-box-outline"
                @click="$router.push('/voice-analysis')"
                class="analyze-btn"
              >
                分析する
              </v-btn>
            </div>
          </v-card-text>
        </v-tabs-window-item>

        <!-- Tab 2: Audio File Import -->
        <v-tabs-window-item value="import">
          <v-card-text class="pa-6">
            <!-- Upload Zone -->
            <v-sheet
              class="upload-zone mb-4"
              :class="{ 'upload-zone--active': isDragging }"
              rounded="sm"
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
              <v-icon size="48" :color="isDragging ? 'primary' : 'medium-emphasis'">mdi-cloud-upload-outline</v-icon>
              <p class="text-body-1 font-weight-medium mt-4 mb-2">
                音声ファイルをドラッグ&ドロップ、またはクリックして選択
              </p>
              <div class="d-flex justify-center ga-2 flex-wrap">
                <v-chip v-for="fmt in ['mp3', 'wav', 'm4a', 'webm']" :key="fmt" size="small" variant="tonal" color="primary">
                  {{ fmt }}
                </v-chip>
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
            </v-sheet>

            <!-- File List -->
            <v-card variant="outlined" rounded="sm" class="mb-4" v-if="uploadedFiles.length">
              <v-list lines="two">
                <v-list-item
                  v-for="file in uploadedFiles"
                  :key="file.id"
                  :active="selectedFileId === file.id"
                  active-color="primary"
                  @click="file.status === 'completed' ? selectFile(file.id) : null"
                  :class="{ 'cursor-pointer': file.status === 'completed' }"
                >
                  <template v-slot:prepend>
                    <v-icon :color="file.status === 'completed' ? 'success' : 'medium-emphasis'">
                      {{ file.status === 'completed' ? 'mdi-file-check' : 'mdi-file-music-outline' }}
                    </v-icon>
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium">{{ file.name }}</v-list-item-title>
                  <v-list-item-subtitle class="text-caption">
                    {{ file.size }} &middot; {{ file.date }}
                  </v-list-item-subtitle>
                  <template v-slot:append>
                    <v-chip
                      v-if="file.status === 'pending'"
                      size="small" variant="tonal" color="grey"
                    >待機</v-chip>
                    <v-progress-linear
                      v-else-if="file.status === 'processing'"
                      indeterminate color="primary" style="width: 80px;"
                    />
                    <v-chip
                      v-else size="small" variant="tonal" color="success"
                    >完了</v-chip>
                  </template>
                </v-list-item>
              </v-list>
            </v-card>

            <!-- Selected File Transcript -->
            <v-expand-transition>
              <v-card v-if="selectedFileTranscript.length" variant="outlined" rounded="sm" class="mb-4">
                <v-card-title class="text-body-1 font-weight-bold d-flex align-center ga-2 pa-4">
                  <v-icon color="primary" size="small">mdi-text-box-outline</v-icon>
                  文字起こし結果
                </v-card-title>
                <v-divider />
                <v-card-text class="pa-4">
                  <div
                    v-for="(line, idx) in selectedFileTranscript"
                    :key="idx"
                    class="d-flex align-start ga-3 mb-3"
                  >
                    <v-chip
                      :color="line.speaker === 'operator' ? 'primary' : 'secondary'"
                      size="small"
                      variant="tonal"
                      class="mt-1 flex-shrink-0"
                      style="min-width: 100px; justify-content: center;"
                    >
                      {{ line.speaker === 'operator' ? 'オペレーター' : '顧客' }}
                    </v-chip>
                    <div
                      class="text-body-2 pa-3 rounded-sm flex-grow-1"
                      :style="{
                        borderLeft: '3px solid rgb(var(--v-theme-' + (line.speaker === 'operator' ? 'primary' : 'secondary') + '))',
                        background: 'rgba(var(--v-theme-' + (line.speaker === 'operator' ? 'primary' : 'secondary') + '), 0.04)',
                      }"
                    >
                      {{ line.text }}
                    </div>
                  </div>
                </v-card-text>
                <v-card-actions class="pa-4 pt-0">
                  <v-spacer />
                  <v-btn
                    color="primary"
                    variant="flat"
                    prepend-icon="mdi-chart-box-outline"
                    @click="$router.push('/voice-analysis')"
                    class="analyze-btn"
                  >
                    分析する
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-expand-transition>
          </v-card-text>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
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
/* Recording dot - blinking red indicator */
.recording-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: rgb(var(--v-theme-error));
  animation: blink 1s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Waveform bars */
.waveform-container {
  min-height: 80px;
}

.waveform-bar {
  width: 4px;
  height: 48px;
  border-radius: 2px;
  background-color: rgb(var(--v-theme-primary));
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

/* Upload zone */
.upload-zone {
  border: 2px dashed rgba(var(--v-theme-primary), 0.3);
  background-color: transparent;
  padding: 48px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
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

/* Transcript animation */
.transcript-line--latest {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Analyze button */
.analyze-btn {
  transition: all 0.2s ease;
}

.analyze-btn:hover {
  filter: brightness(0.9);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
}

/* Cursor */
.cursor-pointer {
  cursor: pointer;
}

/* Mobile */
@media (max-width: 600px) {
  .upload-zone {
    padding: 24px;
  }
}
</style>
