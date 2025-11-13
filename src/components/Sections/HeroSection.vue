<template>
  <section id="inicio" class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div 
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: 'url(https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80)' }"
    >
      <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
    </div>
    
    <div class="relative z-10 container-custom text-center px-4">
      <transition
        appear
        enter-active-class="transition-all duration-1000 ease-out"
        enter-from-class="opacity-0 translate-y-10"
        enter-to-class="opacity-100 translate-y-0"
      >
        <h1 class="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
          Pan Artesanal
          <span class="block text-white mt-2 drop-shadow-2xl">de Tradición</span>
        </h1>
      </transition>
      
      <transition
        appear
        enter-active-class="transition-all duration-1000 ease-out delay-300"
        enter-from-class="opacity-0 translate-y-10"
        enter-to-class="opacity-100 translate-y-0"
      >
        <p class="text-lg sm:text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto leading-relaxed px-4 drop-shadow-lg">
          Elaboramos pan fresco cada día con ingredientes naturales y técnicas tradicionales que han pasado de generación en generación.
        </p>
      </transition>
      
      <transition
        appear
        enter-active-class="transition-all duration-1000 ease-out delay-500"
        enter-from-class="opacity-0 translate-y-10"
        enter-to-class="opacity-100 translate-y-0"
      >
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#productos" class="btn-primary">Ver Productos</a>
          <a href="#nosotros" class="btn-secondary bg-white/90 hover:bg-white">Conocer Más</a>
        </div>
      </transition>
    </div>
    
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup>
</script>

