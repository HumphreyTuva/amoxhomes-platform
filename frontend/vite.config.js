import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const API = process.env.API_PROXY_TARGET || 'https://amoxhomes.pythonanywhere.com'; // override with http://127.0.0.1:8000 for local Django

// Production builds are served by Django from ../backend/core/static/app.
// Dev (npm run dev): serves on :5173 and forwards API routes to the configured backend.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/static/app/' : '/',
  build: { outDir: '../backend/core/static/app', emptyOutDir: true },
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
