import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // This is the new v4 plugin

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss()],
  server:{
    open: true,
    port: 4000,
  }
})
