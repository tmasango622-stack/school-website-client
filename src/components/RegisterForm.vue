<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import BaseButton from '@/components/BaseButton.vue';
import BaseInput from '@/components/BaseInput.vue';

// Accept optional `role` prop from parent (AuthPortalView). Default to 'student'.
const props = defineProps<{ role?: 'teacher' | 'student' }>();

// Form state
const username = ref('');
const code = ref('');
const password = ref('');
const confirmPassword = ref('');
const role = ref<'teacher' | 'student'>(props.role ?? 'student');

// Update when parent prop changes (route links or parent toggles)
watch(
  () => props.role,
  (val) => {
    if (val) role.value = val as 'teacher' | 'student'
  },
)

const passwordMatch = computed(() => password.value === confirmPassword.value);

// UI feedback
const errorMessage = ref<string | null>(null);
const successMessage = ref<string | null>(null);

const selectRole = (r: 'teacher' | 'student') => {
  role.value = r;
};

const Register = () => {
  errorMessage.value = null;
  successMessage.value = null;

  // Basic validation
  if (!username.value || !password.value || !code.value) {
    errorMessage.value = 'Please fill in all required fields.';
    return;
  }

  if (!passwordMatch.value) {
    errorMessage.value = 'Passwords do not match.';
    return;
  }

  // TODO: Replace with real API call
  successMessage.value = 'Registration successful. Check your email for details.';
  console.log('Register payload', { username: username.value, role: role.value, code: code.value });

  // Reset form (optional)
  username.value = '';
  password.value = '';
  confirmPassword.value = '';
  code.value = '';
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8">
    <div class="w-full max-w-md">
      <div class="bg-white p-6 sm:p-8 rounded-2xl shadow-lg ring-1 ring-slate-200">
        <header class="text-center mb-6">
          <h1 class="text-2xl font-extrabold text-slate-900">Registration Portal</h1>
          <p class="mt-2 text-sm text-slate-600">Register your student or school account</p>
        </header>

        <section class="mb-6">
          <label class="block text-xs font-bold uppercase text-slate-400 mb-3 text-center">Choose Your Role</label>
          <div class="flex gap-3 justify-center">
            <BaseButton
              :class="role === 'teacher' ? 'flex-1 rounded-xl bg-blue-950 py-2 text-sm font-semibold text-white' : 'flex-1 rounded-xl border border-slate-200 py-2 text-sm font-semibold text-slate-900'"
              button-text="Teacher" @clicked="selectRole('teacher')" />
            <BaseButton
              :class="role === 'student' ? 'flex-1 rounded-xl bg-blue-950 py-2 text-sm font-semibold text-white' : 'flex-1 rounded-xl border border-slate-200 py-2 text-sm font-semibold text-slate-900'"
              button-text="Student" @clicked="selectRole('student')" />
          </div>
        </section>

        <form @submit.prevent="Register" class="space-y-4">
          <div>
            <BaseInput v-model="username" label="Username" tag="username" placeholder="John_Madawo" />
          </div>

          <div>
            <BaseInput v-model="password" label="Password" type="password" tag="password" />
          </div>

          <div>
            <BaseInput v-model="confirmPassword" label="Confirm Password" type="password" tag="confirm-password" />
          </div>

          <div>
            <BaseInput v-model="code" label="Registration Code" tag="registration-code" />
          </div>

          <div>
            <BaseInput label="Age" type="number" tag="age" placeholder="11" min="11" max="22" />
          </div>

          <div aria-live="polite" class="min-h-5">
            <p v-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>
            <p v-if="successMessage" class="text-sm text-green-600">{{ successMessage }}</p>
          </div>

          <div class="pt-4">
            <BaseButton type="submit"
              :class="'w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-accentDark'"
              button-text="Register" />
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
