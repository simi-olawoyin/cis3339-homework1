import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useNotificationStore = defineStore('notifications', () => {
  const items = ref([]);
  let nextId = 1;

  function dismiss(id) {
    items.value = items.value.filter((n) => n.id !== id);
  }

  function push(type, text, timeout = 5000) {
    const id = nextId++;
    items.value.push({ id, type, text });
    if (timeout) setTimeout(() => dismiss(id), timeout);
  }

  const success = (text) => push('success', text);
  const error = (text) => push('error', text, 8000);

  return { items, dismiss, success, error };
});
