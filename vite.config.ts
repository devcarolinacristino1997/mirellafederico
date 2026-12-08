import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Inietta variabili e mixin ovunque, tranne nei file dentro 'abstracts'
        additionalData: (content, filename) => {
          if (filename.includes('abstracts')) return content;
          return `@use "@/assets/styles/abstracts" as *;\n${content}`;
        },
      },
    },
  },
})
