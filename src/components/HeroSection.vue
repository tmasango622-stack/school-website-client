<template>
  <!--Hero Section-->
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
    <div class="absolute inset-0 bg-linear-to-br from-primary via-secondary to-primary"></div>
    <div class="absolute inset-0 bg-linear-to-br from-primary/92 via-secondary/75 to-primary/85"></div>
    <div class="absolute opacity-5 hero-pattern"></div>
    <!-- Hero Content -->
    <div class="relative z-10 text-center max-w-3xl px-4 sm:px-8 py-24 text-white">
      <!--Badge-->
      <div
        class="inline-flex items-center gap-2 bg-linear-to-br from-primary to-secondary border border-cream px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider text-gold mb-6 opacity-0 animate-fade-in-up">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 011.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.811-2.8">
          </path>
        </svg>
        Highly Ranked in Region
      </div>
      <!--Title -->
      <h1 class="font-sans text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 animate-fade-in-up delay-100">
        Nurturing Tomorrow's
        <span class="text-gold relative">Leaders
          <span class="absolute bottom-0 left-0 right-0 h-2 bg-gold/30 -z-10"></span>
        </span>
        Today
      </h1>
      <!--Subtitle-->
      <p class="text-lg sm:text-xl opacity-90 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
        Providing world-class education from Form 1 to Form 6.
        Empowering students with innovative programs, and a nurturing environment for holistic growth.
      </p>
      <!--Call to Action-->
      <div class="flex flex-col sm:flex-row gap-4 justify-center mb-16 opacity-0 animate-fade-in-up delay-300">
        <RouterLink to="/admissions"
          class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white rounded font-semibold text-[1.0625rem] hover:bg-accentDark hover:-translate-y-0.5 hover:shadow-xl transition-all">
          Start Your Journey
          <svg class="w-8 h-8 bg-cream transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 814 4m0 01-4 4m4-4H3" />
          </svg>
        </RouterLink>
        <RouterLink to="/tour"
          class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border border-cream rounded font-semibold text-[1.0625rem] hover:bg-cream hover:text-primary transition-all">
          <span class="w-8 h-8 bg-cream text-primary rounded-full flex items-center justify-center text-xs">
            <svg class="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.26919.344-5.89a1 1.5 0 000-2.538L6.3 2.84z">
              </path>
            </svg>
          </span>
          Take a Tour
        </RouterLink>
      </div>
      <!--Stats-->
      <div class="flex flex-wrap justify-center gap-8 sm:gap-16 opacity-0 animate-fade-in-up delay-400">
        <div class="text-center min-w-25">
          <span class="block text-3xl sm:text-4xl font-bold text-gold leading-none">40+</span>
          <span class="text-sm opacity-80 mt-2 block">Years of Excellence</span>
        </div>
        <div class="text-center min-w-25">
          <span class="block text-3xl sm:text-4xl font-bold text-gold leading-none">&plusmn;1200</span>
          <span class="text-sm opacity-80 mt-2 block">Students Enrolled</span>
        </div>
        <div class="text-center min-w-25">
          <span class="block text-3xl sm:text-4xl font-bold text-gold leading-none">85%+</span>
          <span class="text-sm opacity-80 mt-2 block">Pass Rate</span>
        </div>
      </div>
    </div>
    <!-- Scroll Indicator -->
    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-cream text-sm opacity-70 animate-bounce-slow">
      <span>Scroll to explore</span>
      <div class="w-6 h-10 border-2 border-white/50 rounded-full relative">
        <div class="absolute top-1.5 left-1/2 w-1 h-2 bg-cream rounded-full scroll-dot"></div>
      </div>
    </div>
  </section>
</template>

<style lang="css" scoped>
/*Scroll Indicator dot animation*/
.scroll-dot {
  animation: scrollDown 2s infinite;
}

/*Hero Background*/
.hero-pattern {
  background-image: radial-gradient(circle at 1px 1px, white 1px, transparent 0px);
  background-size: 40px 40px;
}

/*Animation delays for staggered fade-in*/
.animate-fade-in-up {
  animation: fadeInUp 0.6s forwards;
}

.delay-100 {
  animation-delay: 0.1s;
}

.delay-200 {
  animation-delay: 0.2s;
}

.delay-300 {
  animation-delay: 0.3s;
}

.delay-400 {
  animation-delay: 0.4s;
}

.animate-bounce-slow {
  animation: bounceIn 2s infinite;
}
</style>
