<script setup>
import { computed } from 'vue';
import { useStudentStore } from '../stores/students';
import StateMessage from './StateMessage.vue';

const store = useStudentStore();

const emptyText = computed(() =>
  store.lastSearch ? `No students match "${store.lastSearch}".` : 'No students have been added yet.'
);

function remove(student) {
  if (window.confirm(`Delete student ${student.name}? Their enrollments will also be removed.`)) {
    store.deleteStudent(student);
  }
}
</script>

<template>
  <section class="card" aria-labelledby="students-heading">
    <h2 id="students-heading">
      {{ store.lastSearch ? 'Search results' : 'All students' }}
      <span v-if="store.loaded" class="count">({{ store.students.length }})</span>
    </h2>
    <StateMessage
      :loading="store.loading && !store.loaded"
      :empty="store.loaded && store.students.length === 0"
      loading-text="Loading students…"
      :empty-text="emptyText"
    >
      <div class="table-wrap" tabindex="0" role="region" aria-label="Students table">
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">ID</th>
              <th scope="col">Phone</th>
              <th scope="col">ZIP</th>
              <th scope="col"><span class="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in store.students" :key="student._id">
              <td>{{ student.name }}</td>
              <td>{{ student.studentId }}</td>
              <td>{{ student.phone }}</td>
              <td>{{ student.zip }}</td>
              <td class="actions">
                <button type="button" class="btn danger small" @click="remove(student)">
                  Delete<span class="sr-only"> {{ student.name }}</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </StateMessage>
  </section>
</template>
