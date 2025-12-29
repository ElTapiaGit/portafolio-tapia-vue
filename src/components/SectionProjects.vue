<script setup>
import { ref } from 'vue'

// colores para las tecnologias
const techColorMap = {
    // Verdes
    'Node.js': 'bg-green-100 text-green-800',
    'MongoDB': 'bg-green-100 text-green-800',
    'Vue.js': 'bg-green-100 text-green-800',

    // Azules
    'Flutter': 'bg-blue-100 text-blue-800',
    'CSS': 'bg-blue-100 text-blue-800',
    'PostgreSQL': 'bg-blue-100 text-blue-800',
    'MySQL': 'bg-blue-100 text-blue-800',
    'React': 'bg-blue-100 text-blue-800', 
    
    // Amarillos/Naranjas
    'JavaScript': 'bg-yellow-100 text-yellow-800',
    'HTML': 'bg-orange-100 text-orange-800',
    'JWT': 'bg-orange-100 text-orange-800',
    'Firebase': 'bg-orange-100 text-orange-800',

    // Rojos/Rosas
    'Laravel': 'bg-red-100 text-red-800',
    'Pinia': 'bg-red-100 text-red-800',
    
    // Morados
    'Bootstrap': 'bg-purple-100 text-purple-800',
    'PHP': 'bg-purple-100 text-purple-800',
    
    // Grises/Otros
    'WebSocket': 'bg-gray-100 text-gray-800',
    'Express': 'bg-gray-100 text-gray-800',
    'Figma': 'bg-pink-100 text-pink-800',
    'SQLite': 'bg-gray-100 text-gray-800',
    
    'default': 'bg-gray-100 text-gray-800' 
}

// definimos los proyectos en array
const projects = ref([
    {
        title: 'Finance Local - Finanzas Personales', // ¡NUEVO PROYECTO!
        description: 'App móvil offline-first para control de gastos e ingresos. Incluye análisis de datos con Firebase y gráficos estadísticos en tiempo real.',
        role: 'Desarrollador Móvil (Flutter)',
        technologies: ['Flutter', 'SQLite', 'Firebase'],
        imageUrl: '/asset/images/proyect-finance.png', // Asegúrate de guardar la imagen generada aquí
        repoUrl: 'https://github.com/ElTapiaGit/FinanceLocal', // ¡SUBELO A GITHUB!
        demoUrl: '#', // Pondremos el link de Play Store aquí cuando esté lista
        status: 'Beta en Play Store'
    },
    {
        title: 'App Movil de Gestion de Entrenamientos',
        description: 'Facilita la gestion de rutinas y planes de alimentacion entre instructores y alumnos, incluyendo historial de progreso y alertas.',
        role: 'Desarrollador Frontend y Backend',
        technologies: ['Flutter', 'Node.js', 'MongoDB'],
        imageUrl: '/asset/images/proyect-gym.webp',
        repoUrl: 'https://github.com/ElTapiaGit/FrontendFlutter',
        status: 'En desarrollo'
    },
    {
        title: 'Plataforma de Chat para Introvertidos',
        description: 'Chat con retos aleatorios (ej. "solo emojis") para fomentar la interacción de forma lúdica y divertida.',
        role: 'Desarrollador Full Stack',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'PostgreSQL', 'WebSocket'],
        imageUrl: '/asset/images/proyect-chat.webp',
        repoUrl: 'https://github.com/ElTapiaGit/FrontendFlutter',
        status: 'En desarrollo'
    },
    {
        title: 'Backend Supermercado (Punto de Venta)',
        description: 'API RESTful para sistema de punto de venta con control de stock, ventas y autenticación de usuarios por roles.',
        role: 'Desarrollador Backend',
        technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
        imageUrl: '/asset/images/proyect-api.webp', 
        repoUrl: 'https://github.com/ElTapiaGit/tu-repo-backend', 
        status: 'Pruebas Finales'
    },
    {
        title: 'Frontend Supermercado (Punto de Venta)',
        description: 'Interfaz de usuario en Vue.js para consumir la API del POS, permitiendo gestionar inventario y realizar ventas.',
        role: 'Desarrollador Frontend',
        technologies: ['Vue.js', 'TailwindCSS', 'Pinia'], 
        imageUrl: '/asset/images/proyect-frontend.webp',
        repoUrl: 'https://github.com/ElTapiaGit/tu-repo-frontend', 
        status: 'En desarrollo'
    }
])
</script>

<template>
    <section id="proyectos" class="bg-white py-16 md:py-24 overflow-hidden">
        <div class="container mx-auto px-4">
            <div class="text-center" data-aos="fade-up">
                <h2 class="text-3xl md:text-4xl font-bold text-dark">
                    Proyectos Destacados
                </h2>
                <p class="text-lg text-dark-secondary mt-2">
                    Una muestra de mi trabajo y habilidades en acción.
                </p>
                <div class="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 md:mt-16">
                <div
                    v-for="project in projects"
                    :key="project.title"
                    class="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                    data-aos="fade-up"
                    :data-aos-delay="(projects.indexOf(project) % 2 + 1) * 200"
                >
                    <img 
                        :src="project.imageUrl" 
                        :alt="project.title"
                        class="w-full h-56 object-cover"
                    >

                    <div class="p-6 flex flex-col flex-grow">
                        <h3 class="text-2xl text-center font-semibold text-dark mb-3">
                            {{ project.title }}
                        </h3>
                        <p class="text-dark-secondary leading-relaxed mb-4">
                            {{ project.description }}
                        </p>
                        <p class="text-dark-secondary mb-4"><strong>Rol:</strong> {{ project.role }}</p>
                        
                        <div class="mb-4">
                            <h4 class="font-semibold text-dark mb-3">🛠 Tecnologías:</h4>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="tech in project.technologies" 
                                    :key="tech"
                                    class="text-sm font-medium px-3 py-1 rounded-full"
                                    :class="techColorMap[tech] || techColorMap.default"
                                >
                                    {{ tech }}
                                </span>
                            </div>
                        </div>

                        <div class="mt-auto flex flex-col gap-3">
                            <div class="flex justify-between items-center flex-wrap gap-2">
                                <a 
                                    v-if="project.repoUrl"
                                    :href="project.repoUrl" 
                                    target="_blank" 
                                    class="font-medium text-dark-secondary hover:text-primary transition-colors flex items-center gap-1"
                                >
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.167 6.839 9.492.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.951 0-1.093.39-1.988 1.03-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.026 2.747-1.026.546 1.379.202 2.398.1 2.65.64.7 1.03 1.595 1.03 2.688 0 3.85-2.339 4.695-4.566 4.942.359.309.678.92.678 1.85 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10Z" clip-rule="evenodd" />
                                    </svg>
                                    Ver repositorio
                                </a>

                                <a 
                                    v-if="project.demoUrl"
                                    :href="project.demoUrl" 
                                    target="_blank" 
                                    class="font-medium text-primary hover:text-primary-hover transition-colors flex items-center gap-1"
                                >
                                    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,12.5L17.38,15.69L15.29,13.6L17.38,11.5L20.3,14.68C20.82,15.2 21.5,15.2 22,14.68L20.3,12.5M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" />
                                    </svg>
                                    Play Store
                                </a>
                            </div>
                            
                            <div class="text-right">
                                <span class="text-sm font-medium bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full inline-block">
                                    {{ project.status }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>
<style scoped>
/* Estilo para que la imagen de la tarjeta mantenga su proporción */
.h-56 {
  height: 14rem;
}
</style>
