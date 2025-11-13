<template>
  <div class="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
    <div class="relative h-64 overflow-hidden">
      <img 
        :src="product.image" 
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div class="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        {{ product.category }}
      </div>
    </div>
    
    <div class="p-6">
      <h3 class="text-xl font-semibold text-text mb-2">{{ product.name }}</h3>
      <p class="text-text-light text-sm mb-4 line-clamp-2">{{ product.description }}</p>
      <div class="flex items-center justify-between">
        <span class="text-2xl font-bold text-primary">{{ product.price }}</span>
        <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-300 transform group-hover:scale-105">
          Ver más
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

