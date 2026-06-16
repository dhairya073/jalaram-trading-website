// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://jalaramtrading.com',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  server: {
    host: '0.0.0.0',
    port: 4321,
  },
});
