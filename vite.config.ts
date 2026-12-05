import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from "path";
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const effectiveMode = env.VITE_ENV || mode
  const isProd = effectiveMode === 'production'

  return {
    base: "/",
    plugins: [
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: [
        { find: "@components", replacement: resolve(__dirname, "src/components") },
        { find: "@modules", replacement: resolve(__dirname, "src/modules") },
        { find: "@layouts", replacement: resolve(__dirname, "src/layouts") },
        { find: "@lib", replacement: resolve(__dirname, "src/lib") },
        { find: "@pages", replacement: resolve(__dirname, "src/pages") },
        { find: "@assets", replacement: resolve(__dirname, "src/assets") },
        { find: "@hooks", replacement: resolve(__dirname, "src/hooks") },
        { find: "@store", replacement: resolve(__dirname, "src/store") },
        { find: "@types", replacement: resolve(__dirname, "src/types") },
        { find: "@constants", replacement: resolve(__dirname, "src/constants") },
        { find: "@services", replacement: resolve(__dirname, "src/services") },
        { find: "@", replacement: resolve(__dirname, "src") },
      ],
    },
    build: {
      outDir: 'dist', // Default output directory
      sourcemap: isProd ? false : true, // false untuk production
      minify: 'esbuild', // default sudah cukup cepat
      assetsDir: 'assets',
      rollupOptions: {
        output: {
          manualChunks: undefined, // Avoid chunking issues
        },
      },
    },
  }
})
