<script setup lang="ts">
/*
 App Shell (App.vue)
 - Renders the fixed `NavBar` at the top.
 - `main` uses top padding (`pt-14`, etc.) to avoid overlap with the fixed NavBar.
 - Keep heavy page content inside child views (RouterView).
*/
import { RouterLink, RouterView } from 'vue-router'
import '@/assets/main.css'
import NavBar from './components/NavBar.vue';
import FooterSection from './components/FooterSection.vue';
import FloatingButton from './components/FloatingButton.vue';
</script>

<template>
  <header>
    <NavBar />
    <FloatingButton />
  </header>
  <main class="pt-14 sm:pt-16 md:pt-20">
    <RouterLink to="/">Home</RouterLink>
    <RouterView />
  </main>
  <footer class="bg-primary text-cream py-12 px-4 sm:px-8">
    <FooterSection />
  </footer>
</template>
