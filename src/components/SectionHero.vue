<script></script>
<template>
    <section id="perfil" class="container mx-auto px-4 py-16 md:py-24 overflow-hidden">
        <div class="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
            <div class="w-full md:w-2/5 flex justify-center relative" data-aos="fade-zoom" data-aos-delay="200">
                <img src="/asset/images/perfil-remove.webp" alt="Perfil" 
                    class="max-w-xs w-full h-auto object-cover rounded-full shadow-xl border-8 border-white"
                >

                <img src="/asset/icons/node.svg" alt="Node.js" 
                    class="w-16 h-16 absolute top-0 left-10 z-0 opacity-80 animate-float"
                    style="animation-delay: 0s;"
                >
                <img src="/asset/icons/laravel.svg" alt="Laravel" 
                    class="w-16 h-16 absolute bottom-0 left-4 z-0 opacity-80 animate-float"
                    style="animation-delay: 1s;"
                >
                <img src="/asset/icons/bootstrap.svg" alt="HTML" 
                    class="w-16 h-16 absolute top-1/2 left-1 z-0 opacity-80 animate-float"
                    style="animation-delay: 1.2s;"
                >
                <img src="/asset/icons/flutter.svg" alt="Flutter" 
                    class="w-16 h-16 absolute bottom-0 right-8 z-0 opacity-80 animate-float"
                    style="animation-delay: 1s;"
                >
                
                <img src="/asset/icons/mysql-2.svg" alt="MySQL" 
                    class="w-16 h-16 absolute top-2 right-10 z-0 opacity-80 animate-float"
                    style="animation-delay: 0.5s;"
                >
                <img src="/asset/icons/mongodb.svg" alt="MongoDB" 
                    class="w-16 h-16 absolute top-1/2 right-1 z-0 opacity-80 animate-float"
                    style="animation-delay: 1.3s;"
                >
            </div>

            <div class="w-full md:w-3/5 text-center md:text-left" data-aos="fade-right">
                <h1 class="text-4xl md:text-5xl font-bold text-dark">Jhon Eligio Tapia Vargas</h1>
                <h2 class="text-2xl md:text-3xl font-semibold text-primary mt-2 h-16 md:h-9">
                    Ingeniero de Sistemas - Desarrollador Full Stack
                </h2>

                <p class="text-lg text-dark-secondary mt-6 italic">
                    "Innovo, desarrollo y protejo con código. Comprometido con soluciones reales y seguras. 
                    Si estás buscando a alguien que no solo programe, sino que entienda el contexto, 
                    se comunique con claridad y proponga soluciones viables, soy esa persona."
                </p>

                <div class="mt-8 flex justify-center md:justify-start items-center gap-4">
                    <a href="https://github.com/ElTapiaGit" target="_blank" class="text-dark-secondary hover:text-primary transition-transform duration-300 hover:scale-110">
                        <img src="/asset/icons/github.svg" alt="GitHub" class="w-8 h-8" />
                    </a>
                    <a href="mailto:tapiajhon111@gmail.com" target="_blank" class="text-dark-secondary hover:text-primary transition-transform duration-300 hover:scale-110">
                        <img src="/asset/icons/email.svg" alt="Correo Electrónico" class="w-8 h-8" />
                    </a>
                    <a href="https://wa.me/59174303370" target="_blank" class="text-dark-secondary hover:text-primary transition-transform duration-300 hover:scale-110">
                        <img src="/asset/icons/whatsapp.svg" alt="WhatsApp" class="w-8 h-8" />
                    </a>

                    <a 
                        href="/asset/docs/cv-Jhon-Tapia.pdf" 
                        target="_blank" 
                        class="ml-4 px-6 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105"
                    >
                        CV Download
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
<style scoped>
/* Animación de flotar para los iconos */
@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
  100% {
    transform: translateY(0px);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}
</style>