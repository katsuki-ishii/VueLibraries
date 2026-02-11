import { ref } from 'vue'

let typingInterval = null

export function useTypingAnimation() {
  // state
  const isAnimating = ref(false)
  const typingDisplayText = ref('')
  const isReferencesVisible = ref(true)

  // methods
  function stopTypingAnimation() {
    if (typingInterval) {
      clearInterval(typingInterval)
      typingInterval = null
    }
    isAnimating.value = false
    isReferencesVisible.value = true
  }

  function startTypingAnimation(fullText, { onProgress, onComplete } = {}) {
    isAnimating.value = true
    typingDisplayText.value = ''
    isReferencesVisible.value = false
    let charIndex = 0

    typingInterval = setInterval(() => {
      if (charIndex < fullText.length) {
        typingDisplayText.value = fullText.substring(0, charIndex + 1)
        charIndex++
        if (charIndex % 4 === 0 && onProgress) {
          onProgress()
        }
      } else {
        clearInterval(typingInterval)
        typingInterval = null
        isAnimating.value = false
        setTimeout(() => {
          isReferencesVisible.value = true
          if (onComplete) {
            onComplete()
          }
        }, 300)
      }
    }, 50)
  }

  return {
    isAnimating,
    typingDisplayText,
    isReferencesVisible,
    stopTypingAnimation,
    startTypingAnimation,
  }
}
