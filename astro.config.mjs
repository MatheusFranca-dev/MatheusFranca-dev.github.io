import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { SKIP, visit } from 'unist-util-visit';

function wrapMarkdownTables() {
  return (tree) => {
    visit(tree, { type: 'element', tagName: 'table' }, (table, index, parent) => {
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['markdown-table'], role: 'region', ariaLabel: 'Scrollable table', tabIndex: 0 },
        children: [table]
      };
      return SKIP;
    });
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://matheusfranca-dev.github.io',
  output: 'static',
  redirects: {
    '/posts/': '/projects/',
    '/page2/': '/projects/',
    '/articles/page2/': '/articles/'
  },
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, wrapMarkdownTables],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
});
