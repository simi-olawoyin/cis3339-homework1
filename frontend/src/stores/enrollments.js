import { ref } from 'vue';
import { defineStore } from 'pinia';
import { request } from '../api/http';
import { useNotificationStore } from './notifications';

export const useEnrollmentStore = defineStore('enrollments', () => {
  const rosterCourseId = ref('');
  const roster = ref([]);
  const rosterLoading = ref(false);
  const enrolling = ref(false);
  const notify = useNotificationStore();

  function clearRoster() {
    rosterCourseId.value = '';
    roster.value = [];
  }

  async function fetchRoster(courseId) {
    rosterCourseId.value = courseId;
    if (!courseId) {
      roster.value = [];
      return;
    }
    rosterLoading.value = true;
    try {
      const data = await request(`/courses/${courseId}/students`);
      // Ignore stale responses if the user switched courses meanwhile.
      if (rosterCourseId.value === courseId) roster.value = data.students;
    } catch (e) {
      roster.value = [];
      notify.error(e.message);
    } finally {
      rosterLoading.value = false;
    }
  }

  async function enroll(studentId, courseId) {
    enrolling.value = true;
    try {
      const result = await request('/enrollments', { method: 'POST', body: { studentId, courseId } });
      notify.success(`${result.student.name} enrolled in ${result.course.courseId}.`);
      if (rosterCourseId.value === courseId) await fetchRoster(courseId);
      return true;
    } catch (e) {
      notify.error(e.message);
      return false;
    } finally {
      enrolling.value = false;
    }
  }

  async function unenroll(enrollmentId, name) {
    try {
      await request(`/enrollments/${enrollmentId}`, { method: 'DELETE' });
      notify.success(`${name} removed from the course.`);
      roster.value = roster.value.filter((s) => s.enrollmentId !== enrollmentId);
    } catch (e) {
      notify.error(e.message);
    }
  }

  return { rosterCourseId, roster, rosterLoading, enrolling, clearRoster, fetchRoster, enroll, unenroll };
});
