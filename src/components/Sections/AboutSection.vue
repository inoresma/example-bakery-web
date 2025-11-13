<template>
  <section id="nosotros" class="section-padding bg-white relative overflow-hidden">
    <div class="absolute top-0 right-0 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-secondary-light/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
    
    <div class="container-custom relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="order-2 lg:order-1">
          <div class="relative">
            <div class="absolute -inset-4 bg-primary/20 rounded-3xl transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Panadería tradicional"
              class="relative rounded-3xl shadow-2xl w-full h-[400px] sm:h-[500px] object-cover"
            />
          </div>
        </div>
        
        <div class="order-1 lg:order-2">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">Sobre Nosotros</span>
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-6">
            Tradición y <span class="text-primary">Pasión</span> en Cada Pieza
          </h2>
          <p class="text-lg text-text-light mb-6 leading-relaxed">
            Desde hace más de tres décadas, nuestra panadería ha sido un referente en la elaboración de pan artesanal. 
            Mantenemos viva la tradición familiar mientras innovamos con nuevas técnicas y sabores.
          </p>
          <p class="text-lg text-text-light mb-8 leading-relaxed">
            Cada mañana, nuestros maestros panaderos amasan con dedicación, utilizando ingredientes naturales 
            y procesos tradicionales que garantizan la calidad y el sabor auténtico en cada producto.
          </p>
          
          <div class="grid grid-cols-2 gap-6">
            <div class="bg-cream-light p-6 rounded-xl">
              <div class="text-3xl font-bold text-primary mb-2">30+</div>
              <div class="text-text-light">Años de Experiencia</div>
            </div>
            <div class="bg-cream-light p-6 rounded-xl">
              <div class="text-3xl font-bold text-primary mb-2">100+</div>
              <div class="text-text-light">Productos Únicos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

