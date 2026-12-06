// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import partytown from '@astrojs/partytown'
import react from '@astrojs/react'
import { WEBSITE_URL } from './src/assets/data/legalInfo'

// https://astro.build/config
export default defineConfig({
  site: WEBSITE_URL,
  integrations: [
    react(),
    sitemap(),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
  vite: {
    build: {
      // Vite 8 minifies CSS with Lightning CSS, which by default rewrites
      // media queries to range syntax, like (width<=992px). Safari before
      // 16.4 ignores those, so the phone layout would not apply there.
      // These targets keep the max-width and min-width form.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    },
  },
})
