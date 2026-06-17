<script lang="ts">
  import { PartyPopper } from '@lucide/svelte';

  const COLORS = ['#14b8a6', '#10b981', '#eab308', '#ec4899', '#f97316'];

  function burst(e: MouseEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;

    const els: HTMLDivElement[] = [];
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * 2 * Math.PI;
      const d = 40 + Math.random() * 100;
      const el = document.createElement('div');
      el.style.cssText = [
        'position:fixed',
        `left:${cx + Math.cos(a) * d}px`,
        `top:${cy + Math.sin(a) * d}px`,
        `width:${5 + Math.random() * 6}px`,
        `height:${5 + Math.random() * 6}px`,
        `background:${COLORS[Math.floor(Math.random() * COLORS.length)]}`,
        'z-index:99999',
        'pointer-events:none',
        'border-radius:2px',
        'opacity:0',
        'transform:scale(0) rotate(0deg)',
        'transition:all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      ].join(';');
      document.body.appendChild(el);
      els.push(el);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        for (const el of els) {
          el.style.opacity = '1';
          el.style.transform = 'scale(1) rotate(360deg)';
        }
      });
    });

    setTimeout(() => {
      for (const el of els) {
        el.style.opacity = '0';
        el.style.transform = 'scale(0) rotate(720deg)';
      }
      setTimeout(() => {
        for (const el of els) el.remove();
      }, 500);
    }, 1200);
  }
</script>

<button
  onclick={burst}
  class="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm z-20 relative"
  aria-label="Press for fun"
  title="Press for fun"
>
  <PartyPopper size={16} />
</button>
