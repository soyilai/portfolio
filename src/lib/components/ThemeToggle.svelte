<script lang="ts">
  import TiltCard from './TiltCard.svelte';
  import { theme } from '$lib/store.svelte.ts';
  import { Moon, Sun } from '@lucide/svelte';
</script>

<TiltCard class="border-teal-200 dark:border-teal-800 flex items-center justify-center h-full" rest={-1}>
  <button
    onclick={() => theme.toggle()}
    class="flex flex-col items-center gap-1 text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
    aria-label="Toggle theme"
  >
    <Moon size={28} class="block dark:hidden" />
    <Sun size={28} class="hidden dark:block" />
    <span class="text-xs font-medium">Theme</span>
  </button>
</TiltCard>
