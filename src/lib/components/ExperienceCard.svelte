<script lang="ts">
  import TiltCard from './TiltCard.svelte';

  let count = $state(0);
  let card = $state<HTMLDivElement>();
  let observer: IntersectionObserver | null = null;

  $effect(() => {
    if (!card) return;
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const target = 7;
          const duration = 1100;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            count = eased * target;
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer?.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(card);
    return () => observer?.disconnect();
  });
</script>

<TiltCard class="bg-gray-900 dark:bg-gray-950 text-white border-gray-800 dark:border-gray-800 flex items-center justify-center h-full" rest={2}>
  <div bind:this={card} class="text-center">
    <p class="text-5xl font-bold text-teal-400 font-mono leading-none">+{count.toFixed(1)}</p>
    <p class="text-sm text-gray-400 mt-2">years of experience</p>
    <p class="text-xs text-gray-500 mt-1">still no idea what I'm doing :)</p>
  </div>
</TiltCard>
