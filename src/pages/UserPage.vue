<template>
  <v-container fluid class="pa-6">
    <!-- Page Header -->
    <v-row class="mb-6" align="center">
      <v-col cols="12" md="6">
        <h1 class="text-h4 font-weight-bold mb-1">ユーザー管理</h1>
        <p class="text-body-2 text-medium-emphasis">テナント内のユーザーと権限を管理できます</p>
      </v-col>
      <v-col cols="12" md="6" class="text-right">
        <v-btn
          color="primary"
          prepend-icon="mdi-account-plus"
          class="action-btn"
          @click="openInviteDialog"
        >
          ユーザー招待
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
            :items="users"
            :items-per-page="10"
            :mobile-breakpoint="960"
            aria-label="ユーザー一覧"
          >
            <template v-slot:item.name="{ item }">
              <div class="d-flex align-center ga-3 py-2">
                <v-avatar color="primary" size="36" variant="tonal">
                  <span class="text-body-2 font-weight-bold">{{ item.name.charAt(0) }}</span>
                </v-avatar>
                <div>
                  <div class="font-weight-medium text-body-2">{{ item.name }}</div>
                  <div class="text-caption text-medium-emphasis">{{ item.email }}</div>
                </div>
              </div>
            </template>

            <template v-slot:item.role="{ item }">
              <v-chip
                :color="item.role === '管理者' ? 'primary' : 'default'"
                size="small"
                variant="tonal"
              >
                <v-icon start size="14">{{ item.role === '管理者' ? 'mdi-shield-account' : 'mdi-account' }}</v-icon>
                {{ item.role }}
              </v-chip>
            </template>

            <template v-slot:item.lastLogin="{ item }">
              <span class="text-body-2 text-medium-emphasis">{{ formatLastLogin(item.lastLogin) }}</span>
            </template>

            <template v-slot:item.actions="{ item }">
              <v-btn
                icon="mdi-delete"
                size="small"
                variant="text"
                color="error"
                aria-label="削除"
                @click="deleteUser(item)"
              ></v-btn>
            </template>
          </v-data-table>
        </v-card>
      </div>
    </v-fade-transition>

    <!-- Invite User Dialog -->
    <v-dialog v-model="isInviteDialogOpen" max-width="500" :fullscreen="$vuetify.display.smAndDown">
      <v-card rounded="lg" :border="false" class="dialog-card" aria-labelledby="user-invite-title">
        <v-card-title id="user-invite-title" class="text-h5 pa-6 pb-2 font-weight-bold">
          ユーザー招待
        </v-card-title>

        <v-card-text class="px-6">
          <v-form ref="inviteForm" aria-label="ユーザー招待フォーム">
            <v-text-field
              v-model="newUser.email"
              label="メールアドレス"
              type="email"
              :rules="emailRules"
              required
              prepend-inner-icon="mdi-email"
              class="mb-2"
            ></v-text-field>

            <v-select
              v-model="newUser.role"
              :items="roleOptions"
              label="ロール"
              :rules="[v => !!v || 'ロールを選択してください']"
              required
              prepend-inner-icon="mdi-shield-account"
              class="mb-2"
            ></v-select>

            <v-text-field
              v-model="newUser.name"
              label="ユーザー名"
              :rules="[v => !!v || 'ユーザー名を入力してください']"
              required
              prepend-inner-icon="mdi-account"
              class="mb-2"
            ></v-text-field>
          </v-form>
        </v-card-text>

        <v-card-actions class="pa-6 pt-2">
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="isInviteDialogOpen = false"
          >
            キャンセル
          </v-btn>
          <v-btn
            color="primary"
            variant="elevated"
            class="action-btn"
            @click="handleInviteUser"
          >
            招待を送信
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
import { useUser } from '../composables/user/useUser'

// --- state (composable) ---
const {
  headers,
  roleOptions,
  emailRules,
  users,
  isInviteDialogOpen,
  isLoading,
  newUser,
  formatLastLogin,
  openInviteDialog,
  addUser,
  deleteUser,
  snackbar,
  close,
} = useUser()

// --- state (template ref) ---
const inviteForm = ref(null)

// --- methods ---
const handleInviteUser = async () => {
  const { valid } = await inviteForm.value.validate()
  if (valid) await addUser()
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
