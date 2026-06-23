// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://netanelC.github.io',
  base: '/hila-business',
  vite: {
    plugins: [tailwindcss()]
  }
});