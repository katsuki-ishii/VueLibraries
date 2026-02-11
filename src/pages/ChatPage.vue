<template>
  <div class="chat-page">
    <!-- 会話履歴ドロワー -->
    <Drawer
      v-model:visible="isHistoryOpen"
      position="left"
      :style="{ width: mobile ? '100%' : '320px' }"
      class="history-drawer"
    >
      <template #header>
        <span class="history-drawer-title">会話履歴</span>
      </template>

      <ul class="session-list">
        <li
          v-for="session in sessions"
          :key="session.id"
          class="session-item"
          :class="{ 'session-item-active': currentSessionId === session.id }"
          @click="handleSwitchSession(session.id)"
        >
          <i
            class="pi pi-comments"
            :class="{ 'session-icon-active': currentSessionId === session.id }"
          />
          <div class="session-info">
            <div class="session-title">{{ session.title }}</div>
            <div class="session-meta">
              <span>{{ session.date }}</span>
              <span v-if="session.messageCount > 0">&middot; {{ session.messageCount }}件</span>
            </div>
          </div>
          <button
            v-if="sessions.length > 1"
            class="session-delete-btn"
            @click.stop="confirmDeleteSession(session.id)"
            v-tooltip.right="'削除'"
          >
            <i class="pi pi-trash" />
          </button>
        </li>
      </ul>

      <template #footer>
        <Button
          label="新規チャット"
          icon="pi pi-plus"
          @click="handleCreateSession"
          class="new-chat-btn"
          fluid
        />
      </template>
    </Drawer>

    <!-- メッセージ一覧エリア -->
    <div class="messages-area" ref="messagesContainer">
      <!-- スケルトンローダー -->
      <div v-if="isLoading" class="messages-container">
        <div class="skeleton-block" v-for="n in 3" :key="n">
          <Skeleton width="60%" height="1rem" class="skeleton-line" />
          <Skeleton width="100%" height="1rem" class="skeleton-line" />
          <Skeleton width="80%" height="1rem" class="skeleton-line" />
        </div>
      </div>

      <div v-else class="messages-container">
        <ChatMessageBubble
          v-for="(message, index) in currentMessages"
          :key="index"
          :message="message"
          :message-index="index"
          :is-last-message="index === currentMessages.length - 1"
          :is-typing="isTyping"
          :is-animating="isAnimating"
          :typing-display-text="typingDisplayText"
          :is-references-visible="isReferencesVisible"
          @open-document="handleOpenDocument"
          @submit-feedback="handleSubmitFeedback"
        />
      </div>
    </div>

    <!-- フローティング入力バー -->
    <div class="floating-input-wrapper">
      <div
        class="floating-input-bar"
        :class="{ 'floating-input-bar--focused': isInputFocused }"
      >
        <!-- 左: アクションアイコン群 -->
        <div class="input-actions-left">
          <Button
            icon="pi pi-history"
            @click="isHistoryOpen = !isHistoryOpen"
            text
            rounded
            size="small"
            :class="{ 'action-active': isHistoryOpen }"
            class="action-icon-btn"
            v-tooltip.top="'会話履歴'"
          />
          <Button
            icon="pi pi-plus-circle"
            @click="handleCreateSession"
            text
            rounded
            size="small"
            class="action-icon-btn"
            v-tooltip.top="'新規チャット'"
          />
          <Button
            v-if="!mobile"
            icon="pi pi-paperclip"
            text
            rounded
            size="small"
            class="action-icon-btn"
            v-tooltip.top="'ファイル添付'"
          />
          <Button
            v-if="!mobile"
            icon="pi pi-image"
            text
            rounded
            size="small"
            class="action-icon-btn"
            v-tooltip.top="'画像添付'"
          />
        </div>

        <!-- 中央: テキスト入力 -->
        <textarea
          v-model="userInput"
          placeholder="メッセージを入力..."
          rows="1"
          @keydown.enter.exact.prevent="sendMessage"
          @keydown.shift.enter.exact="addNewLine"
          @focus="isInputFocused = true"
          @blur="isInputFocused = false"
          @input="autoGrow"
          :disabled="isTyping || isAnimating"
          ref="textareaRef"
          class="floating-textarea"
        ></textarea>

        <!-- 右: 送信ボタン -->
        <div class="input-actions-right">
          <Button
            icon="pi pi-arrow-up"
            @click="sendMessage"
            :disabled="!userInput.trim() || isTyping || isAnimating"
            :class="userInput.trim() ? 'send-btn-active' : 'send-btn-idle'"
            rounded
            size="small"
            class="send-btn-floating"
          />
        </div>
      </div>
    </div>

    <!-- ドキュメントビューワー -->
    <DocumentViewer
      v-model="isDocumentViewerOpen"
      :documents="selectedDocuments"
      :selected-index="selectedDocumentIndex"
    />

    <!-- 削除確認ダイアログ -->
    <Dialog
      v-model:visible="deleteDialog.show"
      header="会話を削除"
      :style="{ width: '400px' }"
      modal
      class="delete-dialog"
    >
      <p class="delete-dialog-text">この会話を削除しますか？この操作は取り消せません。</p>
      <template #footer>
        <Button label="キャンセル" text @click="deleteDialog.show = false" />
        <Button label="削除" severity="danger" @click="handleDeleteSession" />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useChatSessions } from '../composables/chat/useChatSessions'
