<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">テナント管理</h1>
        <p class="page-subtitle">現場ごとのテナントを管理・切り替えできます</p>
      </div>
      <div class="header-actions">
        <Select
          v-model="selectedTenant"
          :options="tenants"
          optionLabel="tenantName"
          optionValue="id"
          placeholder="テナント切り替え"
          class="tenant-select"
        />
        <Button
          label="テナント作成"
          icon="pi pi-plus"
          @click="openCreateDialog"
        />
      </div>
    </div>

    <!-- Skeleton / Content -->
    <Transition name="fluent" mode="out-in">
      <div v-if="isLoading" key="skeleton">
        <Card>
          <template #content>
            <Skeleton width="100%" height="300px" />
          </template>
        </Card>
      </div>
      <div v-else key="content">
        <Card>
          <template #content>
            <DataTable
              :value="tenants"
              paginator
              :rows="10"
              :rowsPerPageOptions="[10, 25, 50]"
              :tableStyle="{ minWidth: '50rem' }"
            >
              <Column field="tenantName" header="テナント名" sortable>
                <template #body="{ data }">
                  <div class="tenant-name-cell">
                    <Avatar
                      icon="pi pi-building"
                      shape="circle"
                      class="tenant-avatar"
                    />
                    <span class="font-medium">{{ data.tenantName }}</span>
                  </div>
                </template>
              </Column>
              <Column field="siteName" header="現場名" sortable />
              <Column field="userCount" header="ユーザー数" sortable :style="{ textAlign: 'center' }" />
              <Column field="createdAt" header="作成日" sortable :style="{ textAlign: 'center' }" />
              <Column field="status" header="ステータス" sortable :style="{ textAlign: 'center' }">
                <template #body="{ data }">
                  <Tag
                    :value="data.status"
                    :severity="data.status === '有効' ? 'success' : 'danger'"
                  />
                </template>
              </Column>
              <Column header="操作" :style="{ textAlign: 'center', width: '80px' }">
                <template #body="{ data }">
                  <Button
                    icon="pi pi-pencil"
                    text
                    rounded
                    size="small"
                    @click="editTenant(data)"
                  />
                </template>
              </Column>
            </DataTable>
          </template>
        </Card>
      </div>
    </Transition>

    <!-- Create Tenant Dialog -->
    <Dialog
      v-model:visible="isCreateDialogOpen"
      header="テナント作成"
      :modal="true"
      :style="{ width: '600px' }"
      :breakpoints="{ '640px': '95vw' }"
    >
      <form @submit.prevent="handleCreateTenant" class="dialog-form">
        <div class="field">
          <label for="tenant-name">テナント名</label>
          <InputText
            id="tenant-name"
            v-model="newTenant.tenantName"
            class="w-full"
            required
          />
        </div>
        <div class="field">
          <label for="site-name">現場名</label>
          <InputText
            id="site-name"
            v-model="newTenant.siteName"
            class="w-full"
            required
          />
        </div>
        <div class="field">
          <label for="tenant-desc">説明</label>
          <Textarea
            id="tenant-desc"
            v-model="newTenant.description"
            rows="3"
            class="w-full"
          />
        </div>
      </form>
      <template #footer>
        <Button label="キャンセル" text @click="isCreateDialogOpen = false" />
        <Button label="作成" @click="handleCreateTenant" />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import Card from 'primevue/card'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Skeleton from 'primevue/skeleton'
import { useTenant } from '../composables/tenant/useTenant'

// --- state (composable) ---
const {
  tenants,
  selectedTenant,
  isCreateDialogOpen,
  isLoading,
  newTenant,
  openCreateDialog,
  addTenant,
  editTenant,
} = useTenant()

// --- methods ---
const handleCreateTenant = async () => {
  if (!newTenant.value.tenantName || !newTenant.value.siteName) return
  await addTenant()
}
</script>

<style scoped>
.page-container {
  padding: 24px;
  max-width: 1200px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 0.875rem;
  color: var(--p-text-muted-color);
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tenant-select {
  width: 240px;
}

.tenant-name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
}

.tenant-avatar {
  background: var(--p-primary-color) !important;
  color: white !important;
}

.font-medium {
  font-weight: 500;
}

.dialog-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 0.875rem;
  font-weight: 500;
}

/* ========================================
   Fluent Design Experience
   ======================================== */

/* A) Table row hover — Reveal effect */
:deep(.p-datatable-tbody > tr) {
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}
:deep(.p-datatable-tbody > tr:hover) {
  background: rgba(0, 0, 0, 0.02) !important;
  border-color: rgba(15, 108, 189, 0.15);
}

/* B) Table header — Surface Tint */
:deep(.p-datatable-thead > tr > th) {
  background: rgba(15, 108, 189, 0.03);
  border-bottom: 2px solid rgba(15, 108, 189, 0.1);
  font-weight: 600;
}

/* C) Dialog — Acrylic background */
:deep(.p-dialog-mask) {
  backdrop-filter: blur(8px);
  background: rgba(0, 0, 0, 0.3);
}
:deep(.p-dialog) {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

/* D) Input focus glow */
:deep(.p-inputtext:focus) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
  border-color: #0F6CBD;
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}
:deep(.p-select:focus), :deep(.p-select.p-focus) {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.3);
}

/* E) Button press — Motion */
:deep(.p-button:active) {
  transform: scale(0.98);
  transition: 0.1s cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* F) Status Tag — subtle glow */
:deep(.p-tag.p-tag-success:hover) {
  box-shadow: 0 0 6px rgba(14, 122, 13, 0.2);
}
:deep(.p-tag.p-tag-danger:hover) {
  box-shadow: 0 0 6px rgba(188, 47, 50, 0.2);
}

/* G) Dark mode support */
.dark-mode :deep(.p-datatable-tbody > tr:hover) {
  background: rgba(255, 255, 255, 0.04) !important;
}
.dark-mode :deep(.p-datatable-thead > tr > th) {
  background: rgba(255, 255, 255, 0.03);
}
.dark-mode :deep(.p-dialog-mask) {
  background: rgba(0, 0, 0, 0.5);
}
</style>
