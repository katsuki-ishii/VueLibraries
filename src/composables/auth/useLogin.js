import { ref } from 'vue'
import { useRouter } from 'vue-router'

export function useLogin() {
  const router = useRouter()

  // State
  const email = ref('')
  const password = ref('')
  const shouldRememberMe = ref(false)
  const isPasswordVisible = ref(false)
  const loginForm = ref(null)
  const isLoading = ref(false)

  // Validation rules
  const emailRules = [
    v => !!v || 'メールアドレスを入力してください',
    v => /.+@.+\..+/.test(v) || 'メールアドレスの形式が正しくありません'
  ]

  const passwordRules = [
    v => !!v || 'パスワードを入力してください',
    v => v.length >= 6 || 'パスワードは6文字以上で入力してください'
  ]

  // Methods
  const handleLogin = async () => {
    isLoading.value = true
    try {
      const { valid } = await loginForm.value.validate()
      if (valid) {
        // ダミーログイン処理（どんな入力でもOK）
        localStorage.setItem('isLoggedIn', 'true')
        router.push('/dashboard')
      }
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    email,
    password,
    shouldRememberMe,
    isPasswordVisible,
    loginForm,
    isLoading,
    // Validation
    emailRules,
    passwordRules,
    // Methods
    handleLogin
  }
}
