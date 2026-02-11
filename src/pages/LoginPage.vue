<template>
  <div class="login-container">
    <Card class="login-card" :class="{ 'login-card-visible': cardVisible }">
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
import { ref, computed, onMounted } from 'vue'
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

// Motion: card entrance animation
const cardVisible = ref(false)
onMounted(() => {
  requestAnimationFrame(() => {
    cardVisible.value = true
  })
})
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  background-color: #f0f4f8;
  background-image:
    radial-gradient(circle at 20% 30%, rgba(124, 58, 237, 0.15), transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.1), transparent 50%),
    radial-gradient(circle at 50% 90%, rgba(124, 58, 237, 0.08), transparent 40%);
}

.dark-mode .login-container {
  background-color: #1a1a2e;
  background-image:
    radial-gradient(circle at 20% 30%, rgba(124, 58, 237, 0.2), transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.12), transparent 50%),
    radial-gradient(circle at 50% 90%, rgba(124, 58, 237, 0.1), transparent 40%);
}

.login-card {
  width: 100%;
  max-width: 420px;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.72) !important;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: var(--fluent-shadow16);
  border-radius: 12px;
  /* Motion: entrance animation */
  opacity: 0;
  transform: translateY(20px);
  transition: opacity var(--fluent-slow), transform var(--fluent-slow);
}

.login-card-visible {
  opacity: 1;
  transform: translateY(0);
}

.dark-mode .login-card {
  background: rgba(40, 40, 40, 0.72) !important;
  border-color: rgba(255, 255, 255, 0.1);
}

.login-title {
  text-align: center;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 8px;
}

.field {
  margin-bottom: 24px;
}

/* Focus ring for input fields */
.field :deep(input:focus) {
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.3);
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
  transition: transform var(--fluent-fast);
}

.login-btn:active {
  transform: scale(0.98);
}

.w-full {
  width: 100%;
}
</style>
