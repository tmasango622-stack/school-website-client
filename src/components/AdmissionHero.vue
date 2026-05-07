<script setup lang="ts">
/*
 AdmissionHero.vue
 - Navigation-only hero for the Admissions page.
 - Renders tab items and emits `update:active-tab` when a tab is selected.
 - Keeps state in sync with the URL hash (so links are bookmarkable).
 - Do not place heavy content here; content panels live in `AdmissionContent.vue`.
*/
import { onMounted, onBeforeUnmount } from 'vue';

type TabKey = 'apply' | 'process' | 'tuition' | 'faq';
const props = defineProps<{ activeTab: TabKey }>();
const emit = defineEmits<{ (event: 'update:active-tab', value: TabKey): void }>();

const tabs = [
  { key: 'apply', label: 'Apply Now' },
  { key: 'process', label: 'Admissions Process' },
  { key: 'tuition', label: 'Tuition & Fees' },
  { key: 'faq', label: 'FAQs' },
] as const;

const selectTab = (key: TabKey) => {
  // Emit selection; parent (AdmissionsView) updates history/hash
  emit('update:active-tab', key);
};

const syncTabWithHash = () => {
  const hash = window.location.hash.replace('#', '') as TabKey;
  if (tabs.some((tab) => tab.key === hash)) {
    emit('update:active-tab', hash);
  }
};

onMounted(() => {
  syncTabWithHash();
  window.addEventListener('hashchange', syncTabWithHash);
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncTabWithHash);
});
</script>

<template>
  <!-- Admission Hero -->
  <section class="bg-linear-to-br from-primary via-secondary to-slate-900 text-white py-16 sm:py-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        class="rounded-4xl border border-white/10 bg-slate-950/80 p-8 sm:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
        <div class="text-center mx-auto max-w-3xl">
          <span
            class="inline-flex rounded-full bg-cream/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cream/90">
            Admissions Open
          </span>
          <h1 class="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
            Begin Your Journey
          </h1>
          <p class="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed">
            Join a community of learners, innovators, and future leaders. Applications are open anytime for transfer
            students. December to early January for O&apos;level starting Form 1. Early January to early March for
            A&apos;level students.
          </p>
        </div>

        <div class="mt-10 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
          <div class="grid grid-cols-2 sm:grid-cols-4 bg-slate-950/90">
            <a v-for="tab in tabs" :key="tab.key" :href="`#${tab.key}`" @click.prevent="selectTab(tab.key)" :class="[
              'py-4 px-4 text-center text-sm font-semibold transition duration-200',
              props.activeTab === tab.key
                ? 'border-b-4 border-gold text-white bg-slate-900/90'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/50',
            ]">
              {{ tab.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
