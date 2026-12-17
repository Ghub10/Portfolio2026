import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev/preview only: serve /projects/<name>/ from its own index.html instead of the React app.
// (Production on Vercel already serves these static folders.)
const staticProjectFolders = () => {
  const rewrite = (req, _res, next) => {
    if (req.url && /^\/projects\/[^/?]+\/?(\?.*)?$/.test(req.url)) {
      const [path, query] = req.url.split('?')
      req.url = path.replace(/\/?$/, '/index.html') + (query ? `?${query}` : '')
    }
    next()
  }
  return {
    name: 'static-project-folders',
    configureServer(server) { server.middlewares.use(rewrite) },
    configurePreviewServer(server) { server.middlewares.use(rewrite) },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticProjectFolders()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
