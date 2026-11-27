<script setup>
import { reactive, ref } from 'vue';
import { useStudentStore } from '../stores/students';

const store = useStudentStore();

const form = reactive({ name: '', studentId: '', phone: '', zip: '' });
const errors = reactive({ name: '', studentId: '', phone: '', zip: '' });
const submitting = ref(false);

function validate() {
  errors.name = form.name.trim() ? '' : 'Name is required.';
  errors.studentId = form.studentId.trim() ? '' : 'Student ID is required.';
  errors.phone = /^[\d\s()+.-]{7,20}$/.test(form.phone.trim())
    ? ''
    : 'Enter a valid phone number, e.g. 555-1234.';
  errors.zip = /^\d{5}(-\d{4})?$/.test(form.zip.trim()) ? '' : 'ZIP code must be 5 digits.';
  return !Object.values(errors).some(Boolean);
}

async function submit() {
  if (!validate()) return;
  submitting.value = true;
  const ok = await store.addStudent({
    name: form.name.trim(),
    studentId: form.studentId.trim(),
    phone: form.phone.trim(),
    zip: form.zip.trim(),
  });
  submitting.value = false;
  if (ok) {
    Object.assign(form, { name: '', studentId: '', phone: '', zip: '' });
    Object.assign(errors, { name: '', studentId: '', phone: '', zip: '' });
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-student-heading">
    <h2 id="add-student-heading">Add a student</h2>
    <form novalidate @submit.prevent="submit">
      <div class="form-grid">
        <div class="field">
          <label for="student-name">Name</label>
          <input
            id="student-name"
            v-model="form.name"
            type="text"
            autocomplete="off"
            required
            :aria-invalid="!!errors.name"
            aria-describedby="student-name-err"
          />
          <p id="student-name-err" class="field-error">{{ errors.name }}</p>
        </div>
        <div class="field">
          <label for="student-id">Student ID</label>
          <input
            id="student-id"
            v-model="form.studentId"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            required
            :aria-invalid="!!errors.studentId"
            aria-describedby="student-id-err"
          />
          <p id="student-id-err" class="field-error">{{ errors.studentId }}</p>
        </div>
        <div class="field">
          <label for="student-phone">Phone</label>
          <input
            id="student-phone"
            v-model="form.phone"
            type="tel"
            autocomplete="off"
            required
            :aria-invalid="!!errors.phone"
            aria-describedby="student-phone-err"
          />
          <p id="student-phone-err" class="field-error">{{ errors.phone }}</p>
        </div>
        <div class="field">
          <label for="student-zip">ZIP code</label>
          <input
            id="student-zip"
            v-model="form.zip"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            required
            :aria-invalid="!!errors.zip"
            aria-describedby="student-zip-err"
          />
          <p id="student-zip-err" class="field-error">{{ errors.zip }}</p>
        </div>
      </div>
      <button type="submit" class="btn primary" :disabled="submitting">
        {{ submitting ? 'Adding…' : 'Add student' }}
      </button>
    </form>
  </section>
</template>
