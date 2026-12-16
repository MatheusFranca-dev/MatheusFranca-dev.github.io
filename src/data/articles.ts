import { getCollection } from 'astro:content';

// Use the same publication cutoff for every route and feed in a static build.
const buildStartedAt = Date.now();

export async function getVisibleArticles() {
  const articles = await getCollection('articles', ({ data }) => (
    import.meta.env.DEV || (data.publish_at ?? data.date).getTime() <= buildStartedAt
  ));
  return articles.toSorted((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title)
  );
}
