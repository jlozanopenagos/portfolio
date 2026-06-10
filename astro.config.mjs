// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import robotsTxt from "astro-robots-txt"

// https://astro.build/config
export default defineConfig({
  site: 'https://jlozanopenagos.github.io',
  base: '/portfolio',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  integrations: [robotsTxt()],
  vite: {
    plugins: [tailwindcss()]
  }
});