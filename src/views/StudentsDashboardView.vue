<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue';
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const username = ref('');

const router = useRouter();

onMounted(() => {
  const storedUsername = localStorage.getItem('username');
  if (storedUsername) {
    username.value = storedUsername;
  }
});

const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
  localStorage.clear();
  router.push({ name: 'authportal' });
};

</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Welcome, {{ username }}!</h1>
    <p>This is your student dashboard. Here you can view your courses, assignments, and more.</p>
    <BaseButton type="submit" class="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      @click="handleLogout" button-text="Logout" />
  </div>
</template>
