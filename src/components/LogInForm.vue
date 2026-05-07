//TODO: Merge into AuthPortalView.vue file.

<script setup lang="ts">
// TODO: Merge into AuthPortalView.vue file.
import { onMounted, ref, watch } from 'vue';
import BaseButton from '@/components/BaseButton.vue';
import BaseInput from '@/components/BaseInput.vue';
import { useRouter } from 'vue-router';
import { jwtDecode } from 'jwt-decode';
import { useRoute } from 'vue-router';

const validRoles = ['teacher', 'student'] as const

type AuthRole = (typeof validRoles)[number]

const isAuthRole = (value: unknown): value is AuthRole =>
  typeof value === 'string' && validRoles.includes(value as AuthRole)

// Accept optional `role` from parent (AuthPortalView). Parent may pass
// a default role (e.g. `student` or `teacher`). If not provided we fallback
// to the route query or 'student'.
const props = defineProps<{ role?: AuthRole }>();

const router = useRouter();
const route = useRoute();
const selectedRole = ref<AuthRole>(props.role ?? 'student'); // default

// Update internal selection when parent prop changes (e.g. via route links)
watch(
  () => props.role,
  (val) => {
    if (isAuthRole(val)) selectedRole.value = val
  },
)

const selectRole = (role: AuthRole) => {
  selectedRole.value = role;
}

onMounted(() => {
  if (!props.role && route.query.role) {
    const roleValue = Array.isArray(route.query.role) ? route.query.role[0] : route.query.role
    if (isAuthRole(roleValue)) {
      selectedRole.value = roleValue
    }
  }
});

const Username = ref('');
const Password = ref('');

const handleLogin = async () => {
  //1. Send login request to backend
  const credentials = {
    username: Username.value,
    password: Password.value
  };
  const res = await fetch('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(credentials)
  });

  //2. Save token to local storage
  if (res.ok) {
    const data = await res.json();
    localStorage.setItem('token', data.token);
    //decode token to get user role and redirect accordingly
    const decodedToken: { role: string, username: string } = jwtDecode(data.token);
    localStorage.setItem('role', decodedToken.role);
    localStorage.setItem('username', decodedToken.username);
    console.log('Login successful, token saved.');
    //3. Redirect to dashboard or home page
    router.push({ name: decodedToken.role });
  } else {
    console.error('Login failed');
  }
}

</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-8">

    <div class="flex w-full max-w-md flex-col">

      <!-- Header -->
      <header class="mb-8 flex flex-col items-center text-center">
        <h1 class="text-3xl font-extrabold tracking-tight text-blue-950">
          Login Portal
        </h1>
        <div class="mt-2 h-1 w-10 rounded bg-yellow-500"></div>
        <p class="mt-3 text-sm text-slate-600">
          Access your Student or Teacher account
        </p>
      </header>

      <!-- Card -->
      <main class="flex flex-col rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-10">

        <!-- Role Selection -->
        <section class="mb-8 flex flex-col">
          <label class="mb-4 text-center text-xs font-bold uppercase tracking-widest text-slate-400">
            Select Your Role
          </label>

          <div class="flex flex-row gap-3">
            <BaseButton
              :class="selectedRole === 'teacher' ? 'flex-1 rounded-xl border-2 border-blue-950 bg-blue-950 py-3 text-sm font-bold text-white transition-all active:scale-95 hover:bg-blue-900' : 'flex-1 rounded-xl border-2 border-blue-950 py-3 text-sm font-bold text-blue-950 transition-all active:scale-95 hover:bg-blue-50'"
              data-role="teacher" button-text="Teacher" @clicked="selectRole('teacher')" />
            <BaseButton
              :class="selectedRole === 'student' ? 'flex-1 rounded-xl border-2 border-blue-950 bg-blue-950 py-3 text-sm font-bold text-white transition-all active:scale-95 hover:bg-blue-900' : 'flex-1 rounded-xl border-2 border-blue-950 py-3 text-sm font-bold text-blue-950 transition-all active:scale-95 hover:bg-blue-50'"
              data-role="student" button-text="Student" @clicked="selectRole('student')" />
          </div>
        </section>

        <!-- Form -->
        <section class="flex flex-col">
          <form @submit.prevent="handleLogin" class="flex flex-col gap-y-5">

            <BaseInput
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 transition-colors focus:bg-white focus:ring-2 focus:ring-blue-900"
              label="Username" type="text" tag="identifier" name="identifier" placeholder="John_Madawo"
              v-model="Username" />

            <BaseInput
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 transition-colors focus:bg-white focus:ring-2 focus:ring-blue-900"
              label="Password" type="password" tag="password" name="password" v-model="Password" />

            <!-- Submit -->
            <BaseButton
              class="mt-2 w-full rounded-xl bg-blue-950 py-4 text-base font-bold text-white shadow-md shadow-blue-950/20 transition-all active:scale-[0.98] hover:bg-blue-900"
              button-text="Sign In" type="submit" />

          </form>
        </section>

        <!-- Subtle Gold Accent -->
        <div class="mt-6 flex justify-center">
          <div class="h-0.5 w-8 bg-yellow-500 rounded"></div>
        </div>

      </main>

      <!-- Footer -->
      <footer class="mt-8 flex justify-center">
        <p class="text-xs text-slate-400">
          © 2026 Student Management System
        </p>
      </footer>

    </div>
  </div>
</template>
