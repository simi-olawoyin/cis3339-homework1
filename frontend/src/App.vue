<script setup>
import AppNav from './components/AppNav.vue';
import ToastHost from './components/ToastHost.vue';
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <AppNav />
  <main id="main" class="container" tabindex="-1">
    <RouterView />
  </main>
  <ToastHost />
</template>
