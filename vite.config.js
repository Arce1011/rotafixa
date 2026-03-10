import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// https://vite.dev/config/
// Change 'rotafixa-presentation' to your GitHub repo name
export default defineConfig({
  base: '/rotafixa-presentation/',
  plugins: [svelte()],
})
