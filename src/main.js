import './assets/main.css' //nuestro Tailwind

import { createApp } from 'vue'
import App from './App.vue'

// Importación de AOS 
import AOS from 'aos'
import 'aos/dist/aos.css' // Importa los estilos CSS de AOS

const app = createApp(App)

// Inicialización de AOS 
AOS.init({
  duration: 1500, // duración de animación en ms
  once: false, // si la animación debe ocurrir solo una vez
})

app.mount('#app')
