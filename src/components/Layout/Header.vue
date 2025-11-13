<template>
  <header 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'glass-effect shadow-md py-4' : 'bg-transparent py-6'
    ]"
  >
    <nav class="container-custom">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <div :class="[
            'w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300',
            isScrolled ? 'bg-primary' : 'bg-white/20 backdrop-blur-sm'
          ]">
            <span class="text-white font-bold text-xl">P</span>
          </div>
          <span :class="[
            'text-2xl font-semibold transition-colors duration-300',
            isScrolled ? 'text-text' : 'text-white drop-shadow-lg'
          ]">Panadería</span>
        </div>
        
        <Navigation :is-scrolled="isScrolled" :is-mobile="false" />
        
        <button 
          @click="toggleMobileMenu"
          :class="[
            'md:hidden focus:outline-none transition-colors duration-300',
            isScrolled ? 'text-text' : 'text-white'
          ]"
          aria-label="Toggle menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div 
        v-if="mobileMenuOpen"
        :class="[
          'md:hidden mt-4 pb-4 pt-4 border-t transition-colors duration-300',
          isScrolled ? 'border-primary/20' : 'border-white/30'
        ]"
      >
        <Navigation :is-mobile="true" :is-scrolled="isScrolled" @close="mobileMenuOpen = false" />
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Navigation from './Navigation.vue'

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

