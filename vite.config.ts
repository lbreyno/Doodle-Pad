import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    base: './',
    build: {
      target: ['es2015', 'safari12'],
      cssTarget: 'safari12',
    },
    plugins: [
      react(),
      tailwindcss(),
      // Unwraps CSS @layer blocks in the production bundle because iPadOS 12.5.8 (Safari 12.1)
      // does not understand CSS Cascade Layers and ignores rules wrapped inside @layer { ... }.
      {
        name: 'unwrap-css-layers-for-safari12',
        apply: 'build',
        enforce: 'post',
        generateBundle(_options, bundle) {
          const unwrap = (css: string): string => {
            let out = '';
            let i = 0;
            while (i < css.length) {
              const idx = css.indexOf('@layer ', i);
              if (idx === -1) {
                out += css.slice(i);
                break;
              }
              out += css.slice(i, idx);
              const semi = css.indexOf(';', idx);
              const brace = css.indexOf('{', idx);
              if (brace === -1 || (semi !== -1 && semi < brace)) {
                // Skip statement form: @layer components;
                i = semi === -1 ? css.length : semi + 1;
                continue;
              }
              // Walk matching braces to unwrap block contents
              let depth = 0;
              let j = brace;
              while (j < css.length) {
                if (css[j] === '{') depth++;
                else if (css[j] === '}') {
                  depth--;
                  if (depth === 0) break;
                }
                j++;
              }
              out += unwrap(css.slice(brace + 1, j));
              i = j + 1;
            }
            return out;
          };

          for (const fileName of Object.keys(bundle)) {
            const chunk = bundle[fileName];
            if (chunk.type === 'asset' && fileName.endsWith('.css')) {
              const src =
                typeof chunk.source === 'string'
                  ? chunk.source
                  : new TextDecoder().decode(chunk.source);
              chunk.source = unwrap(src);
            }
          }
        },
      },
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['icon.svg', 'apple-touch-icon.png'],
        manifest: {
          id: './',
          name: 'Doodle Pad',
          short_name: 'Doodle Pad',
          description:
            'A playful iPad drawing studio for kindergarten kids with textured crayons, fun sound effects, stickers, coloring pages, and camera roll saving.',
          theme_color: '#F3EFE6',
          background_color: '#F3EFE6',
          display: 'standalone',
          orientation: 'any',
          start_url: './',
          scope: './',
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          navigateFallback: 'index.html',
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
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
    ],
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
