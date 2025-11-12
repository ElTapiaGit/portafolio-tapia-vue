/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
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

