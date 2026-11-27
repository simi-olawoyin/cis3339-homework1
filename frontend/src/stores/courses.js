import { ref } from 'vue';
import { defineStore } from 'pinia';
import { request } from '../api/http';
import { useNotificationStore } from './notifications';
import { useEnrollmentStore } from './enrollments';

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([]);
  const loading = ref(false);
  const loaded = ref(false);
  const notify = useNotificationStore();

  async function fetchCourses() {
    loading.value = true;
    try {
      courses.value = await request('/courses');
      loaded.value = true;
    } catch (e) {
      notify.error(e.message);
    } finally {
      loading.value = false;
    }
  }

  async function addCourse(payload) {
    try {
      const course = await request('/courses', { method: 'POST', body: payload });
      notify.success(`Course "${course.courseId}" added.`);
      await fetchCourses();
      return true;
    } catch (e) {
      notify.error(e.message);
      return false;
    }
  }

  async function deleteCourse(course) {
    try {
      const result = await request(`/courses/${course._id}`, { method: 'DELETE' });
      notify.success(
        `Course "${course.courseId}" deleted (${result.enrollmentsRemoved} enrollment(s) removed).`
      );
      courses.value = courses.value.filter((c) => c._id !== course._id);
      useEnrollmentStore().clearRoster();
    } catch (e) {
      notify.error(e.message);
    }
  }

  return { courses, loading, loaded, fetchCourses, addCourse, deleteCourse };
});
