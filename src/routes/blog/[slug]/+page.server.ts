import { getPost } from '$lib/posts';
import { marked } from 'marked';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, params }) => {
  const post = await getPost(fetch, params.slug);
  if (!post) return { ok: false as const };

  let html = marked.parse(post.content);
  html = html.replace(/<(note|tip|important|warning|caution)>/gi, '<div class="$1">');
  html = html.replace(/<\/(note|tip|important|warning|caution)>/gi, '</div>');
  return { ok: true as const, post, html };
};
