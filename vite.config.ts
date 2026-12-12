import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    build: {
      modulePreload: {
        polyfill: false,
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates a self-contained single-file
      // HTML inside dist/, cloudflare/, and public/upload-cloudflare/ so it works
      // anywhere on Cloudflare Pages (Direct Upload or Git) or opened directly.
      {
        name: 'copy-unbundled-src-assets-and-inline-cloudflare',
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

          // Remove unused files Vite copied from public/ into dist/
          for (const relToRemove of [
            path.join('assets', 'aistudio'),
            'index-cloudflare.html',
            'upload-cloudflare',
          ]) {
            const targetPath = path.join(distDir, relToRemove);
            if (fs.existsSync(targetPath)) {
              fs.rmSync(targetPath, {recursive: true, force: true});
            }
          }

          const distHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(distHtmlPath)) {
            let html = fs.readFileSync(distHtmlPath, 'utf-8');

            // Strip raw-repo fallback script from built production output
            html = html.replace(
              /\s*<script data-vite-raw-fallback>[\s\S]*?<\/script>\s*/g,
              '\n'
            );

            // Inline CSS links
            html = html.replace(
              /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
              (_match, href: string) => {
                const rel = href.replace(/^\.?\//, '');
                const cssPath = path.join(distDir, rel);
                if (fs.existsSync(cssPath)) {
                  const css = fs.readFileSync(cssPath, 'utf-8');
                  return `<style>${css}</style>`;
                }
                return _match;
              }
            );

            // Extract and inline JS bundle right before </body> (after <div id="root">)
            let inlineScriptTag = '';
            html = html.replace(
              /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>\s*/g,
              (_match, src: string) => {
                const rel = src.replace(/^\.?\//, '');
                const jsPath = path.join(distDir, rel);
                if (fs.existsSync(jsPath)) {
                  const js = fs
                    .readFileSync(jsPath, 'utf-8')
                    .replace(/<\/script/gi, '<\\/script');
                  const hasEsmSyntax = /^\s*(import|export)\s/m.test(js);
                  inlineScriptTag = hasEsmSyntax
                    ? `<script data-cfasync="false" type="module">${js}</script>`
                    : `<script data-cfasync="false">${js}</script>`;
                  return '';
                }
                return _match;
              }
            );

            if (inlineScriptTag) {
              html = html.replace('</body>', () => `    ${inlineScriptTag}\n  </body>`);
            }

            fs.writeFileSync(distHtmlPath, html, 'utf-8');

            // Write ready-to-upload cloudflare/ folder
            const cfDir = path.resolve(__dirname, 'cloudflare');
            fs.mkdirSync(cfDir, {recursive: true});
            fs.writeFileSync(path.join(cfDir, 'index.html'), html, 'utf-8');
            fs.writeFileSync(path.join(cfDir, '_redirects'), '/* /index.html 200\n', 'utf-8');

            // Write public/upload-cloudflare/index.html (exported in ZIP, zero renaming needed!)
            const publicUploadDir = path.resolve(__dirname, 'public', 'upload-cloudflare');
            fs.mkdirSync(publicUploadDir, {recursive: true});
            fs.writeFileSync(path.join(publicUploadDir, 'index.html'), html, 'utf-8');
            fs.writeFileSync(
              path.join(publicUploadDir, '_redirects'),
              '/* /index.html 200\n',
              'utf-8'
            );

            // Keep public/index-cloudflare.html updated too
            const publicDir = path.resolve(__dirname, 'public');
            fs.writeFileSync(path.join(publicDir, 'index-cloudflare.html'), html, 'utf-8');
          }
        },
      },
    ],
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
