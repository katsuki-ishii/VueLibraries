<template>
  <div class="page-container">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">ユーザー管理</h1>
        <p class="page-subtitle">テナント内のユーザーと権限を管理できます</p>
      </div>
      <div>
        <Button
          label="ユーザー招待"
          icon="pi pi-user-plus"
          @click="openInviteDialog"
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
              :value="users"
              paginator
              :rows="10"
              :rowsPerPageOptions="[10, 25, 50]"
              :tableStyle="{ minWidth: '50rem' }"
            >
              <Column field="name" header="ユーザー" sortable>
                <template #body="{ data }">
                  <div class="user-name-cell">
                    <Avatar
                      :label="data.name.charAt(0)"
                      shape="circle"
                      class="user-avatar"
                    />
                    <div>
                      <div class="user-name">{{ data.name }}</div>
                      <div class="user-email">{{ data.email }}</div>
                    </div>
                  </div>
                </template>
              </Column>
              <Column field="role" header="ロール" sortable :style="{ textAlign: 'center' }">
                <template #body="{ data }">
                  <Tag
                    :value="data.role"
                    :severity="data.role === '管理者' ? 'info' : 'secondary'"
                    :icon="data.role === '管理者' ? 'pi pi-shield' : 'pi pi-user'"
                  />
                </template>
              </Column>
              <Column field="lastLogin" header="最終ログイン" sortable :style="{ textAlign: 'center' }">
                <template #body="{ data }">
                  <span class="text-muted">{{ formatLastLogin(data.lastLogin) }}</span>
                </template>
              </Column>
              <Column header="操作" :style="{ textAlign: 'center', width: '80px' }">
                <template #body="{ data }">
                  <Button
                    icon="pi pi-trash"
                    text
                    rounded
                    size="small"
                    severity="danger"
                    @click="deleteUser(data)"
                  />
                </template>
              </Column>
            </DataTable>
          </template>
        </Card>
      </div>
    </Transition>

    <!-- Invite User Dialog -->
    <Dialog
      v-model:visible="isInviteDialogOpen"
      header="ユーザー招待"
      :modal="true"
      :style="{ width: '500px' }"
      :breakpoints="{ '640px': '95vw' }"
    >
      <form @submit.prevent="handleInviteUser" class="dialog-form">
        <div class="field">
          <label for="invite-email">メールアドレス</label>
          <div class="p-inputgroup">
            <span class="p-inputgroup-addon">
              <i class="pi pi-envelope" />
            </span>
            <InputText
              id="invite-email"
              v-model="newUser.email"
              type="email"
              required
            />
          </div>
        </div>
        <div class="field">
          <label for="invite-role">ロール</label>
          <Select
            id="invite-role"
            v-model="newUser.role"
            :options="roleOptions"
            placeholder="ロールを選択"
            class="w-full"
          />
        </div>
        <div class="field">
          <label for="invite-name">ユーザー名</label>
          <div class="p-inputgroup">
            <span class="p-inputgroup-addon">
              <i class="pi pi-user" />
            </span>
            <InputText
              id="invite-name"
              v-model="newUser.name"
              required
            />
          </div>
        </div>
      </form>
      <template #footer>
        <Button label="キャンセル" text @click="isInviteDialogOpen = false" />
        <Button label="招待を送信" @click="handleInviteUser" />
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
import Select from 'primevue/select'
import Skeleton from 'primevue/skeleton'
import { useUser } from '../composables/user/useUser'

// --- state (composable) ---
const {
  roleOptions,
  users,
  isInviteDialogOpen,
  isLoading,
  newUser,
  formatLastLogin,
  openInviteDialog,
  addUser,
  deleteUser,
} = useUser()

// --- methods ---
const handleInviteUser = async () => {
  if (!newUser.value.email || !newUser.value.role || !newUser.value.name) return
  await addUser()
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

.user-name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
}

.user-avatar {
  background: var(--p-primary-color) !important;
  color: white !important;
}

.user-name {
  font-size: 0.875rem;
  font-weight: 500;
}

.user-email {
  font-size: 0.75rem;
  color: var(--p-text-muted-color);
}

.text-muted {
  font-size: 0.875rem;
  color: var(--p-text-muted-color);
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
