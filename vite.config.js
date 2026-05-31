import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Canvia 'edat-antiga-quiz' pel nom del teu repositori de GitHub
export default defineConfig({
  plugins: [react()],
  base: './',
})
