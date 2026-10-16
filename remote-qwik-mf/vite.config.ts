import { defineConfig } from 'vite';
import { qwikVite } from '@builder.io/qwik/optimizer';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    qwikVite({
      csr: true,
    }),
    federation({
      name: 'qwik',
      filename: 'remoteEntry.js',
      exposes: {
        './web-components': './src/bootstrap.tsx',
      },
    }),
  ],
  server: {
    port: 4212,
    cors: true,
    origin: 'http://localhost:4212',
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  preview: {
    port: 4212,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
    modulePreload: false,
  },
});
