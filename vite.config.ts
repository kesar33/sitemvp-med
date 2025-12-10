// Конфигурация Vite. 
// Здесь можно менять путь билда, алиасы и плагины. Подробные комментарии оставлены для простой ручной поддержки.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Порт локального сервера разработки
    open: true  // Авто-открытие браузера при запуске `npm run dev`
  },
  resolve: {
    alias: {
      '@': '/src' // Удобный алиас на папку src
    }
  }
})
