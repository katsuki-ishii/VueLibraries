<template>
  <v-container fluid class="fill-height">
    <v-row align="center" justify="center">
      <v-col cols="12" class="text-center">
        <h1 class="error-code mb-4">404</h1>
        <p class="error-message text-h5 mb-8">
          ページが見つかりません
        </p>
        <v-btn
          to="/dashboard"
          color="primary"
          size="large"
          variant="tonal"
          prepend-icon="mdi-home"
        >
          ダッシュボードに戻る
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
</script>

<style scoped>
.error-code {
  font-size: 8rem;
  font-weight: 700;
  line-height: 1;
  color: rgb(var(--v-theme-primary));
  opacity: 0.8;
}

.error-message {
  color: rgb(var(--v-theme-on-background));
  opacity: 0.7;
}
</style>
