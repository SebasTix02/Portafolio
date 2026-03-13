import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [
    react()
  ],
  build: {
    target: 'es2015',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react':  ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-gsap':   ['gsap'],
          'vendor-three':  ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-d3':     ['d3', 'd3-force', 'd3-selection', 'd3-drag', 'd3-zoom', 'd3-scale'],
        }
      }
    }
  }
})
