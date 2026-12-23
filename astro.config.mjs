import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { siteUrl } from './src/config/site.js'

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  compressHTML: true,
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // Sin optimización remota: todo el material visual es SVG/CSS inline.
    domains: [],
  },
  server: { host: true },
})
