<template>
  <div class="message-bubble-wrapper">
    <!-- ユーザーメッセージ -->
    <div v-if="message.type === 'user'" class="message-row message-row-user">
      <div class="user-bubble">
        <div class="bubble-text">
          {{ message.content }}
        </div>
        <div class="bubble-timestamp bubble-timestamp-right">
          {{ message.timestamp }}
        </div>
      </div>
    </div>

    <!-- AIレスポンス -->
    <div v-else class="message-row message-row-ai">
      <div class="ai-bubble-wrapper">
        <div class="ai-header">
          <Avatar
            icon="pi pi-android"
            shape="circle"
            class="ai-avatar"
          />
          <span class="ai-name">AI Assistant</span>
        </div>
        <div class="ai-bubble">
          <div class="message-content">
            <template v-if="isAnimating && isLastMessage">{{ typingDisplayText }}<span class="typing-cursor">|</span></template>
            <template v-else>{{ message.content }}</template>
          </div>

          <!-- 参照元セクション -->
          <Transition name="fade-ref">
            <div
              v-if="message.references && message.references.length > 0 && (!isLastMessage || isReferencesVisible)"
              class="references-section"
            >
              <Accordion :value="null">
                <AccordionPanel value="refs">
                  <AccordionHeader>
                    <i class="pi pi-file" style="color: var(--p-primary-color); margin-right: 8px;" />
                    <span class="ref-header-text">参照元（{{ message.references.length }}件）</span>
                  </AccordionHeader>
                  <AccordionContent>
                    <ul class="ref-list">
                      <li
                        v-for="(ref, refIndex) in message.references"
                        :key="refIndex"
                        class="ref-item"
                        @click="$emit('open-document', { documents: message.references, index: refIndex })"
                      >
                        <i class="pi pi-file-edit ref-icon" />
                        <div class="ref-info">
                          <div class="ref-doc-name">{{ ref.document }}</div>
                          <div class="ref-meta">
                            ページ: {{ ref.page }}
                            <Tag :value="ref.score + '%'" severity="info" class="ref-score-tag" />
                          </div>
                        </div>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionPanel>
              </Accordion>
            </div>
          </Transition>

          <!-- フッター: タイムスタンプ + フィードバックボタン -->
          <div class="ai-footer">
            <div class="bubble-timestamp">
              {{ message.timestamp }}
            </div>
            <div class="feedback-actions">
              <button
                class="feedback-btn"
                :class="{ 'feedback-btn-active': currentRating === 'positive' }"
                :disabled="currentRating !== null"
                @click="handleFeedbackClick('positive')"
              >
                <i :class="currentRating === 'positive' ? 'pi pi-thumbs-up-fill' : 'pi pi-thumbs-up'" />
              </button>
              <button
                class="feedback-btn"
                :class="{ 'feedback-btn-negative': currentRating === 'negative' }"
                :disabled="currentRating !== null"
                @click="handleFeedbackClick('negative')"
              >
                <i :class="currentRating === 'negative' ? 'pi pi-thumbs-down-fill' : 'pi pi-thumbs-down'" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- フィードバックコメントダイアログ -->
    <Dialog
      v-model:visible="isDialogOpen"
      :header="pendingRating === 'positive' ? 'よかった点を教えてください' : '改善点を教えてください'"
      :style="{ width: '480px' }"
      modal
      :closable="false"
    >
      <div class="feedback-categories">
        <button
          v-for="cat in currentCategoryOptions"
          :key="cat"
          class="category-chip"
          :class="{
            'category-chip-selected': selectedCategories.includes(cat),
            'category-chip-positive': pendingRating === 'positive',
            'category-chip-negative': pendingRating === 'negative',
          }"
          @click="toggleCategory(cat)"
        >
          <i v-if="selectedCategories.includes(cat)" class="pi pi-check" style="font-size: 0.75rem; margin-right: 4px;" />
          {{ cat }}
        </button>
      </div>
      <Textarea
        v-model="feedbackComment"
        rows="3"
        placeholder="コメント（任意）"
        class="feedback-textarea"
        fluid
      />
      <template #footer>
        <Button label="スキップ" text @click="submitFeedback(true)" />
        <Button label="送信" @click="submitFeedback(false)" />
      </template>
    </Dialog>

    <!-- ローディングインジケーター -->
    <div v-if="isTyping && isLastMessage" class="thinking-indicator">
      <Tag severity="info" class="thinking-tag">
        <span class="thinking-dots">
          <span class="dot"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </span>
        <span class="thinking-label">考え中</span>
      </Tag>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Avatar from 'primevue/avatar'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Textarea from 'primevue/textarea'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'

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

function toggleCategory(cat) {
  const idx = selectedCategories.value.indexOf(cat)
  if (idx >= 0) {
    selectedCategories.value.splice(idx, 1)
  } else {
    selectedCategories.value.push(cat)
  }
}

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
.message-bubble-wrapper {
  margin-bottom: 20px;
}

.message-row {
  display: flex;
}

.message-row-user {
  justify-content: flex-end;
}

.message-row-ai {
  justify-content: flex-start;
}

