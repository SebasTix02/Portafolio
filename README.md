# ⚡ Mateo Tixilema — Digital Portfolio

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen.svg)](https://SebasTix02.github.io/Portafolio)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB.svg)](https://react.dev/)

Una Single Page Application (SPA) de alto rendimiento diseñada para presentar mi trayectoria como **Software Developer & Data Engineer**. Este proyecto combina una estética premium con optimizaciones técnicas avanzadas para garantizar una experiencia de usuario fluida y reactiva.

🔗 **Accede al portafolio aquí:** [https://SebasTix02.github.io/Portafolio](https://SebasTix02.github.io/Portafolio)

---

## 🛠️ Tecnologías y Arquitectura

La aplicación está construida sobre un stack moderno enfocado en la velocidad y la interactividad:

- **Core:** [React 18](https://react.dev/) con [Vite](https://vitejs.dev/) para un desarrollo y build ultrarrápido.
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) para un diseño responsivo y [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) para efectos visuales complejos (Glassmorphism, Neomorfismo).
- **Animaciones:**
  - [Framer Motion](https://www.framer.com/motion/) (utilizando `LazyMotion` y componentes `m`) para transiciones de UI eficientes.
  - [GSAP](https://gsap.com/) + `ScrollTrigger` para narrativas visuales basadas en el scroll.
- **Visualización y 3D:**
  - [Three.js](https://threejs.org/) (vía `@react-three/fiber`) para fondos animados y elementos interactivos.
  - [D3.js](https://d3js.org/) para el grafo de habilidades basado en simulaciones de fuerza física.

---

## 🚀 Optimizaciones de Rendimiento

Este portafolio ha sido optimizado bajo estándares de "Elite Performance":

- **Bundle Optimization:** Implementación de `LazyMotion` para reducir el peso inicial del JS. División de código (Code Splitting) manual para cargar bibliotecas pesadas (Three, D3, GSAP) solo cuando son necesarias.
- **Runtime Efficiency:**
  - **RAF Cursor:** Cursor personalizado movido mediante `requestAnimationFrame` para eliminar latencia.
  - **Simulation Pausing:** La simulación del Skill Graph se detiene automáticamente cuando no está en pantalla para ahorrar CPU.
  - **Compositor Thread:** Animaciones críticas ejecutadas en el hilo del compositor (usando `transform` y `opacity`) para mantener 60 FPS estables.
- **Assets:** Soporte para imágenes WebP, compresión Gzip/Brotli y precarga de fuentes críticas.

---

## ✨ Características Principales

- 🌍 **Multilenguaje:** Soporte completo para Español e Inglés con persistencia de estado.
- 🌓 **Modo Oscuro/Claro:** Sistema de temas dinámico integrado con variables CSS.
- 📊 **Grafo de Skills interactivo:** Visualización basada en física para explorar tecnologías.
- 🃏 **Tarjetas 3D:** Efectos de perspectiva y reflejos metálicos optimizados para escritorio.
- 📱 **Diseño Ultra-Responsivo:** Adaptación fluida desde dispositivos móviles hasta pantallas Ultra-Wide.

---

## 📂 Instalación y Desarrollo

Si deseas ejecutar este proyecto localmente:

1. Clona el repositorio:
   ```bash
   git clone https://github.com/SebasTix02/Portafolio.git
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## 🚢 Despliegue

Para desplegar actualizaciones en GitHub Pages:

```bash
npm run deploy
```

---

*Desarrollado con ❤️ por Mateo Tixilema.*
