<template>
  <div class="chat-page d-flex flex-column" style="height: calc(100vh - 64px); background: rgb(var(--v-theme-background));">
    <!-- 会話履歴ドロワー（デフォルト非表示、トグルで開閉） -->
    <v-navigation-drawer
      v-model="isHistoryOpen"
      temporary
      color="sidebar"
      :width="mobile ? '100%' : 320"
    >
      <div class="pa-4 pb-2 d-flex align-center justify-space-between">
        <span class="text-white text-body-2 font-weight-medium text-uppercase" style="letter-spacing: 0.05em; opacity: 0.6;">会話履歴</span>
        <v-btn icon variant="text" size="small" @click="isHistoryOpen = false">
          <v-icon color="white" size="small" style="opacity: 0.6;">mdi-close</v-icon>
        </v-btn>
      </div>
      <v-list density="compact" bg-color="transparent" class="px-2">
        <v-list-item
          v-for="session in sessions"
          :key="session.id"
          :active="currentSessionId === session.id"
          active-color="primary"
          @click="handleSwitchSession(session.id)"
          class="session-item mb-1"
          rounded="lg"
        >
          <template v-slot:prepend>
            <v-icon
              :color="currentSessionId === session.id ? 'primary' : undefined"
              :style="currentSessionId !== session.id ? 'opacity: 0.5' : ''"
              size="small"
              class="mr-2"
            >
              mdi-message-text-outline
            </v-icon>
          </template>
          <v-list-item-title class="text-white text-body-2">{{ session.title }}</v-list-item-title>
          <v-list-item-subtitle class="text-white d-flex align-center ga-2" style="opacity: 0.35; font-size: 0.75rem;">
            <span>{{ session.date }}</span>
            <span v-if="session.messageCount > 0">&middot; {{ session.messageCount }}件</span>
          </v-list-item-subtitle>
          <template v-slot:append>
            <v-btn
              v-if="sessions.length > 1"
              icon
              variant="text"
              size="x-small"
              class="session-delete-btn"
              @click.stop="confirmDeleteSession(session.id)"
            >
              <v-icon size="16" color="white" style="opacity: 0.4;">mdi-delete-outline</v-icon>
              <v-tooltip activator="parent" location="right">削除</v-tooltip>
            </v-btn>
          </template>
        </v-list-item>
      </v-list>

      <template v-slot:append>
        <div class="pa-4">
          <v-btn
            block
            color="primary"
            variant="flat"
            prepend-icon="mdi-plus"
            @click="handleCreateSession"
            class="new-chat-btn"
          >
            新規チャット
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- メッセージ一覧エリア -->
    <div class="messages-area flex-grow-1" ref="messagesContainer" style="overflow-y: auto;">
      <!-- スケルトンローダー（初期表示） -->
      <v-container v-if="isLoading" class="py-4 py-md-6 px-4 px-md-8" style="max-width: 900px;">
        <v-skeleton-loader type="article" class="mb-4" />
        <v-skeleton-loader type="article" class="mb-4" />
        <v-skeleton-loader type="article" />
      </v-container>

      <v-container v-else class="py-4 py-md-6 px-4 px-md-8" style="max-width: 900px;">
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
      </v-container>
    </div>

    <!-- フローティング入力バー -->
    <div class="floating-input-wrapper pa-3 pa-md-4">
      <div
        class="floating-input-bar mx-auto"
        :class="{ 'floating-input-bar--focused': isInputFocused }"
      >
        <!-- 左: アクションアイコン群 -->
        <div class="input-actions-left d-flex align-center">
          <v-btn icon variant="text" size="small" class="action-icon-btn" @click="isHistoryOpen = !isHistoryOpen">
            <v-icon size="20" :color="isHistoryOpen ? 'primary' : undefined" :style="isHistoryOpen ? '' : 'opacity: 0.5'">mdi-history</v-icon>
            <v-tooltip activator="parent" location="top">会話履歴</v-tooltip>
          </v-btn>
          <v-btn icon variant="text" size="small" class="action-icon-btn" @click="handleCreateSession">
            <v-icon size="20" style="opacity: 0.5;">mdi-chat-plus-outline</v-icon>
            <v-tooltip activator="parent" location="top">新規チャット</v-tooltip>
          </v-btn>
          <v-btn icon variant="text" size="small" class="action-icon-btn" :class="{ 'd-none': mobile }">
            <v-icon size="20" style="opacity: 0.5;">mdi-paperclip</v-icon>
            <v-tooltip activator="parent" location="top">ファイル添付</v-tooltip>
          </v-btn>
          <v-btn icon variant="text" size="small" class="action-icon-btn" :class="{ 'd-none': mobile }">
            <v-icon size="20" style="opacity: 0.5;">mdi-image-outline</v-icon>
            <v-tooltip activator="parent" location="top">画像添付</v-tooltip>
          </v-btn>
        </div>

        <!-- 中央: テキスト入力 -->
        <v-textarea
          v-model="userInput"
          placeholder="メッセージを入力..."
          rows="1"
          max-rows="4"
          auto-grow
          variant="plain"
          hide-details
          density="compact"
          @keydown.enter.exact.prevent="sendMessage"
          @keydown.shift.enter.exact="addNewLine"
          @focus="isInputFocused = true"
          @blur="isInputFocused = false"
          :disabled="isTyping || isAnimating"
          class="floating-textarea flex-grow-1"
        ></v-textarea>

        <!-- 右: 送信ボタン -->
        <div class="input-actions-right d-flex align-center">
          <v-btn
            icon
            :color="userInput.trim() ? 'primary' : undefined"
            size="small"
            :variant="userInput.trim() ? 'flat' : 'text'"
            @click="sendMessage"
            :disabled="!userInput.trim() || isTyping || isAnimating"
            class="send-btn-floating"
          >
            <v-icon size="20">mdi-arrow-up</v-icon>
          </v-btn>
        </div>
      </div>
    </div>

    <!-- ドキュメントビューワー -->
    <DocumentViewer
      v-model="isDocumentViewerOpen"
      :documents="selectedDocuments"
      :selected-index="selectedDocumentIndex"
    />

    <!-- トースト通知 -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="closeSnackbar">閉じる</v-btn>
      </template>
    </v-snackbar>

    <!-- 削除確認ダイアログ -->
    <v-dialog v-model="deleteDialog.show" max-width="400">
      <v-card rounded="lg">
        <v-card-title class="text-body-1 font-weight-bold">会話を削除</v-card-title>
        <v-card-text class="text-body-2">この会話を削除しますか？この操作は取り消せません。</v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="deleteDialog.show = false">キャンセル</v-btn>
          <v-btn color="error" variant="flat" @click="handleDeleteSession">削除</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useSnackbar } from '../composables/shared/useSnackbar'