/* User bubble — Fluent gradient */
.user-bubble {
  max-width: 70%;
  padding: 16px;
  background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);
  color: white;
  border-radius: 8px 8px 2px 8px;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.2);
}

.bubble-text {
  font-size: 0.9375rem;
  line-height: 1.6;
}

.bubble-timestamp {
  font-size: 0.75rem;
  opacity: 0.35;
  margin-top: 8px;
}

.bubble-timestamp-right {
  text-align: right;
  opacity: 0.7;
}

/* AI bubble */
.ai-bubble-wrapper {
  max-width: 80%;
}

.ai-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.ai-avatar {
  width: 28px !important;
  height: 28px !important;
  font-size: 0.75rem !important;
  background: var(--p-primary-color) !important;
  color: white !important;
}

.ai-name {
  font-size: 0.875rem;
  font-weight: 600;
}

.ai-bubble {
  padding: 16px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.03) 0%, rgba(167, 139, 250, 0.06) 100%);
  border: 1px solid rgba(124, 58, 237, 0.1);
  border-radius: 8px 8px 8px 2px;
  box-shadow: var(--fluent-shadow2);
}

/* Dark mode AI bubble */
.dark-mode .ai-bubble {
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.05) 0%, rgba(124, 58, 237, 0.08) 100%);
  border-color: rgba(167, 139, 250, 0.12);
}

.message-content {
  font-size: 0.9375rem;
  line-height: 1.7;
  white-space: pre-wrap;
  word-wrap: break-word;
}

/* References section — compact */
.references-section {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--p-surface-200, #E8E8E8);
}

.references-section :deep(.p-accordionheader) {
  padding: 6px 8px;
  font-size: 0.8125rem;
  gap: 4px;
}

.references-section :deep(.p-accordioncontent-content) {
  padding: 4px 8px 8px;
}

.references-section :deep(.p-accordion) {
  border: none;
}

.references-section :deep(.p-accordionpanel) {
  border: none;
}

.ref-header-text {
  font-size: 0.8125rem;
  font-weight: 500;
}

.ref-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.ref-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.ref-item:hover {
  background: rgba(124, 58, 237, 0.08);
}

.ref-icon {
  color: var(--p-primary-color);
  margin-top: 2px;
  font-size: 0.875rem;
}

.ref-info {
  flex: 1;
}

.ref-doc-name {
  font-size: 0.875rem;
  font-weight: 500;
}

.ref-meta {
  font-size: 0.75rem;
  opacity: 0.6;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
}

.ref-score-tag {
  font-size: 0.7rem !important;
  padding: 0 6px !important;
  height: 20px !important;
}

/* AI footer */
.ai-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.feedback-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  opacity: 0;
  transition: opacity var(--fluent-fast, 0.1s cubic-bezier(0.1, 0.9, 0.2, 1));
}

.ai-bubble:hover .feedback-actions {
  opacity: 1;
}

.feedback-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s ease;
  color: var(--p-surface-600, #757575);
  font-size: 0.875rem;
}

.feedback-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  background: var(--p-surface-100, #F5F5F5);
}

.feedback-btn:disabled {
  cursor: default;
  opacity: 0.8;
}

.feedback-btn-active {
  color: var(--p-primary-color) !important;
}

.feedback-btn-negative {
  color: #BC2F32 !important;
}

/* Feedback dialog categories */
.feedback-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.category-chip {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.8125rem;
  border: 1px solid var(--p-surface-200, #E8E8E8);
  background: transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  color: var(--p-surface-700, #616161);
}

.category-chip:hover {
  border-color: var(--p-surface-300, #D6D6D6);
  background: var(--p-surface-50, #FAFAFA);
}

.category-chip-selected.category-chip-positive {
  border-color: var(--p-primary-color);
  background: var(--p-highlight-background, #EBF3FC);
  color: var(--p-primary-color);
}

.category-chip-selected.category-chip-negative {
  border-color: #BC2F32;
  background: rgba(188, 47, 50, 0.08);
  color: #BC2F32;
}

.feedback-textarea {
  width: 100%;
}

/* Typing cursor */
.typing-cursor {
  animation: blink 0.7s infinite;
  font-weight: 100;
  color: var(--p-primary-color);
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Thinking indicator */
.thinking-indicator {
  display: flex;
  justify-content: flex-start;
  margin-top: 12px;
  padding-left: 36px;
}

.thinking-tag {
  display: inline-flex !important;
  align-items: center;
  gap: 4px;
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

.thinking-dots .dot:nth-child(1) { animation-delay: -0.32s; }
.thinking-dots .dot:nth-child(2) { animation-delay: -0.16s; }
.thinking-dots .dot:nth-child(3) { animation-delay: 0s; }

@keyframes dotBounce {
  0%, 80%, 100% { transform: scale(0.4); opacity: 0.3; }
  40% { transform: scale(1); opacity: 1; }
}

.thinking-label {
  margin-left: 4px;
}

/* Responsive */
@media (max-width: 959px) {
  .user-bubble { max-width: 90%; }
  .ai-bubble-wrapper { max-width: 95%; }
}

/* Fade-ref transition */
.fade-ref-enter-active { transition: opacity 0.3s ease; }
.fade-ref-enter-from { opacity: 0; }
</style>
