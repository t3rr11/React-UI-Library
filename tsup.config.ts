import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'tailwindcss'],
  treeshake: true,
  minify: true,
  esbuildOptions(options) {
    options.jsx = 'automatic'
  },
  async onSuccess() {
    // Copy CSS to dist folder
    const fs = await import('fs')
    const path = await import('path')
    const srcCss = path.join(process.cwd(), 'src/styles/global.css')
    const distDir = path.join(process.cwd(), 'dist/styles')
    const distCss = path.join(distDir, 'global.css')
    
    if (!fs.existsSync(distDir)) {
      fs.mkdirSync(distDir, { recursive: true })
    }
    fs.copyFileSync(srcCss, distCss)
    console.log('✓ Copied CSS to dist/styles/global.css')
  },
})
