<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <!--Programs Overview-->
  <section id="programs" class="bg-offwhite py-16 sm:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span
          class="inline-flex items-center rounded-full bg-cream/15 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-gold">
          Our Programs
        </span>
        <h2 class="mt-6 text-3xl sm:text-4xl font-bold text-slate">Education for Every Stage</h2>
        <p class="mt-4 text-base sm:text-lg text-muted leading-8">
          From Form 1 through Form 4 (O'Level) and Form 5 to 6 (A'level), providing age-appropriate learning
          environments.
        </p>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <article
          class="overflow-hidden rounded-4xl border border-lightgray bg-white shadow-lg transition-transform hover:-translate-y-1">
          <div class="p-6 sm:p-8 bg-linear-to-br from-primary via-secondary to-accent text-white">
            <span
              class="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
              O'Level
            </span>
          </div>
          <div class="p-6 sm:p-8">
            <h3 class="text-2xl font-semibold text-slate mb-3">O'level</h3>
            <p class="text-sm text-muted leading-relaxed mb-6">For O'level students, Form 1 to Form 4.</p>
            <ul class="space-y-3 text-sm text-slate/80 mb-8">
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                We offer Sciences, Commercials and Arts classes.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                Programs are curated by teachers to maximise student potential and performance.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                Students get support to recognise strengths, weaknesses and preferred focus areas.
              </li>
            </ul>
            <RouterLink to="/admissions"
              class="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-accentDark transition-colors">
              Apply For O'level
            </RouterLink>
          </div>
        </article>

        <article
          class="overflow-hidden rounded-4xl border border-lightgray bg-white shadow-lg transition-transform hover:-translate-y-1">
          <div class="p-6 sm:p-8 bg-linear-to-br from-gold via-rose-400 to-rose-500 text-white">
            <span
              class="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
              A'Level
            </span>
          </div>
          <div class="p-6 sm:p-8">
            <h3 class="text-2xl font-semibold text-slate mb-3">A'level</h3>
            <p class="text-sm text-muted leading-relaxed mb-6">Preparing our future graduates for the next stage of
              learning.</p>
            <ul class="space-y-3 text-sm text-slate/80 mb-8">
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                Designed into 3 divisions for focused learning.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                Sciences, Commercials and Arts are available.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                Students choose subjects they are passionate about.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 inline-block h-2 w-2 rounded-full bg-accent"></span>
                Career guidance is offered for every learner.
              </li>
            </ul>
            <RouterLink to="/admissions"
              class="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-accentDark transition-colors">
              Apply For A'level
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
