/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    //para controlar la visualizacion en pantallas
    container: {
      center: true, //centrara el contenedor automaticamente
      padding: {
        DEFAULT:  '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
      // Aquí está la magia: Redefinimos los límites
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px', // <-- Este será tu ANCHO MÁXIMO
        '2xl': '1280px', // <-- TRUCO: Aunque la pantalla sea 2xl, se queda en tamaño xl
      },
    },
    extend: {
      // paleta de colores
      colors: {
        'primary': '#0052cc', // Un azul profesional y fuerte (puedes cambiarlo)
        'primary-hover': '#003d99', // Un azul más oscuro para el 'hover'
        'secondary': '#f0f5ff', // Un azul muy claro para fondos (ej. hover)
        'dark': '#1e293b', // Un gris/negro suave para texto principal
        'dark-secondary': '#475569', // Un gris más claro para texto secundario
      }
    },
  },
  plugins: [],
}

