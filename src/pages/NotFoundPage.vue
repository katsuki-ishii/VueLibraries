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
</style>
