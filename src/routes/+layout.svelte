<script lang="ts">
  import '../app.css';
  import { theme } from '$lib/store.svelte.ts';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { Moon, Sun } from '@lucide/svelte';

  let { children } = $props();

  const MARQUEE = [
    'ships pixel-imperfect UIs',
    'writing spicy (as for your eyes) TypeScript',
    'making 1 user only web apps',
    'either micro-optimizing or not optimizing at all',
    'loving a good easing curve',
    'building things with Svelte',
    'tinkering experiments with C++',
  ];

  const isHome = $derived($page.url.pathname === '/');

  onMount(() => {
    const unsub = theme.subscribe((val) => {
      document.documentElement.classList.toggle('dark', val === 'dark');
    });
    return unsub;
  });
</script>

<svelte:head>
  <title>Ilai</title>
  <meta property="og:site_name" content="Ilai" />
  <meta property="og:title" content="Full-stack developer" />
  <meta property="og:description" content="Full-stack developer from Xalapa, Mexico. Building with TypeScript, React, Svelte, and C++." />
  <link rel="alternate" type="application/rss+xml" title="SoyIlai" href="/rss" />
</svelte:head>

{#if !isHome}
<nav class="sticky top-0 z-50 backdrop-blur-lg" style="background-color: rgb(var(--bg) / 0.8); border-bottom: 1px solid rgb(var(--border) / 0.5);">
  <div class="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
    <a href="/" class="font-bold text-lg font-serif italic text-teal-600 dark:text-teal-400">Ilai</a>
    <div class="flex items-center gap-6 text-sm" style="color: rgb(var(--text))">
      <a href="/" class="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Home</a>
      <a href="/blog" class="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Blog</a>
      <button
        onclick={() => theme.toggle()}
        class="p-2 rounded-lg transition-colors hover:bg-gray-200 dark:hover:bg-gray-800"
        aria-label="Toggle theme"
      >
        <Moon size={20} class="block dark:hidden" />
        <Sun size={20} class="hidden dark:block" />
      </button>
    </div>
  </div>
</nav>
{/if}

<main class="max-w-5xl mx-auto px-4 py-6">
  {@render children()}
</main>

<div class="max-w-5xl mx-auto px-4 overflow-hidden py-6 marquee-track">
  <div class="flex animate-marquee gap-12 text-sm opacity-30 font-medium" style="color: rgb(var(--text))">
    {#each [...MARQUEE, ...MARQUEE] as item}
      <span class="whitespace-nowrap">✦ {item}</span>
    {/each}
  </div>
</div>

<footer class="py-6" style="border-top: 1px solid rgb(var(--border) / 0.5);">
  <div class="max-w-5xl mx-auto px-4 text-center text-xs opacity-40" style="color: rgb(var(--text))">
    <p>built very carelessly · {new Date().getFullYear()} Ilai</p>
  </div>
</footer>
