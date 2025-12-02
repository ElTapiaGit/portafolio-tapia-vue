<script setup>
// logica del componente (ej. para abrir/cerrar el menú móvil)
import { ref } from 'vue'
// variable 'isMobileMenuOpen' para saber si el menú móvil está abierto o no.
// 'ref(false)' significa que su valor inicial es 'falso' (cerrado)
const isMobileMenuOpen = ref(false);

// datos de navegacion
// definimos los enlaces como un array de obj.
const navLinks = ref([
    { text: 'Perfil', href: 'perfil'},
    { text: 'Sobre mi', href: 'sobremi'},
    { text: 'Servicios', href: 'servicios'},
    { text: 'Experiencia', href: 'experiencia'},
    { text: 'Proyectos', href: 'proyectos'},
    { text: 'Habilidades', href: 'habilidades'},
    { text: 'Contacto', href: 'contacto'},
])
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  
  if (element) {
    const headerOffset = 80; // Obtenemos la altura del header (aprox 80px)
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    })
  }
  
  // cerramos el menu movil si estaba abierto
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white shadow-md">
    
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#" @click.prevent="scrollToSection('perfil')" class="flex items-center"> 
            <img src="/asset/images/logo-2.png" alt="Jhon Tapia Logo" class="h-10 md:h-12">
        </a>
        <nav class="hidden md:flex space-x-6">
            <a 
                v-for="link in navLinks"
                :key="link.text"
                :href="`#${link.href}`"
                @click.prevent="scrollToSection(link.href)"
                class="font-medium text-dark-secondary hover:text-primary transition-colors duration-300 cursor-pointer"
            > {{ link.text }} </a>
        </nav>

        <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="md:hidden p-2 rounded-md text-dark hover:bg-gray-100 focus:outline-none"
            aria-label="Abrir menu"
        >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
        </button>
    </div>

    <nav v-if="isMobileMenuOpen" class="md:hidden bg-white shadow-lg absolute w-full">
        <a
            v-for="link in navLinks"
            :key="link.text"
            :href="`#${link.href}`"
            @click.prevent="scrollToSection(link.href)"
            class="block px-4 py-3 text-dark-secondary hover:bg-secondary transition-colors duration-300 cursor-pointer"
        >
            {{ link.text }}
        </a>
    </nav>
  </header>
</template>

<style scoped>

</style>