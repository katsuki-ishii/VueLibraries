<template>
  <div class="mb-5">
    <!-- ユーザーメッセージ -->
    <div v-if="message.type === 'user'" class="d-flex justify-end">
      <div class="user-bubble user-bubble-wrapper pa-4">
        <div class="text-body-1" style="line-height: 1.6;">
          {{ message.content }}
        </div>
        <div class="text-caption mt-2" style="opacity: 0.7; text-align: right;">
          {{ message.timestamp }}
        </div>
      </div>
    </div>

    <!-- AIレスポンス -->
    <div v-else class="d-flex justify-start">
      <div class="ai-bubble-wrapper">
        <div class="d-flex align-center mb-2">
          <v-avatar color="primary" size="28" class="mr-2">
            <v-icon color="white" size="x-small">mdi-robot</v-icon>
          </v-avatar>
          <span class="text-body-2 font-weight-bold" style="color: rgb(var(--v-theme-on-background));">AI Assistant</span>
        </div>
        <div class="ai-bubble pa-4">
          <div class="message-content text-body-1" style="line-height: 1.7;">
            <template v-if="isAnimating && isLastMessage">{{ typingDisplayText }}<span class="typing-cursor">|</span></template>
            <template v-else>{{ message.content }}</template>
          </div>

          <!-- 参照元セクション（タイピング完了後フェードイン） -->
          <Transition name="fade-ref">
            <div
              v-if="message.references && message.references.length > 0 && (!isLastMessage || isReferencesVisible)"
              class="references-section mt-3 pt-3"
            >
              <v-expansion-panels variant="accordion" flat>
                <v-expansion-panel bg-color="transparent" elevation="0">
                  <v-expansion-panel-title class="px-0 py-1" style="min-height: 36px;">
                    <v-icon color="secondary" size="small" class="mr-2">mdi-file-document-multiple-outline</v-icon>
                    <span class="text-body-2 font-weight-medium">参照元（{{ message.references.length }}件）</span>
                  </v-expansion-panel-title>
                  <v-expansion-panel-text>
                    <v-list density="compact" bg-color="transparent" class="pa-0">
                      <v-list-item
                        v-for="(ref, refIndex) in message.references"
                        :key="refIndex"
                        class="reference-item px-0"
                        style="cursor: pointer;"
                        @click="$emit('open-document', { documents: message.references, index: refIndex })"
                      >
                        <template v-slot:prepend>
                          <v-icon color="secondary" size="small">mdi-file-document-outline</v-icon>
                        </template>
                        <v-list-item-title class="text-body-2">{{ ref.document }}</v-list-item-title>
                        <v-list-item-subtitle class="text-caption">
                          ページ: {{ ref.page }}
                          <v-chip
                            size="x-small"
                            color="secondary"
                            variant="tonal"
                            class="ml-2"
                          >
                            {{ ref.score }}%
                          </v-chip>
                        </v-list-item-subtitle>
                      </v-list-item>
                    </v-list>
                  </v-expansion-panel-text>
                </v-expansion-panel>
              </v-expansion-panels>
            </div>
          </Transition>

          <!-- フッター: タイムスタンプ + フィードバックボタン -->
          <div class="d-flex align-center justify-space-between mt-2">
            <div class="text-caption" style="opacity: 0.35;">
              {{ message.timestamp }}
            </div>
            <div class="feedback-actions d-flex align-center ga-1">
              <v-btn
                icon
                variant="text"
                size="x-small"
                :color="currentRating === 'positive' ? 'primary' : undefined"
                :disabled="currentRating !== null"
                class="feedback-btn"
                @click="handleFeedbackClick('positive')"
              >
                <v-icon size="16">{{ currentRating === 'positive' ? 'mdi-thumb-up' : 'mdi-thumb-up-outline' }}</v-icon>
              </v-btn>
              <v-btn
                icon
                variant="text"
                size="x-small"
                :color="currentRating === 'negative' ? 'error' : undefined"
                :disabled="currentRating !== null"
                class="feedback-btn"
                @click="handleFeedbackClick('negative')"
              >
                <v-icon size="16">{{ currentRating === 'negative' ? 'mdi-thumb-down' : 'mdi-thumb-down-outline' }}</v-icon>
              </v-btn>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- フィードバックコメントダイアログ -->
    <v-dialog v-model="isDialogOpen" max-width="480" persistent>
      <v-card class="pa-5" rounded="lg">
        <div class="text-subtitle-1 font-weight-bold mb-3">
          {{ pendingRating === 'positive' ? 'よかった点を教えてください' : '改善点を教えてください' }}
        </div>
        <v-chip-group v-model="selectedCategories" multiple class="mb-3">
          <v-chip
            v-for="cat in currentCategoryOptions"
            :key="cat"
            :value="cat"
            variant="tonal"
            :color="pendingRating === 'positive' ? 'primary' : 'error'"
            size="small"
            filter
          >
            {{ cat }}
          </v-chip>
        </v-chip-group>
        <v-textarea
          v-model="feedbackComment"
          rows="3"
          variant="outlined"
          placeholder="コメント（任意）"
          hide-details
          class="mb-4"
        />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" class="text-none" @click="submitFeedback(true)">スキップ</v-btn>
          <v-btn color="primary" variant="flat" class="text-none" @click="submitFeedback(false)">送信</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <!-- ローディングインジケーター（考え中 — 点が順番にバウンス） -->
    <div v-if="isTyping && isLastMessage" class="d-flex justify-start mt-3 ml-10">
      <v-chip color="secondary" variant="tonal" size="small">
        <span class="thinking-dots">
          <span class="dot"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </span>
        <span class="ml-2">考え中</span>
      </v-chip>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const POSITIVE_CATEGORIES = ['回答が正確', '参照元が適切', 'わかりやすい']
