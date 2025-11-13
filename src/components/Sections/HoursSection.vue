<template>
  <section id="horarios" class="section-padding bg-white">
    <div class="container-custom">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4 px-4">
            Horarios de <span class="text-primary">Atención</span>
          </h2>
          <p class="text-base sm:text-lg text-text-light px-4">
            Estamos abiertos para servirte con productos frescos todos los días
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-cream-light rounded-2xl p-8 shadow-lg">
            <h3 class="text-2xl font-semibold text-text mb-6 flex items-center">
              <svg class="w-6 h-6 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Horarios
            </h3>
            <div class="space-y-4">
              <div 
                v-for="schedule in schedules" 
                :key="schedule.day"
                class="flex justify-between items-center py-3 border-b border-primary/20 last:border-0"
              >
                <span class="font-medium text-text">{{ schedule.day }}</span>
                <span class="text-text-light">{{ schedule.hours }}</span>
              </div>
            </div>
          </div>
          
          <div class="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 shadow-lg text-white">
            <h3 class="text-2xl font-semibold mb-6 flex items-center">
              <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Ubicación
            </h3>
            <div class="space-y-4">
              <p class="text-white/90 leading-relaxed mb-4">
                Visítanos en nuestro local para disfrutar del aroma y sabor de nuestros productos recién horneados.
              </p>
              <div class="space-y-3">
                <div class="flex items-start">
                  <svg class="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Av. Providencia 1234, Santiago</span>
                </div>
                <div class="flex items-start">
                  <svg class="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+56 9 1234 5678</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const schedules = ref([
  { day: 'Lunes - Viernes', hours: '7:00 - 20:00' },
  { day: 'Sábado', hours: '7:00 - 21:00' },
  { day: 'Domingo', hours: '8:00 - 18:00' }
])
</script>

