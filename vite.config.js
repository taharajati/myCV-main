import { resolve } from 'node:path';
import { createServer, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Every page is an HTML shell with <!--head--> and <!--app-->.
// React renders both at build time, so visitors download finished HTML
// and only a very small script (src/client.js).
const pages = {
  main: 'index.html',
  fa: 'fa/index.html',
  cv: 'cv/index.html',
  cvFa: 'fa/cv/index.html',
};

function prerender() {
  let server;
  let ownServer = false;
  return {
    name: 'prerender',
    configureServer(s) {
      server = s;
    },
    async buildStart() {
      if (server) return;
      ownServer = true;
      server = await createServer({
        configFile: false,
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, ws: false },
        appType: 'custom',
        logLevel: 'error',
      });
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const path = ctx.path.replace(/index\.html$/, '');
        const { render } = await server.ssrLoadModule('/src/render.jsx');
        const { head, app, lang, dir } = render(path);
        return html
          .replace('<html>', `<html lang="${lang}" dir="${dir}">`)
          .replace('<!--head-->', () => head)
          .replace('<!--app-->', () => app);
      },
    },
    handleHotUpdate({ server: s }) {
      s.ws.send({ type: 'full-reload' });
    },
    async closeBundle() {
      if (ownServer) await server.close();
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), prerender()],
  build: {
    outDir: 'build',
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([k, v]) => [k, resolve(import.meta.dirname, v)]),
      ),
    },
  },
});
