<template>
  <div class="not-found-page">
    <h1 class="error-code">404</h1>
    <p class="error-message">ページが見つかりません</p>
    <Button
      label="ダッシュボードに戻る"
      icon="pi pi-home"
      severity="secondary"
      size="large"
      @click="$router.push('/dashboard')"
    />
  </div>
</template>

<script setup>
import Button from 'primevue/button'
</script>

<style scoped>
.not-found-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 120px);
  text-align: center;
  padding: 24px;
  animation: pageFadeIn 0.35s cubic-bezier(0.1, 0.9, 0.2, 1);
}

@keyframes pageFadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.error-code {
  font-size: 8rem;
  font-weight: 700;
  line-height: 1;
  color: var(--p-primary-color, #0F6CBD);
  opacity: 0.8;
  margin: 0 0 16px;
}

.error-message {
  font-size: 1.25rem;
  color: var(--p-surface-600);
  opacity: 0.7;
  margin: 0 0 32px;
}

/* Home button hover */
:deep(.p-button:hover) {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s cubic-bezier(0.1, 0.9, 0.2, 1);
}
</style>
