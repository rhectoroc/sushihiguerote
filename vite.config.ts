import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const buildVersion = Date.now().toString();

function versionManifestPlugin(): Plugin {
  return {
    name: 'version-manifest',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version: buildVersion }),
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), versionManifestPlugin()],
  define: {
    __APP_VERSION__: JSON.stringify(buildVersion),
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      }
    }
  }
})
