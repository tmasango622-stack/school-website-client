<script setup lang="ts">
import { ref } from 'vue';
import AdmissionContent from '@/components/AdmissionContent.vue';
import AdmissionHero from '@/components/AdmissionHero.vue';

type TabKey = 'apply' | 'process' | 'tuition' | 'faq';
const activeTab = ref<TabKey>('apply');

const setActiveTab = (tab: TabKey) => {
  activeTab.value = tab;
  history.replaceState(null, '', `#${tab}`);
};
</script>

<template>
  <main>
    <AdmissionHero :activeTab="activeTab" @update:active-tab="setActiveTab" />
    <AdmissionContent :activeTab="activeTab" />
  </main>
</template>
