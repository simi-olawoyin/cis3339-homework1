<script setup>
import { useCourseStore } from '../stores/courses';
import StateMessage from './StateMessage.vue';

const store = useCourseStore();

function remove(course) {
  if (window.confirm(`Delete course ${course.courseId}? Its enrollments will also be removed.`)) {
    store.deleteCourse(course);
  }
}
</script>

<template>
  <section class="card" aria-labelledby="courses-heading">
    <h2 id="courses-heading">
      All courses <span v-if="store.loaded" class="count">({{ store.courses.length }})</span>
    </h2>
    <StateMessage
      :loading="store.loading && !store.loaded"
      :empty="store.loaded && store.courses.length === 0"
      loading-text="Loading courses…"
      empty-text="No courses have been added yet."
    >
      <div class="table-wrap" tabindex="0" role="region" aria-label="Courses table">
        <table>
          <thead>
            <tr>
              <th scope="col">Course ID</th>
              <th scope="col">Name</th>
              <th scope="col"><span class="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in store.courses" :key="course._id">
              <td>{{ course.courseId }}</td>
              <td>{{ course.name }}</td>
              <td class="actions">
                <button type="button" class="btn danger small" @click="remove(course)">
                  Delete<span class="sr-only"> {{ course.courseId }}</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </StateMessage>
  </section>
</template>
