import { defineConfig } from 'vite';

// Served from https://abundantfrontier.github.io/finetuningconversations/
export default defineConfig({
  base: '/finetuningconversations/',
  worker: { format: 'es' },
});
