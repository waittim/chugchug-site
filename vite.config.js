import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';

function getGithubPagesBase() {
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
  if (!repo) return '/';
  return `/${repo}/`;
}

const __dirname = dirname(fileURLToPath(import.meta.url));

function getBase() {
  const override = process.env.VITE_BASE?.trim();
  if (override) return override;

  if (!process.env.GITHUB_ACTIONS) return '/';

  // If a custom domain is configured (CNAME exists), the site is served from domain root.
  if (existsSync(resolve(__dirname, 'CNAME'))) return '/';

  // Otherwise GitHub Pages project sites are served from /<repo>/.
  return getGithubPagesBase();
}

function rewriteLocaleRequest(req) {
  const [pathname, query] = String(req.url || '').split('?');
  const suffix = query ? `?${query}` : '';
  if (/^\/(?:(?:zh-Hant|zh|ja)\/)?games(?:\/[a-z0-9-]+)?\/?$/.test(pathname)) {
    req.url = `/game.html${suffix}`;
    return;
  }
  if (/^\/(?:zh-Hant|zh|ja)\/privacy\.html$/.test(pathname)) {
    req.url = `/privacy.html${suffix}`;
    return;
  }
  if (/^\/(?:zh-Hant|zh|ja)\/?$/.test(pathname)) {
    req.url = `/${suffix}`;
  }
}

function localeDevFallback() {
  return {
    name: 'locale-dev-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewriteLocaleRequest(req);
        next();
      });
    },
  };
}

// virtual:guide-index: the name, summary and key facts of every guide, taken from the
// guide files when the page is built, so the /games/ index skips their full text.
function guideIndexModule() {
  const id = 'virtual:guide-index';
  const resolvedId = `\0${id}`;
  const source = resolve(__dirname, 'src/content/guideIndex.js');
  let server;
  return {
    name: 'guide-index',
    configureServer(devServer) {
      server = devServer;
    },
    resolveId: (request) => (request === id ? resolvedId : null),
    async load(loadId) {
      if (loadId !== resolvedId) return null;
      // The dev server reloads edited guides; a build reads them once.
      const { buildGuideIndex } = server
        ? await server.ssrLoadModule(source)
        : await import(pathToFileURL(source).href);
      return `export default ${JSON.stringify(buildGuideIndex())};`;
    },
    handleHotUpdate({ file, server: devServer }) {
      if (!file.includes('/src/content/guide')) return;
      const module = devServer.moduleGraph.getModuleById(resolvedId);
      if (module) devServer.moduleGraph.invalidateModule(module);
    },
  };
}

export default defineConfig(() => ({
  base: getBase(),
  plugins: [react(), localeDevFallback(), guideIndexModule()],
  build: {
    target: 'es2019',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        // Template for /games/ and the /games/<slug>/ guides; prerender writes the real
        // pages and deletes it.
        game: resolve(__dirname, 'game.html'),
      },
    },
  },
}));
