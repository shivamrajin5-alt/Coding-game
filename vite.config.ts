import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Strips Tailwind v4 "in oklab" gradient interpolation hints so gradients
      // render properly on older Android Chrome / Samsung Internet / iOS Safari.
      {
        name: 'legacy-gradient-compat',
        enforce: 'post',
        transform(code: string, id: string) {
          if (!id.endsWith('.css') && !id.includes('index.css')) return null;
          if (!code.includes(' in oklab')) return null;
          return {
            code: code.replace(/\s+in\s+oklab\b/g, ''),
            map: null,
          };
        },
        generateBundle(_options, bundle) {
          for (const asset of Object.values(bundle)) {
            if (asset.type === 'asset' && asset.fileName.endsWith('.css') && typeof asset.source === 'string') {
              asset.source = asset.source.replace(/\s+in\s+oklab\b/g, '');
            }
          }
        },
      },
    ],
    css: {
      transformer: 'lightningcss',
      lightningcss: {
        targets: {
          chrome: 90 << 16,
          safari: 14 << 16,
          firefox: 90 << 16,
        },
      },
    },
    build: {
      cssTarget: ['chrome90', 'safari14', 'firefox90'],
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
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
