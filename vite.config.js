import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['capitulatory-uninjurious-daren.ngrok-free.dev']
  }
})