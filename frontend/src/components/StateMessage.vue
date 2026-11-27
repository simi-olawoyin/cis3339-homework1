<script setup>
defineProps({
  loading: { type: Boolean, default: false },
  empty: { type: Boolean, default: false },
  loadingText: { type: String, default: 'Loading…' },
  emptyText: { type: String, default: 'Nothing to show yet.' },
});
</script>

<template>
  <p v-if="loading" class="state-message" role="status">{{ loadingText }}</p>
  <p v-else-if="empty" class="state-message">{{ emptyText }}</p>
  <slot v-else />
</template>
