<script lang="ts">
  import TiltCard from './TiltCard.svelte';
  import { User } from '@lucide/svelte';

  const BIRTH = new Date('2010-10-13T00:00:00Z').getTime();

  let age = $state(0);

  $effect(() => {
    const tick = () => {
      const now = Date.now();
      age = (now - BIRTH) / (365.25 * 24 * 60 * 60 * 1000);
    };
    tick();
    const id = setInterval(tick, 60);
    return () => clearInterval(id);
  });
</script>

<TiltCard class="bg-teal-50 dark:bg-teal-950 border-teal-200 dark:border-teal-800 flex items-center justify-center h-full" rest={-2}>
  <div class="text-center">
    <User size={24} class="mx-auto mb-2 text-teal-600 dark:text-teal-400" />
    <p class="text-3xl font-bold font-mono text-teal-700 dark:text-teal-300 leading-tight">{age.toFixed(6)}</p>
    <p class="text-xs mt-1 text-teal-600 dark:text-teal-400">years old</p>
  </div>
</TiltCard>
