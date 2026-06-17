import { getPosts } from '$lib/posts';

export const GET = async ({ fetch, url }) => {
  const posts = await getPosts(fetch);
  const origin = url.origin;

  const items = posts.map(
    (post) => `<item>
    <guid>${origin}/blog/${post.slug}</guid>
    <title>${post.title}</title>
    <link>${origin}/blog/${post.slug}</link>
    <description>${post.description}</description>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
  </item>`
  ).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <atom:link href="${origin}/rss" rel="self" type="application/rss+xml" />
    <title>SoyIlai</title>
    <link>${origin}</link>
    <description>Ilai's blog about code, experiences, new projects and tech news.</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Cache-Control': 'max-age=0, s-maxage=600',
      'Content-Type': 'application/xml',
    },
  });
};
