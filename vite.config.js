import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        modelos: resolve(__dirname, 'src/pages/modelos.html'),
        contacto: resolve(__dirname, 'src/pages/contacto.html'),
      }
    }
  }
})