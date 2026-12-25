import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    outDir: '../../site/vue2',
    emptyOutDir: true
  },
  server: {
    port: 5175,
    fs: { allow: ['../..'] }
  }
});
