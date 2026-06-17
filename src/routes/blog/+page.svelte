<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>Blog — Ilai</title>
</svelte:head>

<div class="max-w-2xl mx-auto">
  <h1 class="text-3xl font-bold font-serif italic mb-2">Blog</h1>
  <p class="mb-8" style="color: rgb(var(--text-muted));">Scribbles on code, craft & whatever comes to mind.</p>

  <div class="space-y-4">
    {#each data.posts as post}
      <a href="/blog/{post.slug}" class="card block hover:shadow-md transition-all">
        <div class="flex items-center gap-2 mb-2">
          <span class="text-[10px] font-mono" style="color: rgb(var(--text-muted));">{post.date}</span>
          {#each post.tags as tag}
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 font-medium">{tag}</span>
          {/each}
        </div>
        <h2 class="text-xl font-semibold mb-1" style="color: rgb(var(--text));">{post.title}</h2>
        <p class="text-sm" style="color: rgb(var(--text-muted));">{post.description}</p>
      </a>
    {/each}
  </div>
</div>
