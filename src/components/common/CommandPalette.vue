<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    max-width="600"
    scroll-strategy="block"
  >
    <v-card class="command-palette" @keydown="handleKeydown">
      <!-- 検索入力 -->
      <div class="pa-3">
        <v-text-field
          v-model="searchQuery"
          autofocus
          prepend-inner-icon="mdi-magnify"
          placeholder="ページに移動..."
          variant="solo-filled"
          clearable
          hide-details
          density="comfortable"
          rounded="sm"
        />
      </div>

      <v-divider />

      <!-- 候補リスト -->
      <v-list density="comfortable" class="py-1">
        <v-list-item
          v-for="(item, index) in filteredItems"
          :key="item.path"
          :active="index === selectedIndex"
          active-color="primary"
          @click="navigateTo(item)"
          @mouseenter="selectedIndex = index"
          class="palette-item mx-2 my-1"
          rounded="sm"
        >
          <template v-slot:prepend>
            <v-icon
              :color="index === selectedIndex ? 'primary' : undefined"
              size="small"
              class="mr-3"
            >
              {{ item.icon }}
            </v-icon>
          </template>
          <v-list-item-title class="text-body-2 font-weight-medium">
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>

        <v-list-item v-if="filteredItems.length === 0" class="text-center">
          <v-list-item-title class="text-medium-emphasis text-body-2">
            該当するページがありません
          </v-list-item-title>
        </v-list-item>
      </v-list>

      <v-divider />

      <!-- ヒント行 -->
      <div class="pa-2 px-4 d-flex align-center ga-4 text-caption text-medium-emphasis">
        <span><kbd>↑↓</kbd> 移動</span>
        <span><kbd>Enter</kbd> 遷移</span>
        <span><kbd>Esc</kbd> 閉じる</span>
      </div>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue', 'navigate'])

const router = useRouter()

// 検索
const searchQuery = ref('')
const selectedIndex = ref(0)

// ナビゲーション候補
const navItems = [
  { title: 'ダッシュボード', icon: 'mdi-view-dashboard', path: '/dashboard' },
  { title: 'チャット', icon: 'mdi-chat', path: '/chat' },
  { title: 'テナント管理', icon: 'mdi-domain', path: '/tenants' },
  { title: 'データ編集', icon: 'mdi-database-edit', path: '/data' },
  { title: 'ユーザー管理', icon: 'mdi-account-multiple', path: '/users' },
]

// フィルタリング（大文字小文字無視）
const filteredItems = computed(() => {
  if (!searchQuery.value) return navItems
  const query = searchQuery.value.toLowerCase()
  return navItems.filter(item => item.title.toLowerCase().includes(query))
})

// 検索クエリ変更時にselectedIndexリセット
watch(searchQuery, () => {
  selectedIndex.value = 0
})

// dialog開閉時にリセット
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    searchQuery.value = ''
    selectedIndex.value = 0
  }
})

// キーボード操作（↑↓循環、Enter遷移）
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

// ナビゲーション実行
function navigateTo(item) {
  router.push(item.path)
  emit('navigate', item)
  emit('update:modelValue', false)
}
</script>

<style scoped>
.command-palette {
  border-radius: 8px !important;
  overflow: hidden;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12) !important;
}

.palette-item {
  transition: background-color 0.15s ease;
}

kbd {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  background: rgba(var(--v-theme-on-surface), 0.04);
  font-size: 0.75rem;
  font-family: inherit;
  line-height: 1.4;
}
</style>
