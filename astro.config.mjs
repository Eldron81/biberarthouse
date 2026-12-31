import { defineConfig } from 'astro/config';

// UNTERORDNER=/dev/neu für das Muster, ohne Angabe für die Hauptadresse
export default defineConfig({
  site: 'https://biberart.house',
  base: process.env.UNTERORDNER || '/',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
});
