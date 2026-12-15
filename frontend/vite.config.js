import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const API = 'https://amoxhomes.pythonanywhere.com';         // where /api, /media etc. are forwarded in dev

// `npm run build` creates frontend/dist for deployment platforms such as Netlify.
// `npm run build:django` creates ../core/static/app for Django.
// Dev (npm run dev): serves on :5173 and forwards /api, /media, /static, /admin, /console to PythonAnywhere.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: '/',
  build: { outDir: 'dist', emptyOutDir: true },
  server: {
    port: 5173,
    proxy: Object.fromEntries(
      ['/api', '/media', '/static', '/admin', '/console'].map((p) => [
        p,
        {
          target: API,
          changeOrigin: true,
          secure: true,
          // Django rejects form posts whose Origin is not its own, so present the live site's address.
          configure: (proxy) => proxy.on('proxyReq', (req) => { req.setHeader('origin', API); req.setHeader('referer', `${API}/`); }),
        },
      ])
    ),
  },
}));
