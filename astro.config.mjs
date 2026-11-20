// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: replace with the final domain once it is connected
  site: 'https://whisky-smoker.pages.dev',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
