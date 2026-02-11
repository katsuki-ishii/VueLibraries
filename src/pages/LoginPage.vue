<template>
  <v-container fluid class="fill-height login-container">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="pa-8 login-card">
          <v-card-title class="text-h4 text-center mb-6 font-weight-bold">
            ログイン
          </v-card-title>

          <v-form ref="loginForm" aria-label="ログインフォーム" @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              label="メールアドレス"
              type="email"
              prepend-inner-icon="mdi-email"
              :rules="emailRules"
              required
              class="mb-3"
            ></v-text-field>

            <v-text-field
              v-model="password"
              label="パスワード"
              :type="isPasswordVisible ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="isPasswordVisible ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="isPasswordVisible = !isPasswordVisible"
              :rules="passwordRules"
              required
              class="mb-3"
            ></v-text-field>

            <v-checkbox
              v-model="shouldRememberMe"
              label="ログイン状態を保持"
              color="primary"
              hide-details
              class="mb-6"
            ></v-checkbox>

            <v-btn
              type="submit"
              size="large"
              block
              class="login-btn mt-2"
            >
              ログイン
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
// Import
import { useLogin } from '../composables/auth/useLogin'

// Composables
const {
  email,
  password,
  shouldRememberMe,
  isPasswordVisible,
  loginForm,
  emailRules,
  passwordRules,
  handleLogin
} = useLogin()
</script>

<style scoped>
.login-container {
  background-color: rgb(var(--v-theme-background));
  min-height: 100vh;
}

.login-card {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.login-btn {
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)), rgb(var(--v-theme-secondary))) !important;
  color: white !important;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0.5px;
  transition: all 0.2s ease;
}

.login-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(var(--v-theme-primary), 0.3);
}
</style>
