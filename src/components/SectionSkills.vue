<script setup>
// Aquí definimos las habilidades en un array para usarlas con v-for.
// Esto es mucho más limpio que escribir 14 etiquetas <img> a mano.
const categories = [
    { key: 'frontend', title: 'Frontend' },
    { key: 'backend_db', title: 'Backend y Bases de Datos' },
    { key: 'mobile_tools', title: 'Móvil y Herramientas' },
];

const techSkills = [
    //Frontend
    { name: 'Vue.js', file: 'Vue.js.svg', category: 'frontend' },
    { name: 'HTML', file: 'html.svg', category: 'frontend' },
    { name: 'CSS', file: 'css.svg', category: 'frontend' },
    { name: 'JavaScript', file: 'js2.svg', category: 'frontend' },
    { name: 'Bootstrap', file: 'bootstrap.svg', category: 'frontend' },
    //Backend y Bases de Datos
    { name: 'Node.js', file: 'node.svg', category: 'backend_db' },
    { name: 'PHP', file: 'php.svg', category: 'backend_db' },
    { name: 'Laravel', file: 'laravel.svg', category: 'backend_db' },
    { name: 'MySQL', file: 'mysql-2.svg', category: 'backend_db' },
    { name: 'PostgreSQL', file: 'postgresql-1.svg', category: 'backend_db' },
    { name: 'MongoDB', file: 'mongodb.svg', category: 'backend_db' },
    //mobile y herramientas
    { name: 'Flutter', file: 'flutter.svg', category: 'mobile_tools' },
    { name: 'Git', file: 'git.svg', category: 'mobile_tools' },
    { name: 'Postman', file: 'postman.svg', category: 'mobile_tools' },
    { name: 'Figma', file: 'figma.svg', category: 'mobile_tools' },
];

const skillsByCategory = (categoryKey) => {
  return techSkills.filter(skill => skill.category === categoryKey);
}

// Lista de Soft Skills
const softSkills = [
    'Pensamiento crítico y resolución de problemas',
    'Trabajo en equipo y colaboración',
    'Adaptabilidad y aprendizaje continuo',
    'Gestión del tiempo',
    'Proactividad e iniciativa',
    'Atención al detalle'
];
</script>

<template>
    <section id="habilidades" class="bg-secondary py-16 md:py-24 overflow-hidden">
    
        <div class="container mx-auto px-4">

            <div class="text-center" data-aos="fade-up">
                <h2 class="text-3xl md:text-4xl font-bold text-dark">
                    Mis Habilidades Técnicas
                </h2>
                <p class="text-lg text-dark-secondary mt-2">
                    Las herramientas que uso para construir soluciones.
                </p>
                <div class="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="max-w-6xl mx-auto mt-12 md:mt-16 space-y-12">
                <div v-for="category in categories" :key="category.key" 
                    data-aos="fade-up" data-aos-delay="200"
                >
                    <h3 class="text-2xl font-semibold text-dark mb-6 text-center">
                        {{ category.title }}
                    </h3>

                    <div class="flex flex-wrap justify-center gap-4 md:gap-6">
                        <div v-for="(skill, index) in skillsByCategory(category.key)"
                            :key="skill.name"
                            class="w-36 bg-white rounded-lg shadow-md p-4 flex flex-col items-center justify-center gap-3 transition-transform duration-300 transform hover:scale-110 hover:shadow-lg"
                            data-aos="zoom-in" 
                            :data-aos-delay="(index % 6) * 100"
                        >
                            <img 
                                :src="`/asset/icons/${skill.file}`" 
                                :alt="skill.name"
                                :title="skill.name"
                                class="w-12 h-12 md:w-16 md:h-16"
                            >
                            <span class="text-sm font-medium text-dark-secondary text-center">{{ skill.name }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div 
                class="max-w-3xl mx-auto mt-16 md:mt-20"
                data-aos="fade-up"
                data-aos-delay="400"
            >
                <h3 class="text-center text-2xl font-semibold text-dark mb-8">
                    Habilidades Blandas
                </h3>
                <ul class="flex flex-wrap justify-center gap-4">
                    <li 
                        v-for="skill in softSkills"
                        :key="skill"
                        class="bg-white text-dark-secondary font-medium px-4 py-2 rounded-lg shadow-md flex items-center gap-2"
                    >
                        <svg class="w-5 h-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        {{ skill }}
                    </li>
                </ul>
            </div>

        </div>
    </section>
</template>

<style scoped>
img {
  object-fit: contain;
}
</style>