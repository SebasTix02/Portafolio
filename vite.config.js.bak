import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'
import modulepreload from 'vite-plugin-modulepreload'
import viteImagemin from 'vite-plugin-imagemin'

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? './' : './',
  plugins: [
    react(),
    modulepreload(),
    compression({ algorithm: 'brotliCompress' }),
    compression({ algorithm: 'gzip' }),
    viteImagemin({
      webp: { quality: 80 },
      svgo: { plugins: [{ removeViewBox: false }] }
    })
  ],
  build: {
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react':  ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-gsap':   ['gsap'],
          'vendor-three':  ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-d3':     ['d3', 'd3-force', 'd3-selection', 'd3-drag', 'd3-zoom', 'd3-scale'],
          'feature-terminal':    ['./src/components/Hero/Terminal'],
          'feature-skill-graph': ['./src/components/Skills/SkillGraph'],
          'feature-3d-cards':    ['./src/components/Projects/Card3D'],
        },
        chunkFileNames:  'assets/js/[name]-[hash].js',
        entryFileNames:  'assets/js/[name]-[hash].js',
        assetFileNames:  'assets/[ext]/[name]-[hash].[ext]',
      }
    },
    chunkSizeWarningLimit: 500,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion'],
    exclude: ['three', 'd3'],
  }
})
