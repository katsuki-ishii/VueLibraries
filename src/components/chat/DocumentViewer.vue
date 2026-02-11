<template>
  <Drawer
    :visible="modelValue"
    position="right"
    :style="{ width: '480px' }"
    class="document-viewer-drawer"
    @update:visible="$emit('update:modelValue', $event)"
  >
    <template #header>
      <span class="viewer-title">{{ currentDocument?.document || '参照ドキュメント' }}</span>
    </template>

    <!-- タブ切替（複数参照元時） -->
    <div v-if="documents.length > 1" class="doc-tabs">
      <button
        v-for="(doc, i) in documents"
        :key="i"
        class="doc-tab"
        :class="{ 'doc-tab-active': internalIndex === i }"
        @click="internalIndex = i"
      >
        {{ truncateDocName(doc.document) }}
      </button>
    </div>

    <!-- メタ情報 -->
    <div class="doc-meta">
      <Tag :value="'ページ ' + currentDocument?.page" severity="secondary" />
      <Tag :value="'信頼度 ' + currentDocument?.score + '%'" :severity="scoreSeverity" class="score-tag" :class="'score-' + scoreSeverity" />
      <span v-if="currentDocument?.retrievedAt" class="doc-retrieved-at">
        取得: {{ currentDocument.retrievedAt }}
      </span>
    </div>

    <hr class="doc-divider" />

    <!-- ドキュメント本文エリア -->
    <Card class="doc-body-card">
      <template #content>
        <div class="document-body" v-html="highlightedContent"></div>
      </template>
    </Card>
  </Drawer>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import Drawer from 'primevue/drawer'
import Tag from 'primevue/tag'
import Card from 'primevue/card'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  documents: { type: Array, default: () => [] },
  selectedIndex: { type: Number, default: 0 },
})

defineEmits(['update:modelValue'])

const internalIndex = ref(props.selectedIndex)

watch(() => props.selectedIndex, (val) => {
  internalIndex.value = val
})

watch(() => props.modelValue, (val) => {
  if (val) {
    internalIndex.value = props.selectedIndex
  }
})

const currentDocument = computed(() => {
  return props.documents[internalIndex.value] || props.documents[0] || null
})

const scoreSeverity = computed(() => {
  const score = currentDocument.value?.score ?? 0
  if (score >= 80) return 'success'
  if (score >= 60) return 'warn'
  return 'danger'
})

const highlightedContent = computed(() => {
  const raw = currentDocument.value?.documentContent || ''
  if (!raw) return ''
  return raw
    .split('\n')
    .map(line => {
      if (/^\d+\.\d+\s/.test(line)) {
        return `<h4 class="doc-heading-sub">${escapeHtml(line)}</h4>`
      }
      if (/^第\d+章/.test(line)) {
        return `<h3 class="doc-heading-main">${escapeHtml(line)}</h3>`
      }
      if (line.trim() === '') return '<br />'
      const highlighted = escapeHtml(line).replace(
        /==(.*?)==/g,
        '<mark class="doc-highlight">$1</mark>'
      )
      return `<p class="doc-paragraph">${highlighted}</p>`
    })
    .join('')
})

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function truncateDocName(name) {
  if (!name) return ''
  const base = name.replace(/\.[^.]+$/, '')
  return base.length > 16 ? base.slice(0, 16) + '…' : base
}
</script>

<style scoped>
/* Acrylic drawer background */
:deep(.document-viewer-drawer .p-drawer-content),
:deep(.document-viewer-drawer) {
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.85) !important;
  border-left: 1px solid rgba(0, 0, 0, 0.08);
}

.dark-mode :deep(.document-viewer-drawer .p-drawer-content),
.dark-mode :deep(.document-viewer-drawer) {
  background: rgba(40, 40, 40, 0.85) !important;
  border-left-color: rgba(255, 255, 255, 0.08);
}

/* Slide-in motion */
:deep(.document-viewer-drawer) {
  transition: transform var(--fluent-slow, 0.35s cubic-bezier(0.1, 0.9, 0.2, 1)) !important;
}

.viewer-title {
  font-size: 1rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Doc tabs */
.doc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 0 12px 0;
}

.doc-tab {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.8125rem;
  border: 1px solid var(--p-surface-200, #E8E8E8);
  background: transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  color: var(--p-surface-700, #616161);
}

.doc-tab:hover {
  transform: translateY(-1px);
  border-color: var(--p-surface-300, #D6D6D6);
}

.doc-tab-active {
  border-color: var(--p-primary-color, #0F6CBD);
  background: var(--p-highlight-background, #EBF3FC);
  color: var(--p-primary-color, #0F6CBD);
  font-weight: 500;
}

/* Meta info */
.doc-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: 12px;
}

.doc-retrieved-at {
  font-size: 0.75rem;
  opacity: 0.6;
}

.doc-divider {
  border: none;
  border-top: 1px solid var(--p-surface-200, #E8E8E8);
  margin: 0 0 16px 0;
}

/* Document body card */
.doc-body-card {
  border-radius: 8px !important;
  border: 1px solid var(--p-surface-200, #E8E8E8) !important;
  box-shadow: none !important;
}

.document-body {
  max-height: calc(100vh - 280px);
  overflow-y: auto;
  font-size: 0.875rem;
  line-height: 1.8;
  color: var(--p-surface-900, #212121);
}

.document-body :deep(.doc-heading-main) {
  font-size: 0.9375rem;
  font-weight: 600;
  margin: 16px 0 8px;
}

.document-body :deep(.doc-heading-sub) {
  font-size: 0.875rem;
  font-weight: 600;
  margin: 12px 0 4px;
  color: var(--p-primary-color, #0F6CBD);
}

.document-body :deep(.doc-paragraph) {
  margin: 0 0 4px;
}

.document-body :deep(.doc-highlight) {
  background-color: rgba(15, 108, 189, 0.12);
  padding: 2px 4px;
  border-radius: 2px;
  color: inherit;
}

/* Trust score glow */
.score-tag.score-success {
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.3);
}

.score-tag.score-warn {
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.3);
}

.score-tag.score-danger {
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.3);
}

/* Dark mode overrides */
.dark-mode .document-body :deep(.doc-highlight) {
  background-color: rgba(71, 158, 245, 0.24);
}
</style>
