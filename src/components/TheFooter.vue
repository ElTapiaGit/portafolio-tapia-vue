<script setup>
import { ref } from 'vue'
import emailjs from '@emailjs/browser'

// Esto nos permite "vincularlos" con los inputs usando 'v-model'.
const nombre = ref('')
const correo = ref('')
const mensaje = ref('')

// Un 'ref' para manejar el estado de envío (Ej. "Enviando...")
const estaEnviando = ref(false)
const mensajeEnviado = ref(false)
const errorMensaje = ref('')

// Validación simple de email 
const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(String(email).toLowerCase())
}

const enviarFormulario = async () => {
    errorMensaje.value = '' //limpiar errores previos
    
    if (!nombre.value || !correo.value || !mensaje.value) {
        errorMensaje.value = 'Por favor, completa todos los campos.'
        return
    }
    if (!isValidEmail(correo.value)) {
        errorMensaje.value = 'Por favor, introduce un correo valido.'
        return
    }

    estaEnviando.value = true
    const templateParams = {
        nombre: nombre.value,
        correo: correo.value,
        mensaje: mensaje.value,
    }

    try {
        // ¡Reemplaza con tus IDs de EmailJS!
        await emailjs.send(
        'service_nh3ectm',      // <-- Tu Service ID (De EmailJS)
        'template_64wz02y',   // <-- Tu Template ID (De EmailJS)
        templateParams,
        '8821D27om70dn8NM_'  
        )

        // Éxito
        mensajeEnviado.value = true
        nombre.value = ''
        correo.value = ''
        mensaje.value = ''
        
        // Ocultar mensaje de éxito después de 3 segundos
        setTimeout(() => {
        mensajeEnviado.value = false
        }, 3000)

    } catch (error) {
        // Error
        console.error('ERROR AL ENVIAR CON EMAILJS:', error)
        errorMensaje.value = 'Error al enviar. Inténtalo más tarde.'
    } finally {
        // Esto se ejecuta siempre (en éxito o error)
        estaEnviando.value = false
    }
}
</script>

<template>
    <footer id="contacto" class="bg-dark text-gray-300 py-16 md:py-24 overflow-hidden">
    
        <div class="container mx-auto px-4">

            <div class="text-center" data-aos="fade-up">
                <h2 class="text-3xl md:text-4xl font-bold text-white">
                    Trabajemos Juntos
                </h2>
                <p class="text-lg text-gray-400 mt-2">
                    ¿Tienes una idea o un proyecto? Contáctame.
                </p>
                <div class="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="flex flex-col md:flex-row gap-12 md:gap-16 mt-12 md:mt-16">

                <div class="w-full md:w-1/2" data-aos="fade-right" data-aos-delay="200">
                    <h3 class="text-2xl font-semibold text-white mb-4">
                        Contáctame
                    </h3>
                    <p class="leading-relaxed mb-6">
                        Me destaco por mi responsabilidad, proactividad y actitud resolutiva. 
                        Estoy abierto a nuevas oportunidades y proyectos innovadores. 
                        ¡Envíame un mensaje!
                    </p>
          
                    <div class="flex items-center gap-6">
                        <a href="https://github.com/ElTapiaGit" target="_blank" class="text-gray-300 hover:text-primary transition-transform duration-300 hover:scale-110">
                            <img src="/asset/icons/github.svg" alt="GitHub" class="w-8 h-8" />
                        </a>
                        <a href="mailto:tapiajhon111@gmail.com" target="_blank" class="text-gray-300 hover:text-primary transition-transform duration-300 hover:scale-110">
                            <img src="/asset/icons/email.svg" alt="Correo Electrónico" class="w-8 h-8" />
                        </a>
                        <a href="https://wa.me/59174303370" target="_blank" class="text-gray-300 hover:text-primary transition-transform duration-300 hover:scale-110">
                            <img src="/asset/icons/whatsapp.svg" alt="WhatsApp" class="w-8 h-8" />
                        </a>
                    </div>
                </div>

                <div class="w-full md:w-1/2" data-aos="fade-left" data-aos-delay="400">
                    <h3 class="text-2xl font-semibold text-white mb-4">
                        Envíame un mensaje directo
                    </h3>
          
                    <form @submit.prevent="enviarFormulario" class="space-y-6">
                    
                        <div>
                            <label for="nombre" class="block text-sm font-medium text-gray-300 mb-1">Nombre</label>
                            <input 
                                v-model="nombre"
                                type="text" 
                                id="nombre" 
                                name="nombre"
                                class="w-full px-4 py-3 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Tu nombre completo"
                                :disabled="estaEnviando"
                            >
                        </div>
            
                        <div>
                            <label for="correo" class="block text-sm font-medium text-gray-300 mb-1">Correo Electrónico</label>
                            <input 
                                v-model="correo"
                                type="email" 
                                id="correo" 
                                name="correo"
                                class="w-full px-4 py-3 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="tu@correo.com"
                                :disabled="estaEnviando"
                            >
                        </div>

                        <div>
                            <label for="mensaje" class="block text-sm font-medium text-gray-300 mb-1">Mensaje</label>
                            <textarea 
                                v-model="mensaje"
                                id="mensaje" 
                                name="mensaje" 
                                rows="4"
                                class="w-full px-4 py-3 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Cuéntame sobre tu proyecto..."
                                :disabled="estaEnviando"
                            ></textarea>
                        </div>
            
                        <div class="flex justify-between items-center flex-wrap gap-2">
                            <button 
                                type="submit"
                                :disabled="estaEnviando"
                                class="px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed"
                            >
                                <span v-if="!estaEnviando">Enviar Mensaje</span>
                                <span v-else>Enviando...</span>
                            </button>
                
                            <!-- Mensajes que aparecen y desaparecen -->
                            <span v-if="mensajeEnviado" class="text-green-400">¡Mensaje enviado con éxito!</span>
                            <span v-if="errorMensaje" class="text-red-400 font-medium">{{ errorMensaje }}</span>
                        </div>

                    </form>
                </div>
            </div> 
            <div class="mt-16 md:mt-24 pt-8 border-t border-gray-700 text-center">
                <p class="text-gray-400">
                    &copy; 2025 ElTapia. Todos los derechos reservados.
                </p>
            </div>
        </div>
    </footer>
</template>

<style scoped>
/* Estilos para los inputs del formulario en fondo oscuro */
.bg-gray-800::placeholder {
  color: #9ca3af; 
}
</style>