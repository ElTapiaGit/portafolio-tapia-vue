<script setup>
import { ref } from 'vue'

const services = ref([
    {
        title: 'Desarrollo Web',
        description: 'Creo sistemas web robustos y a medida, desde aplicaciones complejas hasta sitios de alto impacto, enfocándome en el rendimiento y la escalabilidad.',
        iconPath: "M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z",
        subServices: ['Sistemas de Gestión (Full Stack)', 'Desarrollo de APIs (Backend)', 'Interfaces Interactivas (Frontend)']
    },
    {
        title: 'Desarrollo Móvil',
        description: 'Transformo tus ideas en aplicaciones móviles fluidas y funcionales para Android e iOS, utilizando tecnologías modernas para una experiencia de usuario nativa.',
        iconPath: "M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
        subServices: ['Aplicaciones Híbridas (Flutter)', 'Conexión con APIs', 'Diseño Responsivo y Nativo'],
        certification: 'Google Play Academy Certified'
    }
])
</script>
<template>
    <section id="servicios" class="bg-white py-16 md:py-24 overflow-hidden">
        <div class="container mx-auto px-4">
            <div class="text-center" data-aos="fade-up">
                <h2 class="text-3xl md:text-4xl font-bold text-dark">Mis Servicios</h2>

                <p class="text-lg md:text-4xl font-bold text-dark">
                    Soluciones a medida para tus necesidades digitales.
                </p>

                <div class="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 md:mt-16">
                <div
                    v-for="service in services"
                    :key="service.title"
                    class="flex flex-col text-center p-8 bg-white rounded-lg shadow-xl border-t-4 border-primary transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                    data-aos="fade-up"
                    :data-aos-delay="services.indexOf(service) * 200 + 200"
                >
                    <div class="flex flex-col items-center flex-grow">
                        <div class="p-4 bg-secondary rounded-full">
                            <svg class="w-10 h-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" :d="service.iconPath" />
                            </svg>
                        </div>

                        <h3 class="text-2xl font-semibold text-dark mt-6 mb-3">
                            {{ service.title}}
                        </h3>
                        <p class="text-dark-secondary leading-relaxed">
                            {{ service.description }}
                        </p>

                        <div v-if="service.certification" class="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-lg text-sm font-bold text-blue-700">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                            {{ service.certification }}
                        </div>
                    </div>

                    <div class="flex flex-wrap justify-center gap-2 mt-6 pt-6 border-t border-gray-200">
                        <span 
                            v-for="sub in service.subServices"
                            :key="sub"
                            class="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full"
                        >
                            {{ sub }}
                        </span>
                    </div>
                    
                </div>
            </div>
        </div>
    </section>
</template>
<style scoped>
</style>
