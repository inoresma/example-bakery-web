<template>
  <section id="productos" class="section-padding bg-cream-light">
    <div class="container-custom">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4 px-4">
          Nuestros <span class="text-primary">Productos</span>
        </h2>
        <p class="text-base sm:text-lg text-text-light max-w-2xl mx-auto px-4">
          Descubre nuestra selección de panes artesanales, pasteles y especialidades elaborados con ingredientes de primera calidad.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard 
          v-for="product in products" 
          :key="product.id" 
          :product="product"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from '../UI/ProductCard.vue'

const products = ref([
  {
    id: 1,
    name: 'Pan de Centeno',
    description: 'Pan integral de centeno con semillas, elaborado con masa madre natural y horneado tradicionalmente.',
    price: '$4.000',
    category: 'Panes',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 2,
    name: 'Croissant Artesanal',
    description: 'Croissant de mantequilla francesa, hojaldrado perfectamente y horneado hasta conseguir el dorado ideal.',
    price: '$2.500',
    category: 'Bollería',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 3,
    name: 'Tarta de Chocolate',
    description: 'Tarta de chocolate belga con base de galleta y crema suave, decorada con frutos rojos frescos.',
    price: '$25.000',
    category: 'Pasteles',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 4,
    name: 'Pan de Masa Madre',
    description: 'Pan de masa madre con fermentación lenta de 48 horas, corteza crujiente y miga alveolada perfecta.',
    price: '$4.500',
    category: 'Panes',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    name: 'Donuts Glaseados',
    description: 'Donuts esponjosos con glaseado de colores y toppings variados, perfectos para el desayuno.',
    price: '$2.200',
    category: 'Dulces',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 6,
    name: 'Baguette Tradicional',
    description: 'Baguette francesa auténtica con corteza dorada y miga blanda, horneada varias veces al día.',
    price: '$2.000',
    category: 'Panes',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  }
])
</script>

