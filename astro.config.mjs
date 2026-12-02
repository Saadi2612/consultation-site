// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // v7 is served at the root; the previous home page lives at /v5 again.
  vite: {
    plugins: [tailwindcss()],
  },
});
