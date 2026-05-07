<!-- FooterSection.vue
 - FooterSection provides site-wide footer content and quick-links.
 - Keep contact details and links centralized so the footer remains consistent
   across layouts.
-->
<template>
  <footer id="contact" class="bg-primary text-cream py-16 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <!-- Logo Section -->
        <div class="flex flex-col items-center md:items-start">
          <div class="logo-icon text-5xl mb-4">🏫</div>
          <div class="text-center md:text-left">
            <h3 class="font-bold text-2xl text-gold mb-1">Matinunura</h3>
            <p class="text-cream/80 font-semibold text-sm">Secondary School</p>
            <p class="text-cream/60 text-xs mt-2">Dedication, Discipline, Hardwork</p>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-gold font-bold text-lg mb-4">Quick Links</h4>
          <ul class="space-y-2">
            <li><a href="#home" class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Home</a>
            </li>
            <li><a href="/admissions"
                class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Admissions</a></li>
            <li><a href="#programs"
                class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Programs</a></li>
            <li><a href="#contact" class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Contact
                Us</a></li>
          </ul>
        </div>

        <!-- Policies -->
        <div>
          <h4 class="text-gold font-bold text-lg mb-4">Policies</h4>
          <ul class="space-y-2">
            <li><a href="#" class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Privacy
                Policy</a></li>
            <li><a href="#" class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Terms of
                Use</a></li>
            <li><a href="#" class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Student
                Code</a></li>
            <li><a href="#" class="text-cream/70 hover:text-gold transition-colors duration-200 text-sm">Disclaimer</a>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-gold font-bold text-lg mb-4">Contact</h4>
          <div class="space-y-3 text-sm">
            <p class="text-cream/80">
              <span class="text-gold font-semibold">Phone:</span>
              <br />
              <a href="tel:+255123456" class="text-cream/70 hover:text-gold transition-colors duration-200">(+255)
                123-456</a>
            </p>
            <p class="text-cream/80">
              <span class="text-gold font-semibold">Email:</span>
              <br />
              <a href="mailto:admissions@matinunura.edu"
                class="text-cream/70 hover:text-gold transition-colors duration-200">admissions@matinunura.edu</a>
            </p>
          </div>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-cream/20 pt-8">
        <!-- Footer Bottom -->
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/60">
          <p>&copy; 2026 Matinunura Secondary School. All rights reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="text-cream/60 hover:text-gold transition-colors duration-200">Twitter</a>
            <a href="#" class="text-cream/60 hover:text-gold transition-colors duration-200">Facebook</a>
            <a href="#" class="text-cream/60 hover:text-gold transition-colors duration-200">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="css" scoped>
.logo-icon {
  animation: bounce-gentle 3s ease-in-out infinite;
}

@keyframes bounce-gentle {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

footer {
  font-family: var(--font-sans);
}

footer a {
  text-decoration: none;
}

footer a:focus {
  outline: 2px solid var(--color-gold);
  outline-offset: 2px;
  border-radius: 2px;
}
</style>
