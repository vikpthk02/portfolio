import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const VENDOR_GROUPS: [string, RegExp][] = [
  ['three', /node_modules\/three\//],
  ['react', /node_modules\/(react|react-dom|scheduler)\//],
  ['motion', /node_modules\/(motion|motion-dom|motion-utils)\//],
  ['gsap', /node_modules\/(gsap|lenis)\//],
  ['d3', /node_modules\/(d3|d3-[^/]+|internmap|delaunator|robust-predicates)\//],
]

export default defineConfig({
  base: '/portfolio/vivekPathak/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const group = VENDOR_GROUPS.find(([, re]) => re.test(id))
          return group?.[0]
        },
      },
    },
  },
})
