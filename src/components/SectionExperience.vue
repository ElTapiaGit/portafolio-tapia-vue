<script setup>

</script>
<template>
    <section id="experiencia" class="bg-secondary py-16 md:py-22 overflow-hidden">
        <div class="container mx-auto px-4">
            <div class="text-center" data-aos="fade-up">
                <h2 class="text-3xl md:text-4xl font-bold text-dark">Experiencia Profesional</h2>
                <p class="text-lg text-dark-secondary mt-2">
                    Mi trayectoria en proyectos reales y de imapacto.
                </p>
                <div class="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>

            <div
                class="mt-12 md:mt-16 flex flex-col md:flex-row bg-white rounded-lg shadow-xl overflow-hidden"
                data-aos="fade-in"
                data-aos-delay="100"
            >
                <div class="w-full md:w-1/2">
                    <img src="/asset/images/experiencia.webp" alt="Sistema de inventario" class="w-full h-full object-cover">
                </div>

                <div class="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h3 class="text-2xl font-semibold text-primary">
                        Desarrollo de Sistemas Web de Gestion de inventario
                    </h3>
                    <ul class="text-dark-secondary mt-4 space-y-2">
                        <li><strong>Institucion:</strong> Universidad Privada Boliviana</li>
                        <li><strong>Rol:</strong> Desarrollador Full Stack</li>
                        <li><strong>Duracion:</strong> Febrero 2024 - Julio 2024</li>
                    </ul>

                    <p class="text-dark-secondary leading-relaxed mt-6">
                        Desarrollé desde cero un sistema completo de inventario para la universidad, incorporando lector de código de barras. 
                        Realicé todo el proceso: desde el análisis y diseño en Figma, hasta la implementación en Laravel y MySQL, 
                        incluyendo pruebas y despliegue final.
                    </p>

                    <div class="mt-6">
                        <h4 class="font-semibold text-dark mb-3">🛠 Tecnologías Utilizadas:</h4>
                        <div class="flex flex-wrap gap-2">
                        <span class="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">PHP</span>
                        <span class="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">Laravel 10</span>
                        <span class="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">MySQL</span>
                        <span class="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">JavaScript</span>
                        <span class="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">Bootstrap 5</span>
                        <span class="bg-pink-100 text-pink-800 text-sm font-medium px-3 py-1 rounded-full">Figma</span>
                        </div>
                    </div>
                    <p class="text-dark-secondary italic mt-6">
                        📜 Certificado firmado y sellado por el rector.
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>
<style scoped>
img {
    min-height: 300px;
}
</style>
