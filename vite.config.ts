import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  server: {
    proxy: {
      // Forward API calls to the rorater-api Docker stack so the browser stays on one origin
      // (no CORS). nginx on port 80 is its only entry point; the API container isn't published.
      '/api': 'http://localhost',
    },
  },
})
