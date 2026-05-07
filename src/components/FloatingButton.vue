<script setup lang="ts">
/*
 FloatingButton.vue
 - Floating login/register action button with a small dropdown.
 - Closes when clicking outside the dropdown using a document click handler.
 - Keep the dropdown content lightweight to avoid large DOM nodes inside the fixed area.
*/
import { ref, onUnmounted, onMounted } from "vue";
import { RouterLink } from 'vue-router';

const isDropdownOpen = ref(false);

const toggleLoginMenu = (e: Event) => {
  e.stopPropagation();
  isDropdownOpen.value = !isDropdownOpen.value;
};

const handleClickOutside = (event: MouseEvent) => {
  const dropdown = document.getElementById("login-dropdown");
  if (dropdown && !dropdown.contains(event.target as Node)) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});
onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});

</script>

<template>
  <div class="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
    <button
      class="inline-flex items-center gap-3 rounded-full bg-linear-to-br from-accent to-gold px-4 py-3 text-sm font-semibold text-white shadow-[0_24px_40px_rgba(30,58,95,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_28px_44px_rgba(30,58,95,0.22)] focus:outline-none focus:ring-2 focus:ring-gold"
      @click="toggleLoginMenu">
      <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-base">👤</span>
      <span>Login</span>
    </button>

    <div id="login-dropdown" v-show="isDropdownOpen"
      class="origin-top-right w-[min(100%,320px)] rounded-3xl border border-white/10 bg-slate-950/95 backdrop-blur-xl p-4 shadow-[0_24px_70px_rgba(15,23,42,0.22)] transition duration-200 ease-out sm:w-[min(100%,360px)]">
      <div class="mb-4 space-y-1">
        <h4 class="text-base font-semibold text-white">Portal Access</h4>
        <p class="text-sm text-slate-300">Sign In to Your Account</p>
      </div>

      <RouterLink :to="{ name: 'authportal', query: { role: 'teacher', mode: 'login' } }"
        class="mb-3 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white transition hover:bg-white/10">
        <span class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-lg">👨🏾‍🏫</span>
        <div>
          <strong class="block text-sm font-semibold">Teacher Login</strong>
          <span class="block text-xs text-slate-300">Access Gradebooks & Schedules</span>
        </div>
      </RouterLink>

      <RouterLink :to="{ name: 'authportal', query: { role: 'student', mode: 'login' } }"
        class="mb-3 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white transition hover:bg-white/10">
        <span class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-lg">👨🏽‍🎓</span>
        <div>
          <strong class="block text-sm font-semibold">Student Login</strong>
          <span class="block text-xs text-slate-300">View Reports & Timetables</span>
        </div>
      </RouterLink>

      <RouterLink class="mb-3 block rounded-3xl bg-white/5 px-4 py-4 text-white transition hover:bg-white/10"
        :to="{ name: 'authportal', query: { mode: 'register' } }">
        <h4 class="text-sm font-semibold">Register</h4>
        <p class="mt-1 text-xs text-slate-300">For new teachers and students please.</p>
      </RouterLink>

      <div class="flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-slate-300">
        <span>New here?</span>
        <RouterLink class="font-semibold text-gold hover:text-amber-300" :to="{ name: 'admissions' }">
          Apply for Admission →
        </RouterLink>
      </div>
    </div>
  </div>
</template>
