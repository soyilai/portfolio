<script lang="ts">
  import { page } from "$app/stores";
  import { theme } from "$lib/store.svelte";
  import type { PageData } from "./$types";

  import Giscus from "@giscus/svelte";

  let { data }: { data: PageData } = $props();

  const giscusTheme = $derived(
    `${$page.url.origin}/giscus-${$theme === "dark" ? "dark" : "light"}.css`,
  );
</script>

<svelte:head>
  <title>{data.ok ? `${data.post.title} — Ilai` : "Not found — Ilai"}</title>
  {#if data.ok}
    <meta property="og:type" content="article" />
    <meta property="og:title" content={data.post.title} />
    <meta property="og:description" content={data.post.description} />
    <meta property="og:url" content={$page.url.href} />
  {/if}
</svelte:head>

<div class="max-w-2xl mx-auto">
  <a
    href="/blog"
    class="text-sm text-teal-600 dark:text-teal-400 hover:underline mb-4 inline-block"
    >&larr; Back to blog</a
  >

  {#if data.ok}
    <article class="card">
      <div class="washi-tape bg-teal-400/60"></div>
      <div class="relative z-10">
        <p class="text-xs font-mono mb-2" style="color: rgb(var(--text-muted))">
          {data.post.date}
        </p>
        <h1
          class="text-3xl font-bold font-serif italic mb-4"
          style="color: rgb(var(--text))"
        >
          {data.post.title}
        </h1>
        <p
          class="mb-6 border-l-2 border-teal-400 pl-4"
          style="color: rgb(var(--text-muted))"
        >
          {data.post.description}
        </p>
        <div
          class="prose prose-sm max-w-none dark:prose-invert blog-content"
          style="color: rgb(var(--text))"
        >
          {@html data.html}
        </div>
      </div>
    </article>

    <div class="mt-8">
      <Giscus
        id="giscus"
        repo="soyilai/blog"
        repoId="R_kgDOKCEE-g"
        category="Notepad"
        categoryId="DIC_kwDOKCEE-s4DCsJ9"
        mapping="title"
        term=""
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={giscusTheme}
        lang="en"
        loading="lazy"
      />
    </div>
  {:else}
    <div class="card text-center py-12">
      <h1 class="text-2xl font-bold">Post not found</h1>
      <p class="mt-2" style="color: rgb(var(--text-muted))">
        The blog post you're looking for doesn't exist.
      </p>
      <a
        href="/blog"
        class="text-teal-600 dark:text-teal-400 hover:underline mt-4 inline-block"
        >&larr; Back to blog</a
      >
    </div>
  {/if}
</div>
