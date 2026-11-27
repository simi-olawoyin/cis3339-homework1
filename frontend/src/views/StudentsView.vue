<script setup>
import { onMounted } from 'vue';
import { useStudentStore } from '../stores/students';
import StudentSearch from '../components/StudentSearch.vue';
import StudentForm from '../components/StudentForm.vue';
import StudentTable from '../components/StudentTable.vue';

const store = useStudentStore();

onMounted(() => store.fetchStudents(store.lastSearch));
</script>

<template>
  <h1>Students</h1>
  <StudentSearch />
  <StudentForm />
  <StudentTable />
</template>
