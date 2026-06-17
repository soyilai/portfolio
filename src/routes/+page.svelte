<script lang="ts">
  import IntroCard from '$lib/components/IntroCard.svelte';
  import AgeCard from '$lib/components/AgeCard.svelte';
  import ThemeToggle from '$lib/components/ThemeToggle.svelte';
  import ExperienceCard from '$lib/components/ExperienceCard.svelte';
  import SongsCard from '$lib/components/SongsCard.svelte';
  import BlogCard from '$lib/components/BlogCard.svelte';
  import SocialsExpanded from '$lib/components/SocialsExpanded.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(120px,auto)]">
  <div class="lg:col-span-2 lg:row-span-2">
    <IntroCard />
  </div>

  <div class="flex flex-col gap-4 lg:contents">
    <AgeCard />
    <ThemeToggle />
  </div>

  <div class="md:col-span-2">
    <SongsCard />
  </div>

  <div class="lg:row-span-2">
    <ExperienceCard />
  </div>

  <div class="lg:col-span-3 lg:row-span-2">
    <BlogCard posts={data.posts} />
  </div>

  <div class="md:col-span-2 lg:col-span-4">
    <SocialsExpanded />
  </div>
</div>
