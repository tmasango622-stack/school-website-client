<script setup lang="ts">
/*
  AuthPortalNavBar.vue
  - Simple navbar used on the auth portal. Instead of navigating to separate
    routes for login/register this component emits `update:isLogin` so the
    parent can show/hide the appropriate form (keeps UX in one place).
*/
const props = defineProps<{
  isLogin?: boolean
}>()
const emit = defineEmits<{
  (e: 'update:isLogin', value: boolean): void
}>()
</script>

<template>
  <nav class="bg-gray-800 text-white p-4">
    <div class="container mx-auto flex items-center justify-between">
      <div class="text-lg font-bold">EduPortal</div>
      <div class="flex items-center gap-2">
        <router-link to="/" class="px-3 py-2 rounded hover:bg-gray-700">Home</router-link>

        <!-- Instead of routing to /register or /login we toggle the parent's state -->
        <button class="px-3 py-2 rounded hover:bg-gray-700" :class="{ 'bg-gray-700': props.isLogin }
          " @click="emit('update:isLogin', true)">
          Login Portal
        </button>

        <button class="px-3 py-2 rounded hover:bg-gray-700" :class="{ 'bg-gray-700': props.isLogin === false }
          " @click="emit('update:isLogin', false)">
          Registration Portal
        </button>
      </div>
    </div>
  </nav>
</template>
