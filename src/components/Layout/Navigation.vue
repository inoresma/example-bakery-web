<template>
  <ul 
    :class="[
      'flex items-center space-x-1',
      isMobile ? 'flex-col space-y-2 space-x-0' : 'space-x-6'
    ]"
  >
    <li v-for="item in navItems" :key="item.id">
      <a
        :href="item.href"
        @click="handleClick"
        :class="[
          'px-4 py-2 rounded-lg transition-all duration-300 font-medium',
          isMobile 
            ? (isScrolled ? 'text-text hover:bg-primary hover:text-white w-full text-center' : 'text-white hover:bg-white/20 hover:text-white w-full text-center drop-shadow-md')
            : (isScrolled ? 'text-text hover:text-primary hover:bg-cream' : 'text-white hover:text-white hover:bg-white/10 drop-shadow-md')
        ]"
      >
        {{ item.label }}
      </a>
    </li>
  </ul>
</template>

<script setup>
const props = defineProps({
  isScrolled: {
    type: Boolean,
    default: false
  },
  isMobile: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const navItems = [
  { id: 1, label: 'Inicio', href: '#inicio' },
  { id: 2, label: 'Productos', href: '#productos' },
  { id: 3, label: 'Nosotros', href: '#nosotros' },
  { id: 4, label: 'Galería', href: '#galeria' },
  { id: 5, label: 'Horarios', href: '#horarios' },
  { id: 6, label: 'Contacto', href: '#contacto' }
]

const handleClick = (event) => {
  const href = event.target.getAttribute('href')
  if (href && href.startsWith('#')) {
    event.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }
  if (props.isMobile) {
    emit('close')
  }
}
</script>

