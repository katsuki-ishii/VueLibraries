<script setup>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import Card from 'primevue/card'

defineProps({
  items: { type: Array, required: true },
  headers: { type: Array, required: true },
  search: { type: String, default: '' },
})

const emit = defineEmits(['update:search', 'show-detail', 'delete-item'])

const getStatusSeverity = (status) => {
  switch (status) {
    case '完了': return 'success'
    case '処理中': return 'warn'
    case 'エラー': return 'danger'
    default: return 'secondary'
  }
}

const getTypeSeverity = (type) => {
  return type === 'ファイル' ? 'info' : 'secondary'
}
</script>

<template>
  <Card>
    <template #title>
      <div class="card-title">
        <i class="pi pi-database" />
        投入済みデータ一覧
      </div>
    </template>
    <template #content>
      <IconField class="search-field">
        <InputIcon class="pi pi-search" />
        <InputText
          :model-value="search"
          placeholder="検索"
          class="w-full"
          @update:model-value="emit('update:search', $event)"
        />
      </IconField>

      <DataTable
        :value="items"
        paginator
        :rows="10"
        :rowsPerPageOptions="[5, 10, 25]"
        sortMode="multiple"
        :tableStyle="{ minWidth: '50rem' }"
      >
        <Column field="name" header="名前" sortable />
        <Column field="type" header="種別" sortable>
          <template #body="{ data }">
            <Tag :value="data.type" :severity="getTypeSeverity(data.type)" />
          </template>
        </Column>
        <Column field="size" header="サイズ" />
        <Column field="date" header="登録日" sortable />
        <Column field="status" header="ステータス" sortable>
          <template #body="{ data }">
            <Tag :value="data.status" :severity="getStatusSeverity(data.status)" />
          </template>
        </Column>
        <Column header="アクション" :style="{ textAlign: 'center', width: '120px' }">
          <template #body="{ data }">
            <Button
              icon="pi pi-eye"
              text
              rounded
              size="small"
              v-tooltip.top="'詳細表示'"
              @click="emit('show-detail', data)"
            />
            <Button
              icon="pi pi-trash"
              text
              rounded
              size="small"
              severity="danger"
              v-tooltip.top="'削除'"
              @click="emit('delete-item', data)"
            />
          </template>
        </Column>
      </DataTable>
    </template>
  </Card>
</template>

<style scoped>
.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 600;
}

.card-title i {
  color: var(--p-primary-color);
}

.search-field {
  margin-bottom: 16px;
}

/* === Fluent Design Experience === */

/* A) Table row hover — Reveal effect */
:deep(.p-datatable-row-group-header),
:deep(.p-datatable-tbody > tr) {
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

:deep(.p-datatable-tbody > tr:hover) {
  background: rgba(0, 0, 0, 0.02) !important;
  border-color: rgba(124, 58, 237, 0.15);
}

/* B) Table header Surface Tint */
:deep(.p-datatable-thead > tr > th) {
  background: rgba(124, 58, 237, 0.03);
  border-bottom: 2px solid rgba(124, 58, 237, 0.1);
  font-weight: 600;
}

/* C) Input focus glow */
:deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.3);
  border-color: var(--p-primary-color);
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* E) Button press — Motion */
:deep(button:active),
:deep(.p-button:active) {
  transform: scale(0.98);
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* G) Dark mode support */
@media (prefers-color-scheme: dark) {
  :deep(.p-datatable-tbody > tr:hover) {
    background: rgba(255, 255, 255, 0.04) !important;
  }

  :deep(.p-datatable-thead > tr > th) {
    background: rgba(255, 255, 255, 0.03);
  }
}
</style>
