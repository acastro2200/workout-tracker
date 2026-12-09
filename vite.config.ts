import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/workout-tracker/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['forge-icon.svg'],
      manifest: {
        name: 'Forge Training Lab',
        short_name: 'Forge',
        description: 'Local-first workout tracking and progressive overload',
        theme_color: '#18221e',
        background_color: '#111714',
        display: 'standalone',
        start_url: '/workout-tracker/',
        scope: '/workout-tracker/',
        icons: [{ src: '/workout-tracker/forge-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
    }),
  ],
})
