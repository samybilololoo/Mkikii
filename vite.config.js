import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],

  // AJOUTER cette section pour forcer la pré-optimisation des dépendances.
  optimizeDeps: {
    // Liste des paquets qui posent problème (ici, Leaflet est un suspect)
    include: ['leaflet'], 
  },
})