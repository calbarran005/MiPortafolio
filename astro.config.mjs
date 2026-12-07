import { defineConfig } from 'astro/config';

const url = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: url ? `https://${url}` : undefined,
  devToolbar: { enabled: false },
});
