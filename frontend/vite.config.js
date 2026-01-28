// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  server: {
    // Đặc biệt quan trọng cho Windows
    watch: {
      usePolling: true,
      interval: 1000,
      followSymlinks: false
    },
    hmr: {
      overlay: true,
      clientPort: 5173      // Port mặc định của Vite
    },
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      }
    }

  },
  
  css: {
    devSourcemap: true
  },
  
  // Clear screen khi có lỗi
  clearScreen: false
})