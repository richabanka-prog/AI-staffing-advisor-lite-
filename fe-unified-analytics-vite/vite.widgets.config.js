import { defineConfig } from 'vite';
import path from 'path';
// import { terser } from 'vite-plugin-terser';
// import multi from '@rollup/plugin-multi-entry';

const WIDGETS = [
  {
    name: "OverviewWidget",
    path: path.resolve(__dirname, 'src/widgets/Programmatic/OverviewWidget/looker.jsx'),
    output: "overview_widget.js"
  },
  {
    name: "CompareWidget",
    path: path.resolve(__dirname, 'src/widgets/Programmatic/CompareWidget/looker.jsx'),
    output: "compare_widget.js"
  }
]

export default defineConfig({
  mode: 'production',
  build: {
    target: 'esnext',
    rollupOptions: {
      input: WIDGETS.map(item => item.path),
      output: {
        dir: 'dist',
        entryFileNames: chunk => {
          const widget = WIDGETS.find(item => chunk.facadeModuleId.includes(item.name))
          return widget.output
        }
      },
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    },
    extensions: ['.js', '.jsx', '.ts']
  },
  // plugins: [multi()],
  css: {
    modules: false
  }
});
