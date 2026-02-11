import { reactive } from 'vue'

/**
 * useSnackbar - グローバルトースト通知用composable
 *
 * 全画面で共有される単一のsnackbar状態を管理する。
 * シングルトンパターンを採用し、どのコンポーネントから呼んでも同じ状態を参照。
 *
 * @example
 * // テンプレート側:
 * <v-snackbar
 *   v-model="snackbar.show"
 *   :color="snackbar.color"
 *   :timeout="snackbar.timeout"
 * >
 *   {{ snackbar.message }}
 *   <template v-slot:actions>
 *     <v-btn color="white" variant="text" @click="close">
 *       閉じる
 *     </v-btn>
 *   </template>
 * </v-snackbar>
 *
 * // スクリプト側:
 * import { useSnackbar } from '@/composables/shared/useSnackbar'
 *
 * const { snackbar, showSuccess, showError, showWarning, showInfo } = useSnackbar()
 *
 * // 使用例
 * showSuccess('データを登録しました')
 * showError('エラーが発生しました')
 * showWarning('処理に時間がかかっています')
 * showInfo('新しい通知があります')
 */

// グローバル共有状態（シングルトン）
const snackbar = reactive({
  show: false,
  message: '',
  color: 'info',
  timeout: 3000,
})

export function useSnackbar() {
  /**
   * 成功メッセージを表示
   * @param {string} message - 表示するメッセージ
   */
  function showSuccess(message) {
    snackbar.show = true
    snackbar.message = message
    snackbar.color = 'success'
    snackbar.timeout = 3000
  }

  /**
   * エラーメッセージを表示
   * @param {string} message - 表示するメッセージ
   */
  function showError(message) {
    snackbar.show = true
    snackbar.message = message
    snackbar.color = 'error'
    snackbar.timeout = 5000
  }

  /**
   * 警告メッセージを表示
   * @param {string} message - 表示するメッセージ
   */
  function showWarning(message) {
    snackbar.show = true
    snackbar.message = message
    snackbar.color = 'warning'
    snackbar.timeout = 4000
  }

  /**
   * 情報メッセージを表示
   * @param {string} message - 表示するメッセージ
   */
  function showInfo(message) {
    snackbar.show = true
    snackbar.message = message
    snackbar.color = 'secondary'
    snackbar.timeout = 3000
  }

  /**
   * スナックバーを閉じる
   */
  function close() {
    snackbar.show = false
  }

  return {
    snackbar,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    close,
  }
}
