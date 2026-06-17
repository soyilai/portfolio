<script lang="ts">
  import TiltCard from './TiltCard.svelte';
  import ConfettiButton from './ConfettiButton.svelte';
  import { getTimeInXalapa } from '$lib/utils';

  let time = $state(getTimeInXalapa());

  $effect(() => {
    const interval = setInterval(() => {
      time = getTimeInXalapa();
    }, 30000);
    return () => clearInterval(interval);
  });
</script>

<TiltCard class="bg-gradient-to-br from-teal-500 via-teal-600 to-green-700 text-white border-teal-700 flex flex-col justify-between h-full">
  <div class="flex items-start justify-between">
    <ConfettiButton />
  </div>

  <div class="space-y-1">
    <div class="flex items-end gap-3 flex-wrap">
      <h1 class="text-4xl font-bold font-serif italic">Ilai</h1>
      <svg class="w-28 h-6 mb-1 shrink-0" viewBox="0 0 120 12" fill="none">
        <path d="M2 10 C 20 2, 40 8, 60 4 S 90 10, 118 6" stroke="rgba(255,255,255,0.5)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      </svg>
    </div>
    <p class="text-lg opacity-90 font-medium">Full-stack developer from Xalapa, Mexico</p>
    <p class="text-sm opacity-70 font-mono">{time} — local time</p>
  </div>

  <div class="flex flex-wrap gap-2">
    {#each ['TypeScript', 'React', 'Svelte', 'C++', 'Tailwind', 'Node'] as tech}
      <span class="px-2.5 py-1 rounded-lg bg-white/15 text-xs font-medium backdrop-blur-sm">{tech}</span>
    {/each}
  </div>
</TiltCard>
