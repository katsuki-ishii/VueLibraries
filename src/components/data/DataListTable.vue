<script setup>
defineProps({
  items: { type: Array, required: true },
  headers: { type: Array, required: true },
  search: { type: String, default: '' },
})

const emit = defineEmits(['update:search', 'show-detail', 'delete-item'])

const getStatusColor = (status) => {
  switch (status) {
    case '完了':
      return 'success'
    case '処理中':
      return 'warning'
    case 'エラー':
      return 'error'
    default:
      return 'grey'
  }
}
</script>

<template>
  <v-card>
    <v-card-title class="d-flex align-center ga-2 pa-4">
      <v-icon color="primary">mdi-database</v-icon>
      投入済みデータ一覧
    </v-card-title>
    <v-divider />
    <v-card-text class="pa-4">
      <v-text-field
        :model-value="search"
        label="検索"
        prepend-inner-icon="mdi-magnify"
        color="primary"
        density="compact"
        clearable
        class="mb-4"
        @update:model-value="emit('update:search', $event)"
      />

      <v-data-table
        :headers="headers"
        :items="items"
        :items-per-page="5"
        :mobile-breakpoint="960"
        density="comfortable"
        aria-label="投入済みデータ一覧"
      >
        <template v-slot:item.type="{ item }">
          <v-chip
            :color="item.type === 'ファイル' ? 'primary' : 'secondary'"
            size="small"
            variant="tonal"
          >
            {{ item.type }}
          </v-chip>
        </template>

        <template v-slot:item.status="{ item }">
          <v-chip
            :color="getStatusColor(item.status)"
            size="small"
            variant="tonal"
          >
            {{ item.status }}
          </v-chip>
        </template>

        <template v-slot:item.actions="{ item }">
          <v-tooltip text="詳細表示">
            <template v-slot:activator="{ props }">
              <v-btn
                v-bind="props"
                icon="mdi-eye"
                variant="text"
                size="small"
                color="primary"
                aria-label="詳細表示"
                @click="emit('show-detail', item)"
              />
            </template>
          </v-tooltip>
          <v-tooltip text="削除">
            <template v-slot:activator="{ props }">
              <v-btn
                v-bind="props"
                icon="mdi-delete"
                variant="text"
                size="small"
                color="error"
                aria-label="削除"
                @click="emit('delete-item', item)"
              />
            </template>
          </v-tooltip>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>
