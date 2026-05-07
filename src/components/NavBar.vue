<template>
  <!-- NavBar: fixed top navigation. To reduce height change the `py-*` classes on this element. -->
  <nav class="fixed top-0 left-0 right-0 z-50 w-full py-1 sm:py-2 md:py-2.5 bg-primary transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
      <!-- Logo - Fixed Left -->
      <RouterLink to="/"
        class="flex items-center gap-1.5 sm:gap-2 text-cream transition-colors hover:text-gold shrink-0 max-w-40 sm:max-w-none">
        <svg></svg>
        <span class="logo-icon text-base sm:text-lg">🏫</span>
        <div class="flex flex-col">
          <span class="text-base sm:text-lg font-bold leading-none">Matinunura</span>
          <span class="text-[0.5rem] sm:text-[0.625rem] uppercase tracking-wide opacity-90">Secondary School</span>
        </div>
      </RouterLink>

      <!-- Desktop Nav Links -->
      <ul class="hidden md:flex items-center gap-6 list-none">
        <li>
          <RouterLink to="/#quick-info"
            class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors">
            About Us</RouterLink>
        </li>
        <li>
          <RouterLink to="/#quick-info"
            class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors">Our
            Facilities</RouterLink>
        </li>
        <li>
          <RouterLink to="/#programs"
            class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors">
            Programs</RouterLink>
        </li>
        <li>
          <RouterLink to="/admissions"
            class="bg-accent text-white px-4 py-2 rounded-md font-medium hover:bg-accentDark hover:-translate-y-0.5 hover:shadow-lg transition-all">
            Admissions</RouterLink>
        </li>
      </ul>

      <!-- Mobile Menu Button -->
      <button @click="mobileMenuOpen = !mobileMenuOpen" id="mobile-menu-button"
        class="md:hidden flex flex-col gap-1 p-1.5 bg-transparent border-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold rounded shrink-0">
        <span class="w-5 h-0.5 bg-white transition-all duration-300"
          :class="{ 'rotate-45 translate-y-2': mobileMenuOpen }"></span>
        <span class="w-5 h-0.5 bg-white transition-all duration-300" :class="{ 'opacity-0': mobileMenuOpen }"></span>
        <span class="w-5 h-0.5 bg-white transition-all duration-300"
          :class="{ '-rotate-45 -translate-y-2': mobileMenuOpen }"></span>
      </button>

      <!-- Mobile Menu -->
      <div id="mobile-menu" v-show="mobileMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-primary/95 shadow-xl border-t border-cream/10 animate-fade-in-up">
        <div class="px-4 sm:px-5 py-3 sm:py-4 flex flex-col gap-3">
          <ul class="flex flex-col gap-4 list-none">
            <li>
              <RouterLink to="/#quick-info" @click="mobileMenuOpen = false"
                class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors block">
                About Us</RouterLink>
            </li>
            <li>
              <RouterLink to="/#quick-info" @click="mobileMenuOpen = false"
                class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors block">
                Our Facilities</RouterLink>
            </li>
            <li>
              <RouterLink to="/#programs" @click="mobileMenuOpen = false"
                class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors block">
                Programs</RouterLink>
            </li>
            <li>
              <RouterLink to="/#contact" @click="mobileMenuOpen = false"
                class="nav-links relative text-white font-medium text-sm hover:text-gold transition-colors block">
                Contact Us</RouterLink>
            </li>
            <li>
              <RouterLink to="/admissions" @click="mobileMenuOpen = false"
                class="bg-accent text-white px-4 py-2 rounded-md font-medium text-center hover:bg-accentDark transition-colors block">
                Admissions</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// `mobileMenuOpen` controls the mobile dropdown. Toggle it to show/hide
// the absolute mobile menu at small screens. Keep this reactive ref light.
const mobileMenuOpen = ref(false)
</script>

<style lang="css" scoped>
/*NavBar styles*/
.nav-links::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--color-gold);
  transition: width 0.3s ease;
}

.nav-links:hover::after {
  width: 100%;
}

.logo-icon {
  animation: bounce-gentle 3s ease-in-out infinite;
}

@keyframes bounce-gentle {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-4px);
  }
}
</style>
