import react from '@vitejs/plugin-react'
import { defineConfig, type PluginOption } from 'vite'
// vite-plugin-cesium's CJS/ESM dual export confuses TS under "nodenext"
// module resolution (it types the default export as non-callable even
// though the runtime import works fine) — cast it to the real shape.
import cesiumImport from 'vite-plugin-cesium'
const cesium = cesiumImport as unknown as (options?: Record<string, unknown>) => PluginOption

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cesium()],
})
