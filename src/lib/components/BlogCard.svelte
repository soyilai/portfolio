<script lang="ts">
  import type { PostMeta } from '$lib/posts';
  import TiltCard from './TiltCard.svelte';

  let { posts }: { posts: PostMeta[] } = $props();
</script>

<TiltCard class="border-teal-200 dark:border-teal-800 h-full">
  <div class="washi-tape bg-teal-400/60"></div>
  <div class="relative z-10 h-full flex flex-col">
    <div class="flex items-center gap-2 mb-3">
      <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300" style="transform: rotate(-2deg)">
        fresh ink
      </span>
      <span class="text-xs text-gray-500 dark:text-gray-400">scribbles on code & craft</span>
    </div>

    <div class="flex-1 space-y-3">
      {#each posts as post}
        <a href="/blog/{post.slug}" class="block border-l-2 border-teal-400 pl-3 py-1 hover:border-teal-600 transition-colors group">
          <p class="text-[10px] font-mono text-gray-400">{post.date}</p>
          <p class="text-sm font-medium group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">{post.title}</p>
          <p class="text-xs text-gray-500 line-clamp-1">{post.description}</p>
        </a>
      {/each}
    </div>

    <a href="/blog" class="mt-2 text-xs font-medium text-teal-600 dark:text-teal-400 hover:underline self-end">see all posts →</a>
  </div>
</TiltCard>
