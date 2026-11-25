import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { resolve } from 'path';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';

// Storybook (Vite) config for docs app.
// Stories live in the scrollable package; alias their internal imports.
export default defineConfig({
  plugins: [
    react(),
    svgr(),
    peerDepsExternal(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, '../../packages/react-scrollable/src'),
      '@shinvik/react-scrollable': resolve(__dirname, '../../packages/react-scrollable/src/index.ts'),
    },
  },
});