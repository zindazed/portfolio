import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, createReadStream } from 'node:fs';
import { join, basename } from 'node:path';

// The CV PDFs are printed after `astro build` (scripts/build-pdfs.mjs), so the dev server
// never has them. In dev, serve the last built copies from dist/ so the download links work.
const devCvPdfs = {
  name: 'dev-cv-pdfs',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0];
        if (!/^\/(cv\/[\w.-]+\.pdf|og\.png)$/.test(url)) return next();
        const file = join(process.cwd(), 'dist', url);
        if (!existsSync(file)) return next();
        res.setHeader('Content-Type', url.endsWith('.pdf') ? 'application/pdf' : 'image/png');
        res.setHeader('Content-Disposition', `inline; filename="${basename(file)}"`);
        createReadStream(file).pipe(res);
      });
    },
  },
};

export default defineConfig({
  site: 'https://www.zindazed.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/og') && !page.includes('/cv/ats') && !page.includes('/404') }),
    devCvPdfs,
  ],
});
