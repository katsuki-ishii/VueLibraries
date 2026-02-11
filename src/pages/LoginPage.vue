<template>
  <div class="login-container">
    <Card class="login-card">
      <template #title>
        <div class="login-title">ログイン</div>
      </template>
      <template #content>
        <form @submit.prevent="handleLogin">
          <div class="field">
            <FloatLabel>
              <InputText
                id="email"
                v-model="email"
                type="email"
                class="w-full"
                :invalid="submitted && !isEmailValid"
              />
              <label for="email">メールアドレス</label>
            </FloatLabel>
            <small v-if="submitted && !isEmailValid" class="field-error">
              {{ emailErrorMessage }}
            </small>
          </div>

          <div class="field">
            <FloatLabel>
              <Password
                id="password"
                v-model="password"
                :feedback="false"
                toggleMask
                class="w-full"
                inputClass="w-full"
                :invalid="submitted && !isPasswordValid"
              />
              <label for="password">パスワード</label>
            </FloatLabel>
            <small v-if="submitted && !isPasswordValid" class="field-error">
              {{ passwordErrorMessage }}
            </small>
          </div>

          <div class="field-checkbox">
            <Checkbox
              v-model="shouldRememberMe"
              inputId="remember"
              :binary="true"
            />
            <label for="remember">ログイン状態を保持</label>
          </div>

          <Button
            type="submit"
            label="ログイン"
            class="login-btn w-full"
            :loading="isLoading"
          />
        </form>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import FloatLabel from 'primevue/floatlabel'
import Checkbox from 'primevue/checkbox'
import Button from 'primevue/button'
import { useLogin } from '../composables/auth/useLogin'

const {
  email,
  password,
  shouldRememberMe,
  loginForm,
  emailRules,
  passwordRules,
  isLoading,
  handleLogin: composableLogin,
} = useLogin()

const submitted = ref(false)

// Validation helpers
const isEmailValid = computed(() => emailRules.every(rule => rule(email.value) === true))
const isPasswordValid = computed(() => passwordRules.every(rule => rule(password.value) === true))

const emailErrorMessage = computed(() => {
  for (const rule of emailRules) {
    const result = rule(email.value)
    if (result !== true) return result
  }
  return ''
})

const passwordErrorMessage = computed(() => {
  for (const rule of passwordRules) {
    const result = rule(password.value)
    if (result !== true) return result
  }
  return ''
})

// Provide a validate-compatible interface for the composable
loginForm.value = {
  validate: async () => {
    submitted.value = true
    return { valid: isEmailValid.value && isPasswordValid.value }
  },
}

function handleLogin() {
  submitted.value = true
  composableLogin()
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--p-surface-50, #FAFAFA);
  padding: 24px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  box-shadow: var(--fluent-shadow4);
}

.login-title {
  text-align: center;
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.field {
  margin-bottom: 24px;
}

.field-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}

.field-checkbox label {
  font-size: 0.875rem;
  cursor: pointer;
}

.field-error {
  color: #BC2F32;
  font-size: 0.75rem;
  margin-top: 4px;
  display: block;
}

.login-btn {
  font-weight: 600;
  letter-spacing: 0.5px;
}

.w-full {
  width: 100%;
}
</style>
