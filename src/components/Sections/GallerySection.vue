<template>
  <section id="galeria" class="section-padding bg-cream">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4 px-4">
          Nuestra <span class="text-primary">Galería</span>
        </h2>
        <p class="text-base sm:text-lg text-text-light max-w-2xl mx-auto px-4">
          Un vistazo a nuestros productos y el ambiente cálido de nuestra panadería.
        </p>
      </div>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div 
          v-for="(image, index) in galleryImages" 
          :key="index"
          class="relative group cursor-pointer overflow-hidden rounded-xl aspect-square"
          @click="openLightbox(index)"
        >
          <img 
            :src="image.url" 
            :alt="image.alt"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            @error="handleImageError($event)"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <svg class="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
    
    <div 
      v-if="lightboxOpen"
      class="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
      @click.self="closeLightbox"
    >
      <button 
        @click="closeLightbox"
        class="absolute top-4 right-4 text-white hover:text-primary-light transition-colors"
        aria-label="Cerrar"
      >
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <button 
        v-if="currentImageIndex > 0"
        @click="previousImage"
        class="absolute left-4 text-white hover:text-primary-light transition-colors"
        aria-label="Anterior"
      >
        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button 
        v-if="currentImageIndex < galleryImages.length - 1"
        @click="nextImage"
        class="absolute right-4 text-white hover:text-primary-light transition-colors"
        aria-label="Siguiente"
      >
        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
      
      <img 
        :src="galleryImages[currentImageIndex].url" 
        :alt="galleryImages[currentImageIndex].alt"
        class="max-w-full max-h-full object-contain"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

const galleryImages = ref([
  {
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Panadería tradicional'
  },
  {
    url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Pan de centeno artesanal'
  },
  {
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Croissants recién horneados'
  },
  {
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Tarta de chocolate'
  },
  {
    url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Donuts glaseados'
  },
  {
    url: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Baguette francesa'
  },
  {
    url: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Interior de panadería'
  },
  {
    url: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Pan artesanal variado'
  },
  {
    url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    alt: 'Pasteles decorados'
  }
])

const openLightbox = (index) => {
  currentImageIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  if (currentImageIndex.value < galleryImages.value.length - 1) {
    currentImageIndex.value++
  }
}

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  }
}

const handleImageError = (event) => {
  event.target.src = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
}

const handleKeyPress = (e) => {
  if (!lightboxOpen.value) return
  
  if (e.key === 'Escape') {
    closeLightbox()
  } else if (e.key === 'ArrowRight') {
    nextImage()
  } else if (e.key === 'ArrowLeft') {
    previousImage()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyPress)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyPress)
  document.body.style.overflow = ''
})
</script>

