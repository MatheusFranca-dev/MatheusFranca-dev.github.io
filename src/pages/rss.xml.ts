import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getVisibleArticles } from '../data/articles';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getVisibleArticles();
  const projects = await getCollection('projects');

  const articleItems = articles.map((article) => ({
    title: article.data.title,
    pubDate: article.data.date,
    description: article.data.description || '',
    link: `/articles/${article.slug}/`
  }));

  const projectItems = projects.map((project) => ({
    title: project.data.title,
    pubDate: project.data.date,
    description: project.data.featured_description || project.data.description || '',
    link: `/posts/${project.slug}/`
  }));

  const allItems = [...articleItems, ...projectItems].sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );

  return rss({
    title: 'Matheus França | Robotics Engineer',
    description: 'Robotics decision-making frameworks, autonomous systems research, and engineering notes.',
    site: context.site || 'https://matheusfranca-dev.github.io',
    items: allItems,
    customData: `<language>en-us</language>`
  });
}
