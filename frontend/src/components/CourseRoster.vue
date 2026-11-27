<script setup>
import { computed } from 'vue';
import { useCourseStore } from '../stores/courses';
import { useEnrollmentStore } from '../stores/enrollments';
import StateMessage from './StateMessage.vue';

const courses = useCourseStore();
const enrollments = useEnrollmentStore();

const selected = computed({
  get: () => enrollments.rosterCourseId,
  set: (value) => enrollments.fetchRoster(value),
});

function unenroll(row) {
  if (window.confirm(`Remove ${row.name} from this course?`)) {
    enrollments.unenroll(row.enrollmentId, row.name);
  }
}
</script>

<template>
  <section class="card" aria-labelledby="roster-heading">
    <h2 id="roster-heading">Course roster</h2>
    <div class="field">
      <label for="roster-course">Course</label>
      <select id="roster-course" v-model="selected">
        <option value="">Select a course to list its students…</option>
        <option v-for="c in courses.courses" :key="c._id" :value="c._id">
          {{ c.courseId }} – {{ c.name }}
        </option>
      </select>
    </div>

    <p v-if="!enrollments.rosterCourseId" class="state-message">Choose a course to see who is enrolled.</p>
    <StateMessage
      v-else
      :loading="enrollments.rosterLoading"
      :empty="enrollments.roster.length === 0"
      loading-text="Loading roster…"
      empty-text="No students are enrolled in this course."
    >
      <div class="table-wrap" tabindex="0" role="region" aria-label="Enrolled students table">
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
            <tr v-for="row in enrollments.roster" :key="row.enrollmentId">
              <td>{{ row.name }}</td>
              <td>{{ row.studentId }}</td>
              <td>{{ row.phone }}</td>
              <td>{{ row.zip }}</td>
              <td class="actions">
                <button type="button" class="btn danger small" @click="unenroll(row)">
                  Remove<span class="sr-only"> {{ row.name }}</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </StateMessage>
  </section>
</template>
