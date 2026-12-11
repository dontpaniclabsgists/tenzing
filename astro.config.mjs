// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tenzing.team',
  // Static output: the whole site is one HTML page plus assets.
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
