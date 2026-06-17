import matter from 'front-matter';

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
}

export interface Post extends PostMeta {
  content: string;
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function formatDate(raw: string) {
  const [d, m, y] = raw.split('-');
  return `${MONTHS[Number(m) - 1]} ${d}, ${y}`;
}

export async function getPosts(fetch: typeof globalThis.fetch): Promise<PostMeta[]> {
  const res = await fetch('https://api.github.com/repos/soyilai/blog/git/trees/main?recursive=1');
  const tree: { tree: { path: string }[] } = await res.json();
  const files = tree.tree.filter((f) => f.path.startsWith('posts/') && f.path.endsWith('.md'));

  const posts = await Promise.all(
    files.map(async (f) => {
      const slug = f.path.replace('posts/', '').replace('.md', '');
      const raw = await fetch(`https://raw.githubusercontent.com/soyilai/blog/main/${f.path}`).then((r) => r.text());
      const parsed = matter(raw);
      const attrs = parsed.attributes as { title: string; description: string; date: string };
      return { slug, title: attrs.title, description: attrs.description, date: formatDate(attrs.date), tags: ['meta'] };
    }),
  );

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPost(fetch: typeof globalThis.fetch, slug: string): Promise<Post | null> {
  const res = await fetch(`https://raw.githubusercontent.com/soyilai/blog/main/posts/${slug}.md`);
  if (!res.ok) return null;
  const raw = await res.text();
  const parsed = matter(raw);
  const attrs = parsed.attributes as { title: string; description: string; date: string };
  return { slug, title: attrs.title, description: attrs.description, date: formatDate(attrs.date), tags: ['meta'], content: parsed.body };
}
