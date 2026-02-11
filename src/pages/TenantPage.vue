<template>
  <v-container fluid class="pa-6">
    <!-- Page Header -->
    <v-row class="mb-6" align="center">
      <v-col cols="12" md="6">
        <h1 class="text-h4 font-weight-bold mb-1">テナント管理</h1>
        <p class="text-body-2 text-medium-emphasis">現場ごとのテナントを管理・切り替えできます</p>
      </v-col>
      <v-col cols="12" md="6" class="d-flex align-center justify-end ga-3">
        <v-select
          v-model="selectedTenant"
          :items="tenants"
          item-title="tenantName"
          item-value="id"
          label="テナント切り替え"
          prepend-inner-icon="mdi-office-building"
          color="primary"
          style="max-width: 280px;"
          hide-details
        ></v-select>
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          class="action-btn"
          @click="openCreateDialog"
        >
          テナント作成
        </v-btn>
      </v-col>
    </v-row>

    <!-- Skeleton / Content -->
    <v-fade-transition mode="out-in">
      <div v-if="isLoading" key="skeleton">
        <v-card>
          <v-skeleton-loader type="table" />
        </v-card>
      </div>
      <div v-else key="content">
        <v-card>
          <v-data-table
            :headers="headers"
            :items="tenants"
            :items-per-page="10"
            :mobile-breakpoint="960"
            aria-label="テナント一覧"
          >
            <template v-slot:item.tenantName="{ item }">
              <div class="d-flex align-center ga-3 py-2">
                <v-avatar color="primary" size="36" variant="tonal">
                  <v-icon size="18">mdi-office-building</v-icon>
                </v-avatar>
                <span class="font-weight-medium">{{ item.tenantName }}</span>
              </div>
            </template>

            <template v-slot:item.status="{ item }">
              <v-chip
                :color="item.status === '有効' ? 'success' : 'error'"
                size="small"
                variant="tonal"
              >
                {{ item.status }}
              </v-chip>
            </template>

            <template v-slot:item.actions="{ item }">
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                color="primary"
                aria-label="編集"
                @click="editTenant(item)"
              ></v-btn>
            </template>
          </v-data-table>
        </v-card>
      </div>
    </v-fade-transition>

    <!-- Create Tenant Dialog -->
    <v-dialog v-model="isCreateDialogOpen" max-width="600" :fullscreen="$vuetify.display.smAndDown">
      <v-card rounded="lg" :border="false" class="dialog-card" aria-labelledby="tenant-create-title">
        <v-card-title id="tenant-create-title" class="text-h5 pa-6 pb-2 font-weight-bold">
          テナント作成
        </v-card-title>

        <v-card-text class="px-6">
          <v-form ref="createForm" aria-label="テナント作成フォーム">
            <v-text-field
              v-model="newTenant.tenantName"
              label="テナント名"
              :rules="[v => !!v || 'テナント名を入力してください']"
              required
              class="mb-2"
            ></v-text-field>

            <v-text-field
              v-model="newTenant.siteName"
              label="現場名"
              :rules="[v => !!v || '現場名を入力してください']"
              required
              class="mb-2"
            ></v-text-field>

            <v-textarea
              v-model="newTenant.description"
              label="説明"
              rows="3"
              class="mb-2"
            ></v-textarea>
          </v-form>
        </v-card-text>

        <v-card-actions class="pa-6 pt-2">
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="isCreateDialogOpen = false"
          >
            キャンセル
          </v-btn>
          <v-btn
            color="primary"
            variant="elevated"
            class="action-btn"
            @click="handleCreateTenant"
          >
            作成
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
      location="bottom end"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="close">閉じる</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useTenant } from '../composables/tenant/useTenant'

// --- state (composable) ---
const {
  headers,
  tenants,
  selectedTenant,
  isCreateDialogOpen,
  isLoading,
  newTenant,
  openCreateDialog,
  addTenant,
  editTenant,
  snackbar,
  close,
} = useTenant()

// --- state (template ref) ---
const createForm = ref(null)

// --- methods ---
const handleCreateTenant = async () => {
  const { valid } = await createForm.value.validate()
  if (valid) await addTenant()
}
</script>

<style scoped>
.action-btn {
  text-transform: none;
  font-weight: 600;
  letter-spacing: 0.25px;
  transition: all 0.2s ease;
}

.action-btn:hover {
  filter: brightness(0.9);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12);
}

.dialog-card {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.14), 0 0 2px rgba(0, 0, 0, 0.12) !important;
}
</style>