import { useChat } from '../composables/chat/useChat'
import ChatMessageBubble from '../components/chat/ChatMessageBubble.vue'
import DocumentViewer from '../components/chat/DocumentViewer.vue'
import Drawer from 'primevue/drawer'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Skeleton from 'primevue/skeleton'

// state — mobile breakpoint (replaces vuetify useDisplay)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)
const mobile = computed(() => windowWidth.value < 600)
function _onResize() { windowWidth.value = window.innerWidth }
if (typeof window !== 'undefined') { window.addEventListener('resize', _onResize) }
onBeforeUnmount(() => { if (typeof window !== 'undefined') window.removeEventListener('resize', _onResize) })
const { showSuccess } = useSnackbar()

const sessionContext = useChatSessions()
const {
  sessions,
  currentSessionId,
  createSession,
  switchSession,
  deleteSession,
} = sessionContext

const messagesContainer = ref(null)
const isInputFocused = ref(false)
const textareaRef = ref(null)

// scrollToBottom is defined here (before useChat) due to dependency: useChat requires it as parameter
function scrollToBottom() {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const {
  isLoading,
  isHistoryOpen,
  isTyping,
  userInput,
  currentMessages,
  isAnimating,
  typingDisplayText,
  isReferencesVisible,
  isDocumentViewerOpen,
  selectedDocuments,
  selectedDocumentIndex,
  sendMessage,
  addNewLine,
  clearMessages,
  loadSessionMessages,
  openDocumentViewer,
  submitFeedback,
  initializeChat,
  cleanup,
} = useChat(scrollToBottom, sessionContext)

const deleteDialog = reactive({ show: false, sessionId: null })

// auto-grow textarea
function autoGrow() {
  const el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 120) + 'px'
}

// methods
function confirmDeleteSession(id) {
  deleteDialog.sessionId = id
  deleteDialog.show = true
}

function handleDeleteSession() {
  const targetId = deleteDialog.sessionId
  const switchedTo = currentSessionId.value === targetId
  const deleted = deleteSession(targetId)
  deleteDialog.show = false
  if (deleted) {
    if (switchedTo) {
      loadSessionMessages(currentSessionId.value)
      nextTick(() => scrollToBottom())
    }
    showSuccess('会話を削除しました')
  }
}

function handleSwitchSession(id) {
  if (currentSessionId.value === id) {
    isHistoryOpen.value = false
    return
  }
  switchSession(id)
  loadSessionMessages(id)
  isHistoryOpen.value = false
  nextTick(() => scrollToBottom())
}

function handleCreateSession() {
  createSession()
  clearMessages()
  isHistoryOpen.value = false
  showSuccess('新しいチャットを開始しました')
}

function handleOpenDocument({ documents, index }) {
  openDocumentViewer(documents, index)
}

function handleSubmitFeedback({ messageIndex, rating, comment, categories }) {
  submitFeedback(messageIndex, rating, comment, categories)
}

// lifecycle
onMounted(() => initializeChat())
onBeforeUnmount(() => cleanup())
</script>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: calc(100vh - var(--toolbar-height, 48px));
  background: var(--p-surface-50, #FAFAFA);
}

/* Messages area */
.messages-area {
  flex: 1;
  overflow-y: auto;
}

.messages-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 16px;
}

@media (min-width: 960px) {
  .messages-container {
    padding: 24px 32px;
  }
}

/* Skeleton */
.skeleton-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.skeleton-line {
  border-radius: 4px;
}

