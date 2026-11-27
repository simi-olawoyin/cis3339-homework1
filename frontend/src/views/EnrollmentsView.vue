<script setup>
import { onMounted } from 'vue';
import { useStudentStore } from '../stores/students';
import { useCourseStore } from '../stores/courses';
import { useEnrollmentStore } from '../stores/enrollments';
import EnrollmentForm from '../components/EnrollmentForm.vue';
import CourseRoster from '../components/CourseRoster.vue';

const students = useStudentStore();
const courses = useCourseStore();
const enrollments = useEnrollmentStore();

onMounted(async () => {
  // Always load the full lists (the student store may hold filtered search results).
  await Promise.all([students.fetchStudents(''), courses.fetchCourses()]);
  if (enrollments.rosterCourseId) enrollments.fetchRoster(enrollments.rosterCourseId);
});
</script>

<template>
  <h1>Enrollments</h1>
  <EnrollmentForm />
  <CourseRoster />
</template>
