// SPICA ドキュメントサイト。GitHub Pages（https://spst-tm.github.io/design-system/）に出す。
import { defineConfig } from 'astro/config';
import { rehypeDocLinks } from './src/lib/rehype-doc-links.mjs';

export default defineConfig({
  site: 'https://spst-tm.github.io',
  base: '/design-system',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeDocLinks],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
  vite: { server: { fs: { allow: ['..'] } } },
});
