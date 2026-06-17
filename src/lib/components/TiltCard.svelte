<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    class: className = '',
    rest = 0,
    children,
  }: {
    class?: string;
    rest?: number;
    children: Snippet;
  } = $props();

  let card = $state<HTMLDivElement>();
  let tiltX = $state(0);
  let tiltY = $state(0);
  let isHovered = $state(false);

  function handleMouseMove(e: MouseEvent) {
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    tiltX = ((y - centerY) / centerY) * -10;
    tiltY = ((x - centerX) / centerX) * 10;
  }

  function handleMouseEnter() {
    isHovered = true;
  }

  function handleMouseLeave() {
    isHovered = false;
    tiltX = 0;
    tiltY = 0;
  }
</script>

<div
  bind:this={card}
  role="region"
  class="card {className}"
  style="transform: perspective(800px) rotateX({isHovered ? tiltX + rest : rest}deg) rotateY({isHovered ? tiltY : 0}deg) scale({isHovered ? 1.01 : 1}); transition: transform 0.15s ease-out; height: 100%;"
  onmousemove={handleMouseMove}
  onmouseenter={handleMouseEnter}
  onmouseleave={handleMouseLeave}
>
  {@render children()}
</div>
