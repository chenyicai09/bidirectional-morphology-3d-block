import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base './' ensures the built static app works seamlessly on GitHub Pages under any repo name
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
