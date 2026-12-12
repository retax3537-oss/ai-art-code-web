import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin, type ResolvedConfig} from 'vite';

function copySrcImagesPlugin(): Plugin {
  let resolvedConfig: ResolvedConfig;
  return {
    name: 'copy-src-images',
    configResolved(config) {
      resolvedConfig = config;
    },
    closeBundle() {
      if (resolvedConfig.command !== 'build') return;
      const srcDir = path.resolve(__dirname, 'src/assets/images');
      const destDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir, 'src/assets/images');
      if (fs.existsSync(srcDir)) {
        fs.mkdirSync(path.dirname(destDir), {recursive: true});
        fs.cpSync(srcDir, destDir, {recursive: true});
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), copySrcImagesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
