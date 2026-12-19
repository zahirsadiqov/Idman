import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import games from './api/games.js'

function registerGames(server) {
  server.middlewares.use('/api/games', games)
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'sps-games', configureServer: registerGames, configurePreviewServer: registerGames },
  ],
})
