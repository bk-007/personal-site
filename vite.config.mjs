import { existsSync } from 'node:fs';
import { cloudflare } from '@cloudflare/vite-plugin';
import { sites } from '@openai/sites-vite-plugin';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  // Keep archived pages and social cards out of the published site.
  publicDir: false,
  plugins: [
    existsSync(resolve(import.meta.dirname, '.openai/hosting.json')) && sites(),
    cloudflare({ viteEnvironment: { name: 'server' } }),
  ],
  environments: {
    client: {
      build: {
        rollupOptions: {
          input: {
            home: resolve(import.meta.dirname, 'index.html'),
          },
        },
      },
    },
  },
});
