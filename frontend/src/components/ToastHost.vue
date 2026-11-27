<script setup>
import { useNotificationStore } from '../stores/notifications';

const notifications = useNotificationStore();
</script>

<template>
  <div class="toast-host" aria-live="polite" aria-atomic="false">
    <div
      v-for="item in notifications.items"
      :key="item.id"
      class="toast"
      :class="item.type"
      :role="item.type === 'error' ? 'alert' : 'status'"
    >
      <span>{{ item.text }}</span>
      <button type="button" class="toast-close" aria-label="Dismiss message" @click="notifications.dismiss(item.id)">
        &times;
      </button>
    </div>
  </div>
</template>
