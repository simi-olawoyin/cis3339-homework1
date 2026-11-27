<script setup>
const links = [
  { to: '/', label: 'Students' },
  { to: '/courses', label: 'Courses' },
  { to: '/enrollments', label: 'Enrollments' },
];
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <span class="brand">Student Management</span>
      <nav aria-label="Main navigation">
        <ul class="nav-list">
          <li v-for="link in links" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
