// =============================================================================
// vite.config.js — Configuration de Vite, l'outil qui lance le serveur de
// développement (npm run dev) et fabrique la version de production (npm run build).
// =============================================================================

import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
// Plugin Tailwind : génère le CSS au moment du build, avec seulement les classes utilisées
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Compile les composants monofichiers (.vue)
    vue(),
    // Outils de développement Vue (bouton en bas de page) : actifs seulement avec npm run dev
    vueDevTools(),
    // Branche Tailwind dans la chaîne de fabrication (voir aussi @import dans main.css)
    tailwindcss(),   
  ],
  // Alias : « @ » désigne le dossier src (ex. : import ... from '@/stores/bestiary')
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