import { useChatSessions } from '../composables/chat/useChatSessions'
import { useChat } from '../composables/chat/useChat'
import ChatMessageBubble from '../components/chat/ChatMessageBubble.vue'
import DocumentViewer from '../components/chat/DocumentViewer.vue'

// state — mobile breakpoint (replaces vuetify useDisplay)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)
const mobile = computed(() => windowWidth.value < 600)
function _onResize() { windowWidth.value = window.innerWidth }
if (typeof window !== 'undefined') { window.addEventListener('resize', _onResize) }
onBeforeUnmount(() => { if (typeof window !== 'undefined') window.removeEventListener('resize', _onResize) })
const { snackbar, close: closeSnackbar, showSuccess } = useSnackbar()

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
  max-height: calc(100vh - 64px);
}

.session-item {
  transition: background-color 0.2s ease;
}

.session-item:hover {
  background-color: rgba(255, 255, 255, 0.08) !important;
}

.session-delete-btn {
  opacity: 0;
  transition: opacity 0.15s ease;
}

.session-item:hover .session-delete-btn {
  opacity: 1;
}

.session-delete-btn:hover .v-icon {
  opacity: 0.8 !important;
}

/* フローティング入力バー */
.floating-input-wrapper {
  background: rgb(var(--v-theme-background));
}

.floating-input-bar {
  display: flex;
  align-items: flex-end;
  max-width: 900px;
  padding: 6px 6px 6px 12px;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgba(var(--v-border-color), 0.12);
  border-radius: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  gap: 4px;
}

.floating-input-bar--focused {
  border-color: rgb(var(--v-theme-primary));
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(var(--v-theme-primary), 0.2);
}

.floating-textarea {
  font-size: 0.9375rem;
  line-height: 1.5;
}

.floating-textarea :deep(.v-field__input) {
  padding: 8px 4px;
  min-height: 36px;
  mask-image: none;
}

.floating-textarea :deep(.v-field) {
  padding: 0;
}

.action-icon-btn {
  transition: all 0.15s ease;
}

.action-icon-btn:hover {
  background: rgba(var(--v-theme-primary), 0.08);
}

.action-icon-btn:hover .v-icon {
  opacity: 0.8 !important;
  color: rgb(var(--v-theme-primary));
}

.send-btn-floating {
  transition: all 0.2s ease;
  margin-bottom: 2px;
}

.send-btn-floating:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.3);
}

/* 新規チャットボタン */
.new-chat-btn {
  transition: all 0.2s ease;
}

.new-chat-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

/* モバイル対応 */
@media (max-width: 600px) {
  .floating-input-bar {
    border-radius: 20px;
    padding: 4px 4px 4px 12px;
  }

  .floating-textarea {
    font-size: 0.875rem;
  }
}
</style>