const NEGATIVE_CATEGORIES = ['回答が不正確', '参照元が不適切', '情報が古い']

const props = defineProps({
  message: { type: Object, required: true },
  messageIndex: { type: Number, default: 0 },
  isLastMessage: { type: Boolean, default: false },
  isTyping: { type: Boolean, default: false },
  isAnimating: { type: Boolean, default: false },
  typingDisplayText: { type: String, default: '' },
  isReferencesVisible: { type: Boolean, default: true },
})

const emit = defineEmits(['open-document', 'submit-feedback'])

// feedback state
const localRating = ref(null)
const pendingRating = ref(null)
const isDialogOpen = ref(false)
const feedbackComment = ref('')
const selectedCategories = ref([])

const currentRating = computed(() => props.message.feedback?.rating || localRating.value)

const currentCategoryOptions = computed(() =>
  pendingRating.value === 'positive' ? POSITIVE_CATEGORIES : NEGATIVE_CATEGORIES
)

function handleFeedbackClick(rating) {
  if (currentRating.value) return
  pendingRating.value = rating
  feedbackComment.value = ''
  selectedCategories.value = []
  isDialogOpen.value = true
}

function submitFeedback(skip) {
  localRating.value = pendingRating.value
  emit('submit-feedback', {
    messageIndex: props.messageIndex,
    rating: pendingRating.value,
    comment: skip ? '' : feedbackComment.value,
    categories: skip ? [] : [...selectedCategories.value],
  })
  isDialogOpen.value = false
}
</script>

<style scoped>
.user-bubble {
  background: rgb(var(--v-theme-primary));
  color: white;
  border-radius: 16px 16px 4px 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
}

.ai-bubble {
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 16px 16px 16px 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
}

.message-content {
  white-space: pre-wrap;
  word-wrap: break-word;
}

.references-section {
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.reference-item {
  padding: 4px 0;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.reference-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.06);
}

.typing-cursor {
  animation: blink 0.7s infinite;
  font-weight: 100;
  color: rgb(var(--v-theme-primary));
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.thinking-dots {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.thinking-dots .dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: currentColor;
  animation: dotBounce 1.4s infinite ease-in-out both;
}

.thinking-dots .dot:nth-child(1) {
  animation-delay: -0.32s;
}

.thinking-dots .dot:nth-child(2) {
  animation-delay: -0.16s;
}

.thinking-dots .dot:nth-child(3) {
  animation-delay: 0s;
}

@keyframes dotBounce {
  0%, 80%, 100% {
    transform: scale(0.4);
    opacity: 0.3;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.user-bubble-wrapper {
  max-width: 70%;
}

.ai-bubble-wrapper {
  max-width: 80%;
}

@media (max-width: 959.98px) {
  .user-bubble-wrapper {
    max-width: 90%;
  }

  .ai-bubble-wrapper {
    max-width: 95%;
  }
}

.fade-ref-enter-active {
  transition: opacity 0.3s ease;
}

.fade-ref-enter-from {
  opacity: 0;
}

/* フィードバックボタン */
.feedback-actions {
  opacity: 0.4;
  transition: opacity 0.2s ease;
}

.ai-bubble:hover .feedback-actions {
  opacity: 1;
}

.feedback-btn {
  transition: all 0.15s ease;
}

.feedback-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.feedback-btn:disabled {
  opacity: 0.8 !important;
}
</style>
