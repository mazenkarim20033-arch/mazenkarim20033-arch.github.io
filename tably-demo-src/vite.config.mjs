// Builds the Tably friends' page demo into ../tably. Run from the Tably repo so its node_modules are found:
//   cd "<tably repo>" ; node_modules\.bin\vite build --config "<this folder>\vite.config.mjs"
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const TABLY = process.env.TABLY_REPO ?? 'D:/c/Desktop/MY PROJECTS/tably';
const here = path.dirname(fileURLToPath(import.meta.url));
const react = (await import(pathToFileURL(path.join(TABLY, 'node_modules/@vitejs/plugin-react/dist/index.js')).href)).default;

export default ({
  root: here,
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@worker': path.join(TABLY, 'apps/worker/src'),
      '@web': path.join(TABLY, 'apps/web/src'),
      react: path.join(TABLY, 'apps/web/node_modules/react'),
      'react-dom': path.join(TABLY, 'apps/web/node_modules/react-dom'),
    },
  },
  server: { fs: { allow: [TABLY, here] } },
  build: { outDir: path.join(here, '../tably'), emptyOutDir: true, sourcemap: false },
});
