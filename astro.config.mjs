import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://integy.tech',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
