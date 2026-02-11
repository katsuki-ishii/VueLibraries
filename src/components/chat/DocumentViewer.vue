<template>
  <v-navigation-drawer
    :model-value="modelValue"
    location="right"
    temporary
    :width="480"
    class="document-viewer"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <!-- ヘッダー -->
    <div class="d-flex align-center justify-space-between pa-4 viewer-header">
      <h3 class="text-h6 font-weight-bold" style="color: rgb(var(--v-theme-on-surface));">
        {{ currentDocument?.document || '参照ドキュメント' }}
      </h3>
      <v-btn
        icon
        variant="text"
        size="small"
        @click="$emit('update:modelValue', false)"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </div>

    <v-divider />

    <!-- タブ切替（複数参照元時） -->
    <div v-if="documents.length > 1" class="px-4 pt-3 pb-1">
      <v-chip-group
        v-model="internalIndex"
        mandatory
        selected-class="text-primary"
      >
        <v-chip
          v-for="(doc, i) in documents"
          :key="i"
          :value="i"
          variant="tonal"
          size="small"
          class="doc-chip"
        >
          {{ truncateDocName(doc.document) }}
        </v-chip>
      </v-chip-group>
    </div>

    <!-- メタ情報 -->
    <div class="px-4 py-3 d-flex align-center ga-2 flex-wrap">
      <v-chip
        variant="outlined"
        size="small"
        prepend-icon="mdi-file-document-outline"
      >
        ページ {{ currentDocument?.page }}
      </v-chip>
      <v-chip
        :color="scoreColor"
        size="small"
        variant="tonal"
      >
        信頼度 {{ currentDocument?.score }}%
      </v-chip>
      <span
        v-if="currentDocument?.retrievedAt"
        class="text-caption"
        style="opacity: 0.6;"
      >
        取得: {{ currentDocument.retrievedAt }}
      </span>
    </div>

    <v-divider class="mx-4" />

    <!-- ドキュメント本文エリア -->
    <div class="pa-4">
      <v-card variant="outlined" class="document-body-card">
        <v-card-text class="document-body text-body-2" style="line-height: 1.8;">
          <div v-html="highlightedContent"></div>
        </v-card-text>
      </v-card>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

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

const scoreColor = computed(() => {
  const score = currentDocument.value?.score ?? 0
  if (score >= 80) return 'success'
  if (score >= 60) return 'warning'
  return 'error'
})

const highlightedContent = computed(() => {
  const raw = currentDocument.value?.documentContent || ''
  if (!raw) return ''
  // 見出し行を<h4>に、ハイライト記法 ==text== を<mark>に変換
  return raw
    .split('\n')
    .map(line => {
      // 見出し行（数字.数字 で始まる行）
      if (/^\d+\.\d+\s/.test(line)) {
        return `<h4 class="text-subtitle-1 font-weight-bold mt-3 mb-1" style="color: rgb(var(--v-theme-primary));">${escapeHtml(line)}</h4>`
      }
      // 章タイトル（「第N章」で始まる行）
      if (/^第\d+章/.test(line)) {
        return `<h3 class="text-subtitle-1 font-weight-bold mt-4 mb-2" style="color: rgb(var(--v-theme-on-surface));">${escapeHtml(line)}</h3>`
      }
      // 空行
      if (line.trim() === '') return '<br />'
      // ハイライト ==text==
      const highlighted = escapeHtml(line).replace(
        /==(.*?)==/g,
        '<mark class="doc-highlight">$1</mark>'
      )
      return `<p class="mb-1">${highlighted}</p>`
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
.document-viewer {
  z-index: 2100;
}

.viewer-header {
  min-height: 56px;
}

.doc-chip {
  transition: all 0.2s ease;
}

.doc-chip:hover {
  transform: translateY(-1px);
}

.document-body-card {
  border-radius: 12px !important;
  border-color: rgba(var(--v-theme-on-surface), 0.08) !important;
}

.document-body {
  max-height: calc(100vh - 280px);
  overflow-y: auto;
  color: rgb(var(--v-theme-on-surface));
}

.document-body :deep(.doc-highlight) {
  background-color: rgba(var(--v-theme-primary), 0.12);
  padding: 2px 4px;
  border-radius: 3px;
  color: inherit;
}

/* ダークモード対応 */
.v-theme--dark .document-body :deep(.doc-highlight) {
  background-color: rgba(var(--v-theme-primary), 0.24);
}

.v-theme--dark .document-body-card {
  border-color: rgba(var(--v-theme-on-surface), 0.12) !important;
}
</style>
