import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'mpa', // multi-page; lets /trails/:slug 404 properly in dev
  build: {
    outDir: '../server/public',
    emptyOutDir: true
  },
  server: {
    proxy: { '/trails': { target: 'http://localhost:3001' } }
  }
});
