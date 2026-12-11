import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    manifest: true,
    // Keep tiny responsive flag candidates as files so srcSet entries remain
    // separate, selectable URLs instead of becoming embedded data URLs.
    assetsInlineLimit: (filePath) =>
      filePath.replaceAll('\\', '/').includes('/src/assets/optimized/flags/')
        ? false
        : undefined,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
