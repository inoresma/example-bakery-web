<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label for="name" class="block text-sm font-medium text-text mb-2">
          Nombre completo *
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="w-full px-4 py-3 rounded-lg border-2 border-primary/20 focus:border-primary focus:outline-none transition-colors bg-white"
          :class="{ 'border-red-500': errors.name }"
        />
        <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
      </div>
      
      <div>
        <label for="email" class="block text-sm font-medium text-text mb-2">
          Email *
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="w-full px-4 py-3 rounded-lg border-2 border-primary/20 focus:border-primary focus:outline-none transition-colors bg-white"
          :class="{ 'border-red-500': errors.email }"
        />
        <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
      </div>
    </div>
    
    <div>
      <label for="phone" class="block text-sm font-medium text-text mb-2">
        Teléfono
      </label>
      <input
        id="phone"
        v-model="form.phone"
        type="tel"
        class="w-full px-4 py-3 rounded-lg border-2 border-primary/20 focus:border-primary focus:outline-none transition-colors bg-white"
      />
    </div>
    
    <div>
      <label for="message" class="block text-sm font-medium text-text mb-2">
        Mensaje *
      </label>
      <textarea
        id="message"
        v-model="form.message"
        rows="5"
        required
        class="w-full px-4 py-3 rounded-lg border-2 border-primary/20 focus:border-primary focus:outline-none transition-colors bg-white resize-none"
        :class="{ 'border-red-500': errors.message }"
      ></textarea>
      <p v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</p>
    </div>
    
    <div v-if="submitSuccess" class="bg-green-100 border-2 border-green-500 text-green-700 px-4 py-3 rounded-lg">
      ¡Gracias por contactarnos! Te responderemos pronto.
    </div>
    
    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ isSubmitting ? 'Enviando...' : 'Enviar Mensaje' }}
    </button>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)

const validateForm = () => {
  let isValid = true
  
  errors.name = ''
  errors.email = ''
  errors.message = ''
  
  if (!form.name.trim()) {
    errors.name = 'El nombre es requerido'
    isValid = false
  } else if (form.name.trim().length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres'
    isValid = false
  }
  
  if (!form.email.trim()) {
    errors.email = 'El email es requerido'
    isValid = false
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      errors.email = 'El email no es válido'
      isValid = false
    }
  }
  
  if (!form.message.trim()) {
    errors.message = 'El mensaje es requerido'
    isValid = false
  } else if (form.message.trim().length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres'
    isValid = false
  }
  
  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }
  
  isSubmitting.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  submitSuccess.value = true
  isSubmitting.value = false
  
  Object.assign(form, {
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  
  setTimeout(() => {
    submitSuccess.value = false
  }, 5000)
}
</script>

