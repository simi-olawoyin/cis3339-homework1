import { ref } from 'vue';
import { defineStore } from 'pinia';
import { request } from '../api/http';
import { useNotificationStore } from './notifications';
import { useEnrollmentStore } from './enrollments';

export const useStudentStore = defineStore('students', () => {
  const students = ref([]);
  const loading = ref(false);
  const loaded = ref(false);
  const lastSearch = ref('');
  const notify = useNotificationStore();

  async function fetchStudents(search = '') {
    loading.value = true;
    lastSearch.value = search.trim();
    try {
      const query = lastSearch.value ? `?search=${encodeURIComponent(lastSearch.value)}` : '';
      students.value = await request(`/students${query}`);
      loaded.value = true;
    } catch (e) {
      notify.error(e.message);
    } finally {
      loading.value = false;
    }
  }

  // Returns true on success so the form knows whether to reset.
  async function addStudent(payload) {
    try {
      const student = await request('/students', { method: 'POST', body: payload });
      notify.success(`Student "${student.name}" added.`);
      await fetchStudents(lastSearch.value);
      return true;
    } catch (e) {
      notify.error(e.message);
      return false;
    }
  }

  async function deleteStudent(student) {
    try {
      const result = await request(`/students/${student._id}`, { method: 'DELETE' });
      notify.success(
        `Student "${student.name}" deleted (${result.enrollmentsRemoved} enrollment(s) removed).`
      );
      students.value = students.value.filter((s) => s._id !== student._id);
      useEnrollmentStore().clearRoster();
    } catch (e) {
      notify.error(e.message);
    }
  }

  return { students, loading, loaded, lastSearch, fetchStudents, addStudent, deleteStudent };
});
