<script setup>
import { ref, computed } from 'vue';
import { useStudentStore } from '../stores/students';
import { useCourseStore } from '../stores/courses';
import { useEnrollmentStore } from '../stores/enrollments';

const students = useStudentStore();
const courses = useCourseStore();
const enrollments = useEnrollmentStore();

const studentId = ref('');
const courseId = ref('');
const submitted = ref(false);

const studentError = computed(() => (submitted.value && !studentId.value ? 'Select a student.' : ''));
const courseError = computed(() => (submitted.value && !courseId.value ? 'Select a course.' : ''));
const loading = computed(() => (students.loading && !students.loaded) || (courses.loading && !courses.loaded));
const missingData = computed(
  () => students.loaded && courses.loaded && (!students.students.length || !courses.courses.length)
);

async function submit() {
  submitted.value = true;
  if (!studentId.value || !courseId.value) return;
  const ok = await enrollments.enroll(studentId.value, courseId.value);
  if (ok) {
    studentId.value = '';
    courseId.value = '';
    submitted.value = false;
  }
}
</script>

<template>
  <section class="card" aria-labelledby="enroll-heading">
    <h2 id="enroll-heading">Enroll a student</h2>
    <p v-if="loading" class="state-message" role="status">Loading students and courses…</p>
    <p v-else-if="missingData" class="state-message">
      Add at least one student and one course before creating an enrollment.
    </p>
    <form v-else novalidate @submit.prevent="submit">
      <div class="form-grid">
        <div class="field">
          <label for="enroll-student">Student</label>
          <select
            id="enroll-student"
            v-model="studentId"
            required
            :aria-invalid="!!studentError"
            aria-describedby="enroll-student-err"
          >
            <option value="" disabled>Select a student…</option>
            <option v-for="s in students.students" :key="s._id" :value="s._id">
              {{ s.name }} ({{ s.studentId }})
            </option>
          </select>
          <p id="enroll-student-err" class="field-error">{{ studentError }}</p>
        </div>
        <div class="field">
          <label for="enroll-course">Course</label>
          <select
            id="enroll-course"
            v-model="courseId"
            required
            :aria-invalid="!!courseError"
            aria-describedby="enroll-course-err"
          >
            <option value="" disabled>Select a course…</option>
            <option v-for="c in courses.courses" :key="c._id" :value="c._id">
              {{ c.courseId }} – {{ c.name }}
            </option>
          </select>
          <p id="enroll-course-err" class="field-error">{{ courseError }}</p>
        </div>
      </div>
      <button type="submit" class="btn primary" :disabled="enrollments.enrolling">
        {{ enrollments.enrolling ? 'Enrolling…' : 'Enroll' }}
      </button>
    </form>
  </section>
</template>
