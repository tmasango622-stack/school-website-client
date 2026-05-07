<script setup lang="ts">
import { computed } from 'vue';

const year = new Date().getFullYear();
const month = new Date().getMonth() + 1; // getMonth() is zero-based
const swapForm = computed(() => {
  if (month === 12) {
    return "Form 1 now";
  }
  if (month === 1) {
    return "Form 1 and Form 5 now";
  }
  if (month === 2) {
    return "Form 5 now";
  }
  return "Transfer Students for now";
})
</script>

<template>
  <!--Quick Info Section -->
  <section class="pt-20 sm:pt-32 pb-12 sm:pb-20 bg-offwhite px-4 sm:px-8" id="quick-info">
    <div class="max-w-6xl mx-auto">
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 -mt-8 sm:-mt-12 md:-mt-20 relative z-10">
        <!--Card 1-->
        <div
          class="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-lightgray hover:-translate-y-1 transition-transform">
          <h3 class="text-lg font-semibold text-slate mb-3">Academic Excellence</h3>
          <p class="text-[0.9375rem] text-muted leading-relaxed mb-4">Zimsec With Curated Focus on Sciences, Commercials
            and Arts</p>
          <RouterLink to="/"
            class="inline-flex items-center gap-1 text-accent font-semibold text-sm hover:text-accentDark transition-colors">
            Learn more
            <svg class="w-4 h-4" fill="none" view-box="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7 " />
            </svg>
          </RouterLink>
        </div>
        <!--Card 2-->
        <div
          class="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-lightgray hover:-translate-y-1 transition-transform">
          <h3 class="text-lg font-semibold text-slate mb-3">Holistic Development</h3>
          <p class="text-[0.9375rem] text-muted leading-relaxed mb-4">Sports, arts, leadership programs for well-rounded
            growth</p>
          <RouterLink to="/#quick-info"
            class="inline-flex items-center gap-1 text-accent font-semibold text-sm hover:text-accentDark transition-colors">
            Explore facilities
            <svg class="w-4 h-4" fill="none" view-box="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7 " />
            </svg>
          </RouterLink>
        </div>
        <!--Card 3-->
        <div
          class="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-lightgray hover:-translate-y-1 transition-transform">
          <h3 class="text-lg font-semibold text-slate mb-3">Transfer Students</h3>
          <p class="text-[0.9375rem] text-muted leading-relaxed mb-4">Always open to new students anytime</p>
          <RouterLink to="/admissions"
            class="inline-flex items-center gap-1 text-accent font-semibold text-sm hover:text-accentDark transition-colors">
            Apply Now
            <svg class="w-4 h-4" fill="none" view-box="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7 " />
            </svg>
          </RouterLink>
        </div>
        <!--Special Card-->
        <div
          class="bg-linear-to-br from-primary to-secondary  text-cream p-6 sm:p-8 rounded-xl shadow-md border border-accentDark hover:-translate-y-1 transition-transform">
          <h3 class="text-lg font-semibold mb-3">Now Enrolling</h3>
          <p class="text-[0.9375rem] opacity-90 leading-relaxed mb-4">{{ year }} open for {{ swapForm }}</p>
          <RouterLink to="/admissions"
            class="inline-block bg-accent text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-accentDark transition-colors">
            Apply Today
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
