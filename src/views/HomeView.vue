<template>
  <div class="min-h-screen">
    <Header />
    <main>
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <GallerySection />
      <HoursSection />
      <ContactSection />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from '../components/Layout/Header.vue'
import Footer from '../components/Layout/Footer.vue'
import HeroSection from '../components/Sections/HeroSection.vue'
import ProductsSection from '../components/Sections/ProductsSection.vue'
import AboutSection from '../components/Sections/AboutSection.vue'
import GallerySection from '../components/Sections/GallerySection.vue'
import HoursSection from '../components/Sections/HoursSection.vue'
import ContactSection from '../components/Sections/ContactSection.vue'
</script>

