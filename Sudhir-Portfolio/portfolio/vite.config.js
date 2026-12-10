import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes every asset path relative, so the build works on
// https://sudhir7pro.github.io/ AND https://sudhir7pro.github.io/<any-repo-name>/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'dist', sourcemap: false },
});
