<template>
  <Dialog
    :visible="modelValue"
    @update:visible="$emit('update:modelValue', $event)"
    modal
    header="ページに移動"
    :style="{ width: '600px' }"
    :dismissableMask="true"
    class="command-palette"
  >
    <div class="search-field">
      <InputText
        v-model="searchQuery"
        placeholder="ページ名で検索..."
        class="w-full"
        autofocus
        @keydown="handleKeydown"
      />
    </div>

    <div class="palette-list">
      <div
        v-for="(item, index) in filteredItems"
        :key="item.path"
        class="palette-item"
        :class="{ 'palette-item-active': index === selectedIndex }"
        @click="navigateTo(item)"
        @mouseenter="selectedIndex = index"
      >
        <i :class="item.icon" class="palette-item-icon" />
        <span>{{ item.title }}</span>
      </div>

      <div v-if="filteredItems.length === 0" class="palette-empty">
        該当するページがありません
      </div>
    </div>

    <div class="palette-footer">
      <span><kbd>&uarr;&darr;</kbd> 移動</span>
      <span><kbd>Enter</kbd> 遷移</span>
      <span><kbd>Esc</kbd> 閉じる</span>
    </div>
  </Dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'

const props = defineProps({
  modelValue: Boolean,
})

const emit = defineEmits(['update:modelValue', 'navigate'])

const router = useRouter()

const searchQuery = ref('')
const selectedIndex = ref(0)

const navItems = [
  { title: 'ダッシュボード', icon: 'pi pi-th-large', path: '/dashboard' },
  { title: 'チャット', icon: 'pi pi-comments', path: '/chat' },
  { title: 'データ編集', icon: 'pi pi-database', path: '/data' },
  { title: 'AI設定', icon: 'pi pi-sliders-h', path: '/ai-settings' },
  { title: '文字起こし', icon: 'pi pi-microphone', path: '/transcription' },
  { title: '音声分析', icon: 'pi pi-chart-bar', path: '/voice-analysis' },
  { title: 'テナント管理', icon: 'pi pi-building', path: '/tenants' },
  { title: 'ユーザー管理', icon: 'pi pi-users', path: '/users' },
  { title: '設定', icon: 'pi pi-cog', path: '/settings' },
]

const filteredItems = computed(() => {
  if (!searchQuery.value) return navItems
  const query = searchQuery.value.toLowerCase()
  return navItems.filter(item => item.title.toLowerCase().includes(query))
})

watch(searchQuery, () => {
  selectedIndex.value = 0
})

watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    searchQuery.value = ''
    selectedIndex.value = 0
  }
})

function handleKeydown(e) {
  const items = filteredItems.value
  if (items.length === 0) return

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      selectedIndex.value = (selectedIndex.value + 1) % items.length
      break
    case 'ArrowUp':
      e.preventDefault()
      selectedIndex.value = (selectedIndex.value - 1 + items.length) % items.length
      break
    case 'Enter':
      e.preventDefault()
      if (items[selectedIndex.value]) {
        navigateTo(items[selectedIndex.value])
      }
      break
  }
}

function navigateTo(item) {
  router.push(item.path)
  emit('navigate', item)
  emit('update:modelValue', false)
}
</script>

<style scoped>
.search-field {
  margin-bottom: 12px;
}

/* Search input focus glow */
.search-field :deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.3);
  border-color: var(--p-primary-color);
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.w-full {
  width: 100%;
}

.palette-list {
  max-height: 320px;
  overflow-y: auto;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid transparent;
  transition: all 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

.palette-item:hover,
.palette-item-active {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(124, 58, 237, 0.1);
}

.palette-item-icon {
  font-size: 0.9rem;
  width: 20px;
  text-align: center;
  opacity: 0.7;
}

.palette-empty {
  text-align: center;
  padding: 24px;
  opacity: 0.5;
  font-size: 0.875rem;
}

.palette-footer {
  display: flex;
  gap: 16px;
  padding: 8px 0 0;
  border-top: 1px solid var(--p-surface-200, #E8E8E8);
  margin-top: 8px;
  font-size: 0.75rem;
  opacity: 0.5;
}

kbd {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 3px;
  border: 1px solid var(--p-surface-300, #D6D6D6);
  background: var(--p-surface-100, #F5F5F5);
  font-size: 0.7rem;
  font-family: inherit;
}

/* Fluent Design — Acrylic overlay */
:deep(.p-dialog-mask) {
  backdrop-filter: blur(20px) saturate(180%);
  background: rgba(0, 0, 0, 0.4);
}

/* Fluent Design — Acrylic dialog body */
:deep(.p-dialog) {
  backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 16px 64px rgba(0, 0, 0, 0.16);
}

.dark-mode :deep(.p-dialog) {
  background: rgba(40, 40, 40, 0.85);
  border-color: rgba(255, 255, 255, 0.08);
}
</style>