/* History drawer */
.history-drawer-title {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.6;
}

.session-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.session-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 4px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background var(--fluent-fast, 0.1s cubic-bezier(0.1, 0.9, 0.2, 1)),
              border-color var(--fluent-fast, 0.1s cubic-bezier(0.1, 0.9, 0.2, 1));
  margin: 2px 0;
}

.session-item:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.15);
}

.session-item-active {
  background: rgba(15, 108, 189, 0.08);
  border-left: 3px solid var(--p-primary-color, #0F6CBD);
}

.session-item i.pi {
  font-size: 1rem;
  opacity: 0.5;
  flex-shrink: 0;
}

.session-item-active i.session-icon-active {
  opacity: 1;
  color: var(--p-primary-color, #0F6CBD);
}

.session-info {
  flex: 1;
  min-width: 0;
}

.session-title {
  font-size: 0.875rem;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.session-meta {
  font-size: 0.75rem;
  opacity: 0.5;
  display: flex;
  align-items: center;
  gap: 4px;
}

.session-delete-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  border-radius: 4px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.15s ease, background-color 0.15s ease;
  color: inherit;
  flex-shrink: 0;
}

.session-delete-btn i {
  font-size: 0.875rem;
  opacity: 0.5;
}

.session-item:hover .session-delete-btn {
  opacity: 1;
}

.session-delete-btn:hover {
  background: var(--p-surface-200, #E8E8E8);
}

.new-chat-btn {
  border-radius: 4px;
}

/* Floating input bar */
.floating-input-wrapper {
  padding: 12px 16px;
  background: transparent;
}

.floating-input-bar {
  display: flex;
  align-items: flex-end;
  max-width: 900px;
  margin: 0 auto;
  padding: 6px 6px 6px 12px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 8px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  transition: border-color var(--fluent-normal, 0.25s cubic-bezier(0.1, 0.9, 0.2, 1)),
              box-shadow var(--fluent-normal, 0.25s cubic-bezier(0.1, 0.9, 0.2, 1));
  gap: 4px;
}

.floating-input-bar--focused {
  border-color: var(--p-primary-color, #0F6CBD);
  box-shadow: var(--fluent-shadow8), 0 0 0 1px var(--p-primary-color, #0F6CBD);
}

.input-actions-left,
.input-actions-right {
  display: flex;
  align-items: center;
}

.action-icon-btn {
  opacity: 0.5;
  transition: opacity 0.15s ease !important;
}

.action-icon-btn:hover,
.action-icon-btn.action-active {
  opacity: 1 !important;
}

.floating-textarea {
  flex: 1;
  border: none;
  outline: none;
  resize: none;
  font-family: inherit;
  font-size: 0.9375rem;
  line-height: 1.5;
  padding: 8px 4px;
  min-height: 36px;
  max-height: 120px;
  background: transparent;
  color: var(--p-surface-900, #212121);
}

.floating-textarea::placeholder {
  color: var(--p-surface-400, #B8B8B8);
}

.floating-textarea:disabled {
  opacity: 0.5;
}

.send-btn-floating {
  transition: all 0.2s cubic-bezier(0.1, 0.9, 0.2, 1) !important;
  margin-bottom: 2px;
}

.send-btn-active {
  background: var(--p-primary-color, #0F6CBD) !important;
  color: white !important;
}

.send-btn-idle {
  opacity: 0.4;
}

.send-btn-floating:hover:not(:disabled) {
  transform: translateY(-1px);
}

/* Delete dialog */
.delete-dialog-text {
  font-size: 0.875rem;
  margin: 0;
  line-height: 1.6;
}

/* Dark mode Acrylic overrides */
.dark-mode .floating-input-bar {
  background: rgba(40, 40, 40, 0.72);
  border-color: rgba(255, 255, 255, 0.06);
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.2);
}

/* Dark mode session hover — Reveal on dark drawer background */
.dark-mode .session-item:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.15);
}

/* Message entrance motion */
.messages-container > * {
  animation: fluent-message-in var(--fluent-normal, 0.25s cubic-bezier(0.1, 0.9, 0.2, 1)) both;
}

@keyframes fluent-message-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile */
@media (max-width: 600px) {
  .floating-input-wrapper {
    padding: 8px 12px;
  }

  .floating-input-bar {
    padding: 4px 4px 4px 8px;
    border-radius: 8px;
  }

  .floating-textarea {
    font-size: 0.875rem;
  }
}
</style>
