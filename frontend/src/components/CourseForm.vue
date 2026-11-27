<script setup>
import { reactive, ref } from 'vue';
import { useCourseStore } from '../stores/courses';

const store = useCourseStore();

const form = reactive({ courseId: '', name: '' });
const errors = reactive({ courseId: '', name: '' });
const submitting = ref(false);

function validate() {
  errors.courseId = form.courseId.trim() ? '' : 'Course ID is required.';
  errors.name = form.name.trim() ? '' : 'Course name is required.';
  return !errors.courseId && !errors.name;
}

async function submit() {
  if (!validate()) return;
  submitting.value = true;
  const ok = await store.addCourse({ courseId: form.courseId.trim(), name: form.name.trim() });
  submitting.value = false;
  if (ok) {
    Object.assign(form, { courseId: '', name: '' });
    Object.assign(errors, { courseId: '', name: '' });
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-course-heading">
    <h2 id="add-course-heading">Add a course</h2>
    <form novalidate @submit.prevent="submit">
      <div class="form-grid">
        <div class="field">
          <label for="course-id">Course ID</label>
          <input
            id="course-id"
            v-model="form.courseId"
            type="text"
            placeholder="CIS 3339"
            autocomplete="off"
            required
            :aria-invalid="!!errors.courseId"
            aria-describedby="course-id-err"
          />
          <p id="course-id-err" class="field-error">{{ errors.courseId }}</p>
        </div>
        <div class="field">
          <label for="course-name">Course name</label>
          <input
            id="course-name"
            v-model="form.name"
            type="text"
            autocomplete="off"
            required
            :aria-invalid="!!errors.name"
            aria-describedby="course-name-err"
          />
          <p id="course-name-err" class="field-error">{{ errors.name }}</p>
        </div>
      </div>
      <button type="submit" class="btn primary" :disabled="submitting">
        {{ submitting ? 'Adding…' : 'Add course' }}
      </button>
    </form>
  </section>
</template>
