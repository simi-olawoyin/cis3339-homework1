<script setup>
import { ref } from 'vue';
import { useStudentStore } from '../stores/students';

const store = useStudentStore();
const query = ref('');

function search() {
  store.fetchStudents(query.value);
}

function clear() {
  query.value = '';
  store.fetchStudents('');
}
</script>

<template>
  <section class="card" aria-labelledby="search-heading">
    <h2 id="search-heading">Search for a student</h2>
    <form class="inline-form" role="search" @submit.prevent="search">
      <div class="field grow">
        <label for="student-search">Name or student ID</label>
        <input id="student-search" v-model="query" type="search" autocomplete="off" />
      </div>
      <button type="submit" class="btn primary" :disabled="store.loading">Search</button>
      <button type="button" class="btn" :disabled="store.loading" @click="clear">Show all</button>
    </form>
  </section>
</template>
