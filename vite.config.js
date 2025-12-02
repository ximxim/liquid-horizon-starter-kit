import { defineConfig } from 'vite';
import shopify from 'vite-plugin-shopify';

export default defineConfig({
  plugins: [
    shopify({
      themeRoot: './',
      sourceCodeDir: 'frontend',
      entrypointsDir: 'frontend/entrypoints',
      snippetFile: 'vite-tag.liquid'
    })
  ],
  build: {
    // CRITICAL: Don't delete existing Shopify assets during build
    emptyOutDir: false,
    sourcemap: true
  },
  server: {
    port: 3000
  }
});

