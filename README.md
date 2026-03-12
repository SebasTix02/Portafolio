# Portafolio — Mateo Sebastián Tixilema Merchán

Portafolio profesional SPA construido con React 18, Vite, Tailwind CSS, Framer Motion y GSAP.

## ⚡ Quick Start

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 🚀 Deploy

### GitHub Pages

1. Edita `vite.config.js` y cambia `base` si tu repo no está en la raíz:
   ```js
   base: '/nombre-del-repo/'
   ```

2. Ejecuta:
   ```bash
   npm run deploy
   ```
   Esto construye el proyecto y publica en la rama `gh-pages`.

### Vercel

1. Crea un archivo `vercel.json` en la raíz:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

2. Conecta tu repo en [vercel.com](https://vercel.com) — el deploy es automático.

## 🛠️ Stack

| Tech | Uso |
|------|-----|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS v3 | Estilos |
| Framer Motion | Animaciones UI |
| GSAP + ScrollTrigger | Animaciones scroll |
| Lucide React | Iconos |
| React Router v6 | HashRouter (GH Pages) |
| React Scroll | Navegación suave |
| React Tooltip | Tooltips en skills |

## 📂 Estructura

```
src/
  components/     → Todos los componentes UI
  data/           → portfolio.js (datos del candidato)
  hooks/          → Custom hooks (scroll spy, typewriter, etc.)
  styles/         → globals.css (variables, utilidades)
  App.jsx         → Layout principal
  main.jsx        → Entry point
```
