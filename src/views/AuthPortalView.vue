<script setup lang="ts">
import AuthPortalNavBar from '@/components/AuthPortalNavBar.vue';
import LogInForm from '@/components/LogInForm.vue';
import RegisterForm from '@/components/RegisterForm.vue';
import { useRoute, useRouter } from 'vue-router';
import { ref, watch } from 'vue';

// Route-aware auth portal
const route = useRoute();
const router = useRouter();

const validRoles = ['teacher', 'student'] as const

type AuthRole = (typeof validRoles)[number]

const isAuthRole = (value: unknown): value is AuthRole =>
  typeof value === 'string' && validRoles.includes(value as AuthRole)

const getModeFromQuery = () => {
  const m = route.query.mode
  const mode = Array.isArray(m) ? m[0] : (m as string | undefined)
  return mode === 'register' ? 'register' : 'login'
}

const getRoleFromQuery = (): AuthRole | undefined => {
  const r = route.query.role
  const role = Array.isArray(r) ? r[0] : (r as string | undefined)
  return isAuthRole(role) ? role : undefined
}

const selectedRole = ref<AuthRole>(getRoleFromQuery() ?? 'student')

// derive default mode from query (`mode=register` shows register form)
const isLogin = ref<boolean>(getModeFromQuery() === 'register' ? false : true)

// keep local state in sync with URL query (so FloatingButton / direct links work)
watch(
  () => route.query,
  () => {
    selectedRole.value = getRoleFromQuery() ?? 'student'
    isLogin.value = (getModeFromQuery() === 'register') ? false : true
  },
  { immediate: true, deep: true },
)

const updateIsLoginFromNav = (val: boolean) => {
  // update local state and reflect in URL so direct links are consistent
  isLogin.value = val
  router.replace({ name: 'authportal', query: { role: selectedRole.value, mode: val ? 'login' : 'register' } })
}

const toggleMode = () => {
  isLogin.value = !isLogin.value
  router.replace({ name: 'authportal', query: { role: selectedRole.value, mode: isLogin.value ? 'login' : 'register' } })
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header>
      <!-- Pass state down and listen for update events from the navbar -->
      <AuthPortalNavBar :isLogin="isLogin" @update:isLogin="updateIsLoginFromNav" />
    </header>

    <main class="flex-1 flex flex-col items-center justify-center p-4">
      <h2 class="text-xl font-bold mb-4">
        {{ isLogin ? 'Login' : 'Register' }} as {{ selectedRole }} Portal
      </h2>
      <LogInForm v-if="isLogin" :role="selectedRole" />
      <RegisterForm v-else :role="selectedRole" />
      <button class="mt-4 text-sm text-blue-500 hover:underline" @click="toggleMode">
        {{ isLogin ? 'New user? Register here.' : 'Already have an account? Login here.' }}
      </button>
    </main>
  </div>
</template>
